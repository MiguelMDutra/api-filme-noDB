import app from "./config/app.js";

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Sigma: http://localhost:${PORT}`);
});
