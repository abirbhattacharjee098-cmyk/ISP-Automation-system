# ISP Automation System

## Architecture
- **Backend:** Spring Boot 3, Java 17, Spring Data JPA, JWT, Application Events.
- **Frontend:** React + Vite, Tailwind CSS, Lucide Icons, Axios.
- **Database:** MySQL.
- **Automation:** Spring `@Scheduled` handles billing and user status adjustments automatically.

## How to Run Locally

### 1. Database Setup
Ensure you have MySQL running on `localhost:3306` with user `root` and password `root`. The backend will automatically create the database schema on startup.

### 2. Run the Backend
```bash
cd isp-backend
mvn clean install
mvn spring-boot:run
```
The API runs on `http://localhost:8080`

### 3. Run the Frontend
```bash
cd isp-frontend
npm install
npm run dev
```
The web UI is accessible via `http://localhost:5173`

## Running via Docker
If you want to run everything with zero setup:

First, let's create a `Dockerfile` inside `isp-backend`:
```dockerfile
FROM eclipse-temurin:17-jdk-alpine
VOLUME /tmp
COPY target/*.jar app.jar
ENTRYPOINT ["java","-jar","/app.jar"]
```

And a `Dockerfile` inside `isp-frontend`:
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host"]
```

Then run from the root:
```bash
docker-compose up -d --build
```

## Features
- Simulated "Antigravity Scheduler" that checks inactive plans and bills at night.
- Dark mode modern aesthetics with TailwindCSS.

## 📄 Documentation

Detailed documentation available here:
./docs/PROJECT_DOCS.md
