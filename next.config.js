/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**',
            },
        ],
    },
    // Värderingssidan ligger i ett eget Vercel-projekt (football-field) och visas under /valuation.
    // Den hämtas härifrån så att den får samma domän och alltid är den senaste versionen.
    async rewrites() {
        return [
            {
                source: '/valuation/app/:path*',
                destination: 'https://football-field-bay.vercel.app/:path*',
            },
        ]
    },
    experimental: {
        appDir: true,
        serverComponentsExternalPackages: ['pdf-parse', 'xlsx']
    }
}

module.exports = nextConfig 