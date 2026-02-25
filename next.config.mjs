/** @type {import('next').NextConfig} */
const nextConfig = {
    // Allow larger response bodies for LLM streaming
    experimental: {
        serverActions: { bodySizeLimit: "10mb" }
    }
};

export default nextConfig;
