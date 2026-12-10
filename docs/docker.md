# DevFlow Docker Guide



This guide explains how to build and run the DevFlow frontend and backend using Docker.



## 1. Prerequisites



- Docker Desktop installed and running.

- Docker Engine and Docker Compose.

- Node.js and npm for local development.



## 2. Docker Architecture



| Service | Technology | Port |

|---|---|---|

| Frontend | React + Nginx | 8080 |

| Backend | Node.js + Express | 5000 |

| Database | PostgreSQL 16 | 5432 |



The frontend and backend use multi-stage Docker builds. Both application containers run as non-root users.



## 3. Start PostgreSQL



Run from the project root:



```cmd

docker compose up -d postgres

```



Check container status:



```cmd

docker ps

```



## 4. Build Docker Images



Build the backend:



```cmd

docker build -t devflow-api:latest ./server

```



Build the frontend:



```cmd

docker build -t devflow-web:latest ./client

```



## 5. Run the Backend



Find the Docker Compose network:



```cmd

docker network ls

```



Use the network created for this project. For the default project configuration, it is typically:



`devflow-collaborative-project-management-platform_default`



Start the backend (replace the network name if yours is different):



```cmd

docker run -d --name devflow-api --network devflow-collaborative-project-management-platform_default -p 5000:5000 -e NODE_ENV=production -e PORT=5000 -e DATABASE_URL="postgresql://devflow:devflow_local_password@postgres:5432/devflow?schema=public" -e JWT_SECRET="REPLACE_WITH_A_SECRET_OF_AT_LEAST_32_CHARACTERS" -e CLIENT_URL="http://localhost:8080" devflow-api:latest

```



Use a secure JWT secret in production. Never commit real secrets.



## 6. Run the Frontend



```cmd

docker run -d --name devflow-web -p 8080:8080 devflow-web:latest

```



Open the application:



http://localhost:8080



## 7. Health Checks



Frontend:



http://localhost:8080/health



Backend:



http://localhost:5000/api/health



Check container health:



```cmd

docker ps

```



## 8. Non-root Execution



The backend runs as the Node.js user, and the frontend runs as the Nginx user.



Verify:



```cmd

docker exec devflow-api id

docker exec devflow-web id

```



## 9. Useful Docker Commands



View containers:



```cmd

docker ps

```



View backend logs:



```cmd

docker logs devflow-api

```



View frontend logs:



```cmd

docker logs devflow-web

```



Stop application containers:



```cmd

docker stop devflow-api devflow-web

```



Remove application containers:



```cmd

docker rm devflow-api devflow-web

```



Stop PostgreSQL:



```cmd

docker compose stop postgres

```



## 10. Troubleshooting



- Ensure Docker Desktop is running.

- If a port is already in use, choose another host port.

- If the API cannot connect to PostgreSQL, verify the network, credentials, and database health.

- If a container exits, inspect its logs using `docker logs`.

- Ensure all required environment variables are supplied.

- The API health endpoint checks API availability; it does not verify that database migrations have been applied.
