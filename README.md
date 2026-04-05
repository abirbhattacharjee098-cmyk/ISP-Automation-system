# ISP Automation System

## Overview

The ISP Automation System is a comprehensive full-stack platform designed to streamline and automate the core operations of Internet Service Providers (ISPs). Built with modern technologies, it efficiently manages customer data, automates billing cycles, and optimizes service delivery, providing a seamless and low-effort management experience.

## Features

*   **Customer Management**: Efficiently manage customer information, service subscriptions, and support requests.
*   **Automated Billing**: Scheduler-driven workflows handle recurring billing, invoicing, and payment processing.
*   **Service Operations**: Automate service provisioning, suspension, and other operational tasks.
*   **Modern User Interface**: Intuitive and responsive UI built with React and Tailwind CSS for an enhanced user experience.
*   **Scalable Architecture**: Designed with Spring Boot for a robust, scalable, and maintainable backend.
*   **JWT Authentication**: Secure user authentication and authorization using JSON Web Tokens.

## Technologies Used

*   **Backend**: Spring Boot 3, Java 17, Spring Data JPA, JWT
*   **Frontend**: React, Vite, Tailwind CSS, Lucide Icons, Axios
*   **Database**: MySQL
*   **Deployment**: Docker

## Architecture

*   **Backend**: Spring Boot 3, Java 17, Spring Data JPA, JWT, Application Events.
*   **Frontend**: React + Vite, Tailwind CSS, Lucide Icons, Axios.
*   **Database**: MySQL.
*   **Automation**: Spring `@Scheduled` handles billing and user status adjustments automatically.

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

## 📄 Documentation

Detailed documentation available here:
./docs/PROJECT_DOCS.md
