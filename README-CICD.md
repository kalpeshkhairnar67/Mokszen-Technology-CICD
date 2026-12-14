# MoksZen Website — Jenkins CI/CD on one EC2 instance

This package contains your supplied React/Vite frontend and Spring Boot backend, with Dockerfiles, Docker Compose, Nginx reverse proxy, and a Jenkins pipeline.

## Architecture

GitHub push → GitHub webhook → Jenkins (`Jenkinsfile`) → Docker Compose build → MySQL + Spring Boot API + Nginx/React frontend.

The app Nginx container is published on `127.0.0.1:8081` so it does not conflict with an existing host Nginx. Keep your current host Nginx/domain/HTTPS configuration and proxy its website `location /` to `http://127.0.0.1:8081` using `deploy/host-nginx-location.conf`. The container Nginx forwards `/api/*` to the backend on the private Docker network. MySQL is not published to the internet and persists in the `mysql_data` Docker volume.

## Important security note

The uploaded backend `application.properties` contained a hardcoded SMTP password. It has been removed from this package and replaced with environment variables. Treat that old password as exposed: rotate it with the mail provider before deployment. No uploaded `target/`, compiled JAR, `.env`, uploads folder, resume, or other uploaded personal documents are included.

## 1. Prepare the EC2 host

Use an Ubuntu 22.04/24.04 EC2 instance (or adapt package commands for your Linux distribution). Install:
- Docker Engine and Docker Compose plugin
- Git
- Jenkins (Java 17 compatible)
- `curl`

Jenkins and Docker can run on the same EC2 host for this learning setup. Give the Jenkins service account Docker access, then restart Jenkins:

```bash
sudo usermod -aG docker jenkins
sudo systemctl restart jenkins
```

Log out/in or restart the Jenkins agent after group changes. Verify as the Jenkins user that `docker ps` and `docker compose version` work. Docker-group membership is effectively root-level access; use this only on a trusted host.

Create a protected environment file on the EC2 host (not in Git):

```bash
sudo mkdir -p /opt/mokszen
sudo cp .env.example /opt/mokszen/.env
sudo nano /opt/mokszen/.env
sudo chown root:jenkins /opt/mokszen/.env
sudo chmod 640 /opt/mokszen/.env
```

Edit both DB passwords to long unique random values. Fill SMTP credentials if email is required, and set the real public domain/IP values. Set Razorpay keys if payment is enabled. Never commit `.env`.

## 2. Push this project to GitHub

Create a GitHub repository and push the contents of this package to its root:

```bash
git init
git add .
git commit -m "Add MoksZen Docker and Jenkins CI/CD"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

For a private repository, configure GitHub credentials in Jenkins and select that credential in the Pipeline SCM configuration.

## 3. Create Jenkins pipeline

1. Open Jenkins at `http://EC2_PUBLIC_IP:8080` (preferably restrict port 8080 to your own IP or access through SSH tunnel).
2. Install/enable **Git**, **Pipeline**, and **GitHub** plugins.
3. New Item → Pipeline → name it `mokszen-cicd`.
4. Select **Pipeline script from SCM** → Git → repository URL → branch `*/main` → Script Path `Jenkinsfile`.
5. Save and run **Build Now** once.

The Jenkinsfile uses the GitHub plugin `githubPush()` trigger. Configure the repository webhook:
- GitHub repository → Settings → Webhooks → Add webhook
- Payload URL: `http://EC2_PUBLIC_IP:8080/github-webhook/`
- Content type: `application/json`
- Event: Just the push event

For production, do not expose Jenkins broadly to the internet. Restrict its security-group source to your IP, or put it behind a secured HTTPS reverse proxy/VPN.

## 4. EC2 security group

Allow inbound:
- TCP 80/443 from the public internet on the existing host Nginx
- TCP 8080 only from your trusted IP for Jenkins administration/webhook access

Do not open MySQL port 3306 or backend port 8082 publicly. The app listener is bound to loopback port 8081; the backend and database are internal Docker services.

## 5. Verify deployment

```bash
cd /path/to/your/checkout
docker compose ps
docker compose logs -f backend
docker compose logs -f frontend
```

Open your existing domain (or test `http://127.0.0.1:8081/` from the EC2 host). If using host Nginx, add the supplied location directives to its existing HTTPS server block and run `sudo nginx -t && sudo systemctl reload nginx`. Push a small frontend change to GitHub and confirm Jenkins starts automatically and deploys it.

## 6. Domain and HTTPS

Point your domain's A record to the EC2 public/Elastic IP. Configure HTTPS using a reverse proxy/certificate (for example, Certbot with host Nginx or an ALB) before using real customer data. Update `APP_BASE_URL` and `APP_CORS_ALLOWED_ORIGINS` to the exact public origin(s), then restart/redeploy.

## Notes / checks before production

- Backend source targets Java 17 and Spring Boot 3.3.4; the Dockerfile builds it with Maven.
- Frontend source uses Node 22 and Vite. Docker builds static assets and serves them with Nginx.
- Existing internship/payment API endpoints are preserved. The original frontend API helper had an undefined `API_PREFIX` and inconsistent `/api` paths; this package corrects those helper paths to `/api/...`.
- The original backend has no dedicated health endpoint. The pipeline smoke test checks the frontend HTTP response, not every backend feature.
- Newsletter and tracking endpoints referenced in the frontend were not found in the supplied backend controllers. Those features may still return 404 until their backend endpoints are implemented.
- The original CORS configuration allowed every origin pattern. Since this deployment uses same-origin Nginx proxying, tighten CORS to explicit production domains before a public production launch.
- The backend currently uses Hibernate `ddl-auto=update`. Review schema migration/backups before production.
- Uploaded user files are stored as database blobs according to the backend README. Database volume backups are essential.
- Jenkins pipeline deployment assumes Jenkins runs on the same EC2 host and can read `/opt/mokszen/.env`. For separate Jenkins and application hosts, use a controlled deployment agent/SSH setup instead.
