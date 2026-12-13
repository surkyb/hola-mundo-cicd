# Hola Mundo CI/CD

Práctica final de DevOps: aplicación web en Node.js (Express) con pruebas, Docker y GitHub Actions.

**Aplicación en producción:** https://hola-mundo-cicd-ae2g.onrender.com/

Diseño de la página generado con Lovable.

## Ejecutar

```bash
npm ci
npm test
npm start        # http://localhost:3000
```

Con Docker:

```bash
docker build -t hola-mundo-cicd .
docker run -p 3000:3000 hola-mundo-cicd
```

## Pipeline (`.github/workflows/ci-cd.yml`)

En cada push a `main`:

1. Instala las dependencias (`npm ci`) y ejecuta las pruebas unitarias.
2. Construye la imagen y la sube a Docker Hub.
3. Dispara el despliegue de esa imagen en Render.

## Configuración (una sola vez)

En GitHub, *Settings → Secrets and variables → Actions*:

| Tipo     | Nombre               | Valor                                          |
|----------|----------------------|------------------------------------------------|
| Secret   | `DOCKERHUB_USERNAME` | Usuario de Docker Hub                          |
| Secret   | `DOCKERHUB_TOKEN`    | Token de Docker Hub con permiso Read & Write   |
| Secret   | `RENDER_DEPLOY_HOOK` | Deploy Hook del servicio de Render             |

En Render: *New → Web Service → Existing Image*, con la imagen
`docker.io/<usuario>/hola-mundo-cicd:latest`. El Deploy Hook está en *Settings* del servicio.
