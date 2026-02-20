OTA (Self-hosted) — Setup

Overview
- This project uses a self-hosted OTA approach: generated `dist` files are uploaded to S3 and a `manifest.json` is published.
- The Nuxt client checks `manifest.json` and will attempt to trigger a native hot-code-push plugin if available, otherwise it opens the bundle url.

Quick start (S3)

1) Ensure AWS credentials are configured (env or profile).

2) Build static bundle:

```bash
npm run ota:prepare
```

3) Upload the bundle to S3 (set `S3_BUCKET`, optional `S3_REGION`, `S3_PREFIX`, `OTA_VERSION`):

```bash
S3_BUCKET=my-bucket S3_REGION=eu-west-1 npm run ota:upload
```

4) Configure the client runtime config (example in `nuxt.config.ts`):

```ts
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      otaManifestUrl: process.env.OTA_MANIFEST_URL || 'https://my-bucket.s3.eu-west-1.amazonaws.com/ota/manifest.json'
    }
  }
})
```

Notes
- The script `scripts/ota-upload.mjs` will upload `dist` by default. Change `OTA_DIST_DIR` env var if your output differs.
- If you want full automatic replace of local web assets on device, install and configure a native hot-code-push plugin and ensure the plugin exposes `sync` / `update` methods used in `plugins/ota.client.ts`.
- You can make the uploaded files public or serve them via a CloudFront distribution for better caching.
