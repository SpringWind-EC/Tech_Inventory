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

### 1. Start PostgreSQL on Windows

Open PowerShell in the repository root (the folder containing
[`SQLTABLE.sql`](SQLTABLE.sql)). Check the Windows service and the database port.

```powershell
Get-Service -Name '*postgres*'
pg_isready -h localhost -p 5432
```

If the service shows `Running` and the port reports `accepting connections`,
continue to step 2. If the service is stopped, open PowerShell **as Administrator**
and run the following commands. Replace `postgresql-x64-18` with the name from
`Get-Service` if your version differs.

```powershell
Start-Service -Name 'postgresql-x64-18'
pg_isready -h localhost -p 5432
```

Return to your regular PowerShell window for the remaining steps. If PowerShell
cannot find `pg_isready`, `createdb`, or `psql`, add your PostgreSQL installation's
`bin` folder to the current session. For example, for an installation under
`E:\PostgreSQL`, run `$env:Path = "E:\PostgreSQL\bin;$env:Path"`.

### 2. Create the database and tables once

These examples use the local PostgreSQL role `postgres`. If prompted, enter
the password you set for that role during PostgreSQL installation. This is
separate from the username and password you will register in the app.

From the repository root, check whether the database exists.

```powershell
psql -h localhost -p 5432 -U postgres -d postgres -c "SELECT datname FROM pg_database WHERE datname = 'tech_inventory';"
```

If the result shows `(0 rows)`, create the database.

```powershell
createdb -h localhost -p 5432 -U postgres tech_inventory
```

If the database already exists, skip `createdb` and check its tables with
the verification command below. **Run the schema import only on an empty
database.** The script creates tables and will fail if they already exist.

```powershell
psql -h localhost -p 5432 -U postgres -d tech_inventory --single-transaction -v ON_ERROR_STOP=1 -f .\SQLTABLE.sql
```

Verify the tables.

```powershell
psql -h localhost -p 5432 -U postgres -d tech_inventory -c "\dt public.*"
```

Look for `users`, `persistent_logins`, `warehouse`, and `inventory`.
Spring Session creates its own session tables when the backend starts.
The SQL script does not create an application user.

### 3. Configure Spring Boot once

Spring Boot reads `server/.env.local` when launched from the `server` folder.
If the file already exists, check its values and keep your existing secrets.
Otherwise, create it with these four lines and replace the two placeholders.

```properties
SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/tech_inventory
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=YOUR_POSTGRESQL_PASSWORD
REMEMBER_ME_KEY=YOUR_RANDOM_SECRET
```

For a new installation, generate the remember-me key once in PowerShell and
paste the output after `REMEMBER_ME_KEY=`. Keep this file private. Git ignores it.

```powershell
$bytes = New-Object byte[] 32
[System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
[Convert]::ToBase64String($bytes)
```

### 4. Start the backend

With JDK 17 or later installed, run these commands from the repository root.

```powershell
cd server
.\mvnw.cmd spring-boot:run
```

Leave that terminal open. Visit [the CSRF endpoint](http://localhost:8080/api/auth/csrf)
to check that the backend responds with JSON. Press Ctrl+C to stop the backend.
To run the tests, use `.\mvnw.cmd test` from `server` with PostgreSQL running.
On macOS or Linux, use `./mvnw` in place of `.\mvnw.cmd`.

**On later starts**, check PostgreSQL in step 1 and start the backend in step 4.
Skip database creation, schema import, and key generation.
