// Cabeçalhos de segurança aplicados a todas as rotas. Não há uma CSP completa
// de propósito: só `frame-ancestors`, que impede o site de ser embutido em
// iframes de terceiros (clickjacking) sem restringir scripts, estilos ou
// imagens (html-to-image, Vercel Analytics etc. continuam funcionando).
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'self' https://batalha.org https://*.batalha.org",
  },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  env: {
    // Exposed to the client so a diagnostics report says exactly which deploy
    // produced it. Set automatically on Vercel builds.
    NEXT_PUBLIC_COMMIT_SHA:
      process.env.VERCEL_GIT_COMMIT_SHA || process.env.COMMIT_SHA || "",
  },
};

module.exports = nextConfig;
