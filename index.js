// https://tediousjs.github.io/node-mssql/

const express = require("express");
const sql = require("mssql"); // uses tedious internally
const port = 3000;

process.loadEnvFile(".env");

const app = express();
const sqlConfig = {
  authentication: {
    type: "default",
    options: {
      userName: process.env.DB_USER,
      password: process.env.DB_PWD,
    },
  },
  server: "localhost",
  database: process.env.DB_NAME,
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
  // When testing against localhost\\sqlexpress, these parameters are optional
  options: {
    encrypt: false, // for azure
    trustServerCertificate: true, // change to true for local dev / self-signed certs
    port: 1433,
    connectTimeout: 5000,
    requestTimeout: 5000,
  },
};
//instantiate a connection pool
const appPool = new sql.ConnectionPool(sqlConfig);

app.get("/", async (req, res) => {
  try {
    const pool = req.app.locals.db;
    const result = await pool.request().query("SELECT * FROM dbo.tbTest");
    res.json(result.recordset);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`);
// });

//connect the pool and start the web server when done
appPool
  .connect()
  .then(function (pool) {
    app.locals.db = pool;
    const server = app.listen(3000, function () {
      const host = server.address().address;
      const port = server.address().port;
      console.log("Example app listening at http://%s:%s", host, port);
    });
  })
  .catch(function (err) {
    console.error("Error creating connection pool", err);
  });
