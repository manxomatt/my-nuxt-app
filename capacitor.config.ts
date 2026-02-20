import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'id.ota.nuxtapp',
  appName: 'my-nuxt-app',
  webDir: 'dist',
  plugins: {
    CapacitorUpdater: {
      // Recommended defaults — override with real URLs / keys in CI or env
      autoUpdate: true,
      appReadyTimeout: 10000,
      responseTimeout: 20,
      autoDeleteFailed: true,
      autoDeletePrevious: false,
      // For self-hosted updates point to your manifest/update endpoints
      // Point updateUrl to a server endpoint or a manifest JSON; for S3-hosted
      // manifest use the manifest.json uploaded by `ota:upload`.
      updateUrl: process.env.CAPGO_UPDATE_URL || process.env.OTA_MANIFEST_URL || `https://${process.env.S3_BUCKET || 'pointhub-s3'}.s3.${process.env.S3_REGION || 'us-east-1'}.amazonaws.com/${process.env.S3_PREFIX || 'ota'}/manifest.json`,
      channelUrl: process.env.CAPGO_CHANNEL_URL || '',
      statsUrl: process.env.CAPGO_STATS_URL || '',
      // Security: set publicKey in CI if using encrypted bundles
      publicKey: process.env.CAPGO_PUBLIC_KEY || undefined,
      // Keep the default channel unless you need to override
      defaultChannel: 'default',
      // Developer options (disable in production)
      shakeMenu: false,
      allowShakeChannelSelector: false,
    }
  }
};

export default config;
