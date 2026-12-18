import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    cacheComponents: false,
    partialPrefetching: false,
    reactCompiler: true,
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
    transpilePackages: ["@packages/validation", "@packages/types"],
    
    redirects: async () => {
        return [
            { source: "/sign-in", destination: "/auth/login", permanent: true },
            { source: "/signin", destination: "/auth/login", permanent: true },
            { source: "/login", destination: "/auth/login", permanent: true },
            { source: "/auth", destination: "/auth/login", permanent: true },
            { source: "/sign-up", destination: "/auth/register", permanent: true },
            { source: "/signup", destination: "/auth/register", permanent: true },
            { source: "/register", destination: "/auth/register", permanent: true },
            { source: "/home", destination: "/", permanent: true },
        ];
    },
};

export default nextConfig;
