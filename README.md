# Shelf API

A lightweight Express API written in TypeScript.

## Requirements

- Node.js
- npm

## Setup

```bash
npm install
```

Create a `.env` file in the project root if you need to override the defaults:

```dotenv
PORT=3000
NODE_ENV=development
```

Environment variables are optional; the application uses port `3000` and `development` mode by default.

## Run locally

Start the API with automatic restarts during development:

```bash
npm run dev
```

The server is available at `http://localhost:3000` by default.

## Build and start

Compile the TypeScript source:

```bash
npm run build
```

Run the compiled application:

```bash
npm start
```

## API

### Health check

`GET /health`

Example response:

```json
{
  "success": true,
  "data": {
    "status": "ok",
    "uptime": 12.34
  }
}
```

## Scripts

- `npm run dev` - start the TypeScript source with automatic restarts
- `npm run build` - compile the project to `dist`
- `npm start` - run the compiled server
