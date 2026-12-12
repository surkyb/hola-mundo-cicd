const app = require('./app');

const port = process.env.PORT || 3000;

const server = app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});

// Permite que "docker stop" cierre el contenedor de inmediato.
process.on('SIGTERM', () => server.close());
