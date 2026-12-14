# AI Career Assistant

An AI-powered career preparation platform. This repository currently contains the React frontend, Spring Boot authentication service, and PostgreSQL authentication schema.

## Repository layout

```text
ai-career-assistant/
├── backend/
│   └── auth-service/
│       ├── src/
│       │   └── main/resources/
│       │       ├── application.properties
│       │       └── application-local.properties.example
│       ├── .mvn/
│       ├── mvnw
│       ├── mvnw.cmd
│       └── pom.xml
├── database/
│   └── migrations/
│       └── V1__create_auth_tables.sql
├── frontend/
│   ├── src/
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
├── .gitignore
├── run-backend.cmd
└── run-frontend.cmd
```

Application source files have been retained. Local credentials, `.git` history, Maven build output, and installed Node dependencies are not included in this setup package.

## Prerequisites (Windows)

Install these on each developer's laptop:

- **JDK 17** (the Maven project is configured for Java 17).
- **Node.js 20.19+ or 22.12+** (required by the Vite version in `package-lock.json`).
- **PostgreSQL** and pgAdmin 4.
- Git.

Check Java and Node:

```cmd
java -version
javac -version
node --version
npm --version
```

Use the exact host name `localhost` for both frontend and backend during local development. The backend CORS configuration currently allows `http://localhost:5173`.

## 1. Clone the repository and select the branch

```cmd
git clone YOUR_GITHUB_REPOSITORY_URL
cd ai-career-assistant
git switch feature/authentication
```

Use the branch name your team has actually pushed. If the authentication work has already been merged into `develop`, switch to `develop` instead.

## 2. Create the PostgreSQL database

1. Start the local PostgreSQL service.
2. Open pgAdmin and connect to the local server.
3. Create a database named `assistant`.
4. Open **Tools → Query Tool** for the `assistant` database.
5. Open and execute `database/migrations/V1__create_auth_tables.sql`.

The migration creates these tables:

- `users`
- `user_auth`
- `email_verification_tokens`

The SQL uses `IF NOT EXISTS`, so it can also add the missing email-verification table to a database where the first two tables already exist. It does not alter existing table definitions.

Important application settings:
- `spring.jpa.hibernate.ddl-auto=none` means Hibernate does not create tables.
- `spring.flyway.enabled=false` means Flyway does not execute the migration automatically.

Therefore, execute the SQL manually in pgAdmin for a new local database.

## 3. Configure the backend for this laptop

Copy the example file:

```cmd
copy backend\auth-service\src\main\resources\application-local.properties.example backend\auth-service\src\main\resources\application-local.properties
```

Open the newly created `application-local.properties` and replace every `CHANGE_ME` value.

### PostgreSQL

