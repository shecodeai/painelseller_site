/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // A política de privacidade fica só no app (um lugar para atualizar). O endereço antigo continua valendo.
    return [
      {
        source: "/privacidade",
        destination: "https://app.painelseller.com.br/privacidade",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
