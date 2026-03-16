const express = require("express");
const router = express.Router();
const path = require("path");

// Ruta principal que muestra la página index.html
router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// Ruta de estado del servidor
router.get("/status", (req, res) => {
  res.json({
    status: "ok",
    message: "Servidor funcionando correctamente",
  });
});

module.exports = router;