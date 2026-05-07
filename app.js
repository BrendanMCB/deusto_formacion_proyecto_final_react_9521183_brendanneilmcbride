const express = require("express");
const patientRoutes = require("./routes/patientRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/patients", patientRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "La API REST esta en funcionamiento",
    docs: "/api/health",
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "api",
    timestamp: new Date().toISOString(),
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: "No encontrado",
    message: "La ruta no existe",
  });
});

app.listen(PORT, () => {
  console.log(`API server listening on port ${PORT}`);
});
