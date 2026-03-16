
// Controlador principal que gestiona las respuestas de las rutas

exports.home = (req, res) => {
  res.send("<h1>Bienvenido al servidor Node.js con Express</h1>");
};

exports.status = (req, res) => {
  res.json({
    status: "ok",
    message: "Servidor funcionando correctamente"
  });
};
