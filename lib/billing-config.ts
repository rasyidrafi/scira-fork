import 'server-only';

// Server-side configuration. Pass only availability and checkout slugs to clients.
const polarAccessToken = process.env.POLAR_ACCESS_TOKEN?.trim();
const polarWebhookSecret = process.env.POLAR_WEBHOOK_SECRET?.trim();
const polarProductId = process.env.NEXT_PUBLIC_STARTER_TIER?.trim();
const polarSlug = process.env.NEXT_PUBLIC_STARTER_SLUG?.trim();

export const polarConfig =
  polarAccessToken && polarWebhookSecret && polarProductId && polarSlug
    ? { accessToken: polarAccessToken, webhookSecret: polarWebhookSecret, productId: polarProductId, slug: polarSlug }
    : null;

const dodoApiKey = process.env.DODO_PAYMENTS_API_KEY?.trim();
const dodoWebhookSecret = process.env.DODO_PAYMENTS_WEBHOOK_SECRET?.trim();
const dodoProProductId = process.env.NEXT_PUBLIC_PREMIUM_TIER?.trim();
const dodoProSlug = process.env.NEXT_PUBLIC_PREMIUM_SLUG?.trim();
const dodoMaxProductId = process.env.NEXT_PUBLIC_MAX_TIER?.trim();
const dodoMaxSlug = process.env.NEXT_PUBLIC_MAX_SLUG?.trim();

export const dodoConfig =
  dodoApiKey && dodoWebhookSecret && dodoProProductId && dodoProSlug && dodoMaxProductId && dodoMaxSlug
    ? {
        apiKey: dodoApiKey,
        webhookSecret: dodoWebhookSecret,
        proProductId: dodoProProductId,
        proSlug: dodoProSlug,
        maxProductId: dodoMaxProductId,
        maxSlug: dodoMaxSlug,
      }
    : null;
