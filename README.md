# Tech Inventory

The frontend and server build independently. Start each set of commands from the repository root.

## [Frontend](frontend/)

The React and TypeScript app uses Vite. Components and styles live in
[`frontend/src/`](frontend/src/), and static files live in [`frontend/public/`](frontend/public/).

Use Node.js 20.19+ on the 20.x line or 22.12+ and npm.

```sh
cd frontend
npm ci
npm run dev
```

Open the local URL Vite prints. Run `npm run lint` to check the code or
`npm run build` to create a production build in `frontend/dist/`.

## [Server](server/)

The Spring Boot project targets Java 17. Application code lives in
[`server/src/main/java/`](server/src/main/java/), configuration in
[`server/src/main/resources/`](server/src/main/resources/), and tests in
[`server/src/test/java/`](server/src/test/java/).

With PostgreSQL running locally, create an empty database and load
[`SQLTABLE.sql`](SQLTABLE.sql) once from the repository root. Replace
`postgres` with your PostgreSQL username if needed.

```powershell
createdb -h localhost -U postgres tech_inventory
psql -h localhost -U postgres -d tech_inventory -v ON_ERROR_STOP=1 -f SQLTABLE.sql
```

The server and its Spring context test both need a database connection.
Set these variables in your PowerShell session, then use the Maven wrapper
with JDK 17 or later.

```powershell
$env:SPRING_DATASOURCE_URL = "jdbc:postgresql://localhost:5432/tech_inventory"
$env:SPRING_DATASOURCE_USERNAME = "postgres"
$env:SPRING_DATASOURCE_PASSWORD = (Get-Credential -UserName $env:SPRING_DATASOURCE_USERNAME -Message "PostgreSQL login").GetNetworkCredential().Password
cd server
.\mvnw.cmd test
.\mvnw.cmd spring-boot:run
```

On macOS or Linux, use `./mvnw` in place of `.\mvnw.cmd`. If Maven is installed,
you can also use `mvn`. The current starter loads the Spring application context
and exits because it has no web dependency yet.
