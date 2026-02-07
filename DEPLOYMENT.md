# ZentrixAI Deployment Guide

## Nginx Configuration & SSL Setup

This guide covers deploying the ZentrixAI landing platform with Nginx reverse proxy and SSL certificates.

---

## Prerequisites

- Ubuntu 20.04+ or similar Linux server
- Node.js 18+ installed
- Nginx installed
- Domain configured: `zentrixai.cloud` and subdomains
- Certbot for SSL certificates

---

## 1. Build the Next.js Application

```bash
cd /var/www/zentrixai-landing
npm install
npm run build
```

For production, run with PM2:
```bash
npm install -g pm2
pm2 start npm --name "zentrixai" -- start
pm2 save
pm2 startup
```

---

## 2. Nginx Configuration

### Main Landing Site Configuration

Create `/etc/nginx/sites-available/zentrixai.cloud`:

```nginx
# HTTP to HTTPS Redirect
server {
    listen 80;
    listen [::]:80;
    server_name zentrixai.cloud www.zentrixai.cloud;
    return 301 https://$server_name$request_uri;
}

# Main HTTPS Server
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name zentrixai.cloud www.zentrixai.cloud;

    # SSL Certificates
    ssl_certificate /etc/letsencrypt/live/zentrixai.cloud/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/zentrixai.cloud/privkey.pem;
    
    # SSL Configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers on;
    ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256;
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 1d;
    
    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Gzip Compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
    gzip_min_length 1000;

    # Next.js Application
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Static Assets Caching
    location /_next/static {
        proxy_pass http://localhost:3000;
        proxy_cache_valid 60m;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    # Lead Submission API - Proxy to Spring Boot
    location /api/leads {
        proxy_pass http://localhost:8080/api/leads;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Product Subdomain Configurations

Create `/etc/nginx/sites-available/hms.zentrixai.cloud`:

```nginx
server {
    listen 80;
    server_name hms.zentrixai.cloud;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name hms.zentrixai.cloud;

    ssl_certificate /etc/letsencrypt/live/zentrixai.cloud/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/zentrixai.cloud/privkey.pem;

    location / {
        proxy_pass http://localhost:8081;  # HMS Spring Boot app
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Repeat for other subdomains:
- `school.zentrixai.cloud` → port 8082
- `petrol.zentrixai.cloud` → port 8083
- `hotel.zentrixai.cloud` → port 8084

---

## 3. SSL Certificate Setup

### Using Certbot with Wildcard Certificate

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get wildcard certificate (requires DNS validation)
sudo certbot certonly --manual --preferred-challenges dns \
  -d zentrixai.cloud -d "*.zentrixai.cloud"

# For auto-renewal with nginx plugin
sudo certbot --nginx -d zentrixai.cloud -d www.zentrixai.cloud
```

### Auto-Renewal

```bash
# Test renewal
sudo certbot renew --dry-run

# Add cron job
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

---

## 4. Enable Sites

```bash
# Enable site configurations
sudo ln -s /etc/nginx/sites-available/zentrixai.cloud /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/hms.zentrixai.cloud /etc/nginx/sites-enabled/
# ... repeat for other subdomains

# Test configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

---

## 5. DNS Configuration

Add these DNS records at your domain registrar:

| Type | Name | Value |
|------|------|-------|
| A | @ | YOUR_SERVER_IP |
| A | www | YOUR_SERVER_IP |
| A | hms | YOUR_SERVER_IP |
| A | school | YOUR_SERVER_IP |
| A | petrol | YOUR_SERVER_IP |
| A | hotel | YOUR_SERVER_IP |

---

## 6. Spring Boot Lead API Integration

The landing pages POST to `/api/leads`. Configure your Spring Boot backend:

### LeadController.java

```java
@RestController
@RequestMapping("/api/leads")
@CrossOrigin(origins = "https://zentrixai.cloud")
public class LeadController {
    
    @Autowired
    private LeadService leadService;
    
    @PostMapping
    public ResponseEntity<?> createLead(@RequestBody LeadDTO lead) {
        Lead savedLead = leadService.save(lead);
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(Map.of("id", savedLead.getId(), 
                        "message", "Demo request received"));
    }
}
```

### LeadDTO.java

```java
public class LeadDTO {
    private String name;    // Required
    private String email;   // Required
    private String phone;   // Required
    private String company; // Optional
    private String product; // HMS, SCHOOL, PETROL, HOTEL
    private String message; // Optional
}
```

---

## 7. Monitoring

### PM2 Monitoring

```bash
pm2 monit
pm2 logs zentrixai
```

### Nginx Logs

```bash
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

---

## File Structure Summary

```
/var/www/
├── zentrixai-landing/       # Next.js landing site
├── hms-app/                  # Spring Boot HMS
├── school-app/               # Spring Boot School
├── petrol-app/               # Spring Boot Petrol
└── hotel-app/                # Spring Boot Hotel

/etc/nginx/sites-available/
├── zentrixai.cloud
├── hms.zentrixai.cloud
├── school.zentrixai.cloud
├── petrol.zentrixai.cloud
└── hotel.zentrixai.cloud
```
