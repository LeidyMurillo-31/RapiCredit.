const http = require("http");
const fs = require("fs");
const path = require("path");
const { procesarSalarios } = require("./codigo");

const PUERTO = 3000;
const CARPETA_RAIZ = path.join(__dirname, "..");

const tiposMime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".pdf": "application/pdf"
};

const servidor = http.createServer(function (req, res) {
  // Al entrar a la raíz, redirige a la ventana de login en HTML/index.html
  if (req.url === "/") {
    res.writeHead(302, { Location: "/HTML/index.html" });
    res.end();
    return;
  }

  // Ruta POST en Node para recibir y procesar salarios
  if (req.method === "POST" && req.url === "/api/salarios") {
    let cuerpo = "";
    req.on("data", function (parte) {
      cuerpo += parte;
    });
    req.on("end", function () {
      try {
        const datos = JSON.parse(cuerpo);
        const resultado = procesarSalarios(datos.salario1, datos.salario2, datos.salario3);
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(resultado));
      } catch (error) {
        res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ error: error.message }));
      }
    });
    return;
  }

  // Servir archivos estáticos (HTML, CSS, JS)
  const rutaArchivo = path.join(CARPETA_RAIZ, req.url);
  const extension = path.extname(rutaArchivo);

  fs.readFile(rutaArchivo, function (error, contenido) {
    if (error) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Archivo no encontrado");
      return;
    }

    res.writeHead(200, { "Content-Type": tiposMime[extension] || "text/plain" });
    res.end(contenido);
  });
});

servidor.listen(PUERTO, function () {
  console.log("Servidor corriendo en http://localhost:" + PUERTO);
});