# Quickstart

To run this example, you will need to have a Microsoft SQL Server instance running and accessible on port 1433. You can use a local installation of SQL Server or a cloud-based service like Azure SQL Database.

1. **Set Up Your Database**: Create a new database and a table to store your data. For example, you can run the following SQL commands in Windows Command Prompt using `sqlcmd` or any SQL client tool:

`sqlcmd -S .\SQLEXPRESS`

```sql
CREATE DATABASE Test;
USE Test;

CREATE TABLE dbo.Test (
    id INT PRIMARY KEY IDENTITY(1,1),
    name NVARCHAR(255) NOT NULL
);

```

2. Create a `.env` file with your database connection details or equivalent. See the `.env.example` file for reference.

3. Run the application:

```
pnpm install
pnpm start
```
