import express from "express";

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.get("/api/hello", (_req, res) => {
  res.type("text/plain").send("Hello World");
});

app.listen(port, (error) => {
  if (error) throw error;
  console.log(`Backend listening on http://localhost:${port}`);
});
