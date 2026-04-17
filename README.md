# Transformes AI

Panel con registro/login, dashboard y comparación de embeddings con Gemini.

## Requisitos

- Node.js 18+
- MongoDB (Atlas o local)
- Clave de API de Gemini

## Configuración

1. Copia el ejemplo de variables de entorno:

```bash
copy .env.local.example .env.local
```

2. Completa las variables:

```
MONGODB_URI=...
JWT_SECRET=...
GEMINI_API_KEY=...
```

## Desarrollo

```bash
npm install
npm run dev
```

Luego abre [http://localhost:3000](http://localhost:3000).

## Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `POST /api/embeddings`