Use the username and password configured on this laptop:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/assistant
spring.datasource.username=postgres
spring.datasource.password=YOUR_LOCAL_POSTGRES_PASSWORD
```

### JWT

The JWT key must be Base64 for at least 32 random bytes. Generate a different value for each developer in PowerShell:

```powershell
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
[Convert]::ToBase64String($bytes)
```

Copy the generated output into:

```properties
app.jwt.secret=PASTE_GENERATED_VALUE_HERE
```

Do not share JWT signing secrets in chat or commit them to Git.

### Gmail email verification

The registration service sends an email verification message. Use a Gmail account with 2-Step Verification enabled and create an App Password. Put the Gmail address and App Password in:

```properties
spring.mail.username=YOUR_GMAIL_ADDRESS
spring.mail.password=YOUR_GMAIL_APP_PASSWORD
```

Use a newly generated App Password. Do not put your normal Gmail password here.

### Google OAuth

Use a Google OAuth 2.0 **Web application** client. Put its matching Client ID and Client Secret in the local properties file:

```properties
spring.security.oauth2.client.registration.google.client-id=YOUR_GOOGLE_CLIENT_ID
spring.security.oauth2.client.registration.google.client-secret=YOUR_GOOGLE_CLIENT_SECRET
```

In Google Cloud Console, add this exact Authorized redirect URI:

```text
http://localhost:8080/login/oauth2/code/google
```

The client ID and secret must belong to the same OAuth client. A developer without valid Google OAuth credentials can still run the frontend and backend, but Google sign-in will not work until credentials are configured.

## 4. Configure the frontend

Copy the frontend environment template:

```cmd
copy frontend\.env.example frontend\.env
```

It should contain:

```dotenv
VITE_API_BASE_URL=http://localhost:8080
```

This value is required. The frontend uses it as the Axios base URL. Do not leave it blank.

## 5. Start the backend

Make sure PostgreSQL is running and that `application-local.properties` has been filled in.

From the repository root, run:

```cmd
run-backend.cmd
```

Or run the equivalent commands manually:

```cmd
cd backend\auth-service
mvnw.cmd -Dspring-boot.run.profiles=local spring-boot:run
```

The Maven Wrapper may download Maven and project dependencies on the first run, so internet access is needed for the initial build.

When startup succeeds, check:

```text
http://localhost:8080/api/health
```

Expected response:

```text
AI Career Assistant Backend is running!
```

Keep this terminal open.

## 6. Start the frontend

Open a second CMD window at the repository root and run:

```cmd
run-frontend.cmd
```

Or run manually:

```cmd
cd frontend
npm ci
npm run dev
```

Open:

```text
http://localhost:5173
```

Keep the frontend running on this exact URL so it matches the backend CORS configuration.

## 7. Test the authentication flow

1. Open `http://localhost:5173/register`.
2. Register using an email address you can access.
3. Confirm that the verification email arrives.
4. Open the verification link from the email.
5. Return to the login page and log in.
6. Test Google sign-in after the Google OAuth credentials and redirect URI are configured.

If registration fails after the user rows appear in the database, check the backend terminal for an SMTP error. The registration service sends the verification email as part of registration, so valid Gmail SMTP configuration is required for the complete registration flow.

## 8. Git and secrets

The root `.gitignore` excludes:

- `.env` and other local environment files.
- `application-local.properties`.
- `node_modules`, `target`, and build output.

Commit the example files, not the real local files:

- Commit `frontend/.env.example`.
- Commit `backend/auth-service/src/main/resources/application-local.properties.example`.
- Do not commit `frontend/.env`.
- Do not commit `backend/auth-service/src/main/resources/application-local.properties`.

Check that Git ignores the local backend configuration:

```cmd
git check-ignore -v backend/auth-service/src/main/resources/application-local.properties
```

Check the frontend environment file:

```cmd
git check-ignore -v frontend/.env
```

If a real secret was ever committed to Git history, deleting the file in a later commit does not remove it from that history. Rotate the exposed secret and clean the repository history before sharing the repository further.

## Troubleshooting

### Frontend says Network Error / request failed

- Confirm the backend responds at `http://localhost:8080/api/health`.
- Confirm `frontend/.env` contains `VITE_API_BASE_URL=http://localhost:8080`.
- Restart Vite after changing `.env`.
- Open the frontend at `http://localhost:5173`, not `127.0.0.1` or another port.

### Backend cannot connect to PostgreSQL

- Confirm PostgreSQL is running.
- Confirm the database is named `assistant`.
- Check the local PostgreSQL username and password in `application-local.properties`.
- Confirm the JDBC URL uses the actual PostgreSQL port (default `5432`).

### Backend starts but registration fails

- Check the backend log for SMTP authentication errors.
- Confirm the Gmail address and newly generated App Password.
- Confirm the schema script created `email_verification_tokens`.

### Google login fails

- Confirm the Client ID and Client Secret are a matching pair.
- Confirm the Authorized redirect URI is exactly `http://localhost:8080/login/oauth2/code/google`.
- Confirm the frontend is running at `http://localhost:5173`.
- Check the browser Network tab and backend terminal for the actual response/error.
