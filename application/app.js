const http = require("http");
const sql = require("mssql");

const PORT = process.env.PORT || 8080;

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function databaseConfig() {
  const required = ["DB_HOST", "DB_PORT", "DB_NAME", "DB_USER", "DB_PASSWORD"];
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length) {
    throw new Error("Missing environment variables: " + missing.join(", "));
  }

  return {
    server: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    options: {
      encrypt: true,
      // For this learning project only. For production, configure and validate
      // the Amazon RDS CA certificate instead of trusting the server certificate.
      trustServerCertificate: true
    },
    connectionTimeout: 15000,
    requestTimeout: 15000,
    pool: { max: 5, min: 0, idleTimeoutMillis: 30000 }
  };
}

const server = http.createServer(async (req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("OK");
  }

  if (req.url !== "/" && !req.url.startsWith("/?")) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Not found");
  }

  let pool;
  try {
    pool = await sql.connect(databaseConfig());
    const result = await pool.request().query(
      "SELECT TOP (10) StudentID, StudentName, Email FROM dbo.Students ORDER BY StudentID"
    );

    const rows = result.recordset.map((row) => `
      <tr>
        <td>${escapeHtml(row.StudentID)}</td>
        <td>${escapeHtml(row.StudentName)}</td>
        <td>${escapeHtml(row.Email)}</td>
      </tr>
    `).join("");

    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Elastic Beanstalk + RDS</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 900px; margin: 40px auto; padding: 0 18px; color: #222; }
    .success { padding: 14px; background: #e8f5e9; border: 1px solid #81c784; border-radius: 8px; }
    table { border-collapse: collapse; width: 100%; margin-top: 20px; }
    th, td { border: 1px solid #ccc; padding: 10px; text-align: left; }
    th { background: #f2f2f2; }
  </style>
</head>
<body>
  <h1>AWS Elastic Beanstalk + Amazon RDS</h1>
  <p class="success"><strong>Success!</strong> The Node.js application connected to the RDS SQL Server database.</p>
  <p><strong>Database:</strong> ${escapeHtml(process.env.DB_NAME)}</p>
  <h2>Students table (up to 10 rows)</h2>
  ${result.recordset.length
    ? `<table><thead><tr><th>Student ID</th><th>Student Name</th><th>Email</th></tr></thead><tbody>${rows}</tbody></table>`
    : "<p>The Students table is connected, but it has no rows yet.</p>"}
</body>
</html>`;

    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(html);
  } catch (error) {
    console.error("Database/application error:", error.code || error.name || "Error");
    res.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<!doctype html><html><body style="font-family:Arial;margin:40px">
      <h1>Application is running, but the database check failed.</h1>
      <p>Check the Elastic Beanstalk environment properties, RDS security group, database name, and Students table.</p>
      <p>Error code: ${escapeHtml(error.code || error.name || "Unknown")}</p>
    </body></html>`);
  } finally {
    if (pool) {
      try { await pool.close(); } catch (_) {}
    }
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server listening on port ${PORT}`);
});
