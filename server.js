import app from "./config/app.js";

const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Sigma: http://localhost:${PORT}`);
});