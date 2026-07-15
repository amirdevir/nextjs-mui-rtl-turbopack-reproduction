# Reproduction

## Environment

- Next.js 16.2.10
- React 19.2
- MUI 9.2
- Pages Router
- Emotion
- RTL

## Steps

Install dependencies:

```bash
npm install
```

Run with Turbopack:

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

### Result

The page is rendered without RTL styles during SSR.

Inspect the generated HTML:

```
data-emotion="css ..."
```

instead of

```
data-emotion="muirtl ..."
```

Navigate to another page and back.

Now RTL styles are applied correctly because the client Emotion cache is used.

---

Run with Webpack:

```bash
npm run dev:webpack
```

No code changes are required.

SSR now correctly generates:

```
data-emotion="muirtl ..."
```

RTL styles are applied correctly during the initial server render.