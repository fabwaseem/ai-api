# AI API

Express + MongoDB API that wraps OpenAI for stock-content workflows: generate image prompts from a keyword, write stock-site metadata (title and keywords) from a keyword or an image, and describe images. Access is controlled with API keys that have a usage limit, or by passing your own OpenAI key.

## Endpoints

| Method | Path | Auth | Purpose |
|---|---|---|---|
| `POST` | `/stock-prompt` | API key | Image prompt from a `keyword` (optional `model`) |
| `POST` | `/adobe-meta` | API key | Stock metadata from a `keyword` and/or `imageBase64` |
| `POST` | `/describe` | API key | Description of an image |
| `POST` | `/key` | admin | Create a new API key |

Send either an `X-API-Key` header (a key issued by `/key`, counted against its usage limit, 50 requests by default) or an `OpenAI-ApiKey` header to use your own OpenAI key.

## Run

```bash
npm install
cp .env.example .env
npm run dev          # or: npm run build && npm start
```

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB connection string (API keys and usage) |
| `OPENAI_API_KEY` | OpenAI key used for requests made with an issued API key |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH` | Credentials checked by the admin guard for `/key` |
| `PORT` | Server port |

## Tech stack

Express, TypeScript, Mongoose, the OpenAI SDK, rate limiting, CORS.

## License

MIT, see [LICENSE](LICENSE).

Built by [Waseem Anjum](https://fabwaseem.com).
