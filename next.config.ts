import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**',
            },
        ],
    },
    // @ts-ignore - Turbopack root config to fix multiple lockfiles warning
    turbopack: {
        root: '.',
    },
};

export default nextConfig;
