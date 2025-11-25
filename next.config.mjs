/** @type {import('next').NextConfig} */

const nextConfig = {
	turbopack: {},
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "**",
			},
		],
	},
	typescript: {
		ignoreBuildErrors: true,
	},
	eslint: {
		ignoreDuringBuilds: true,
	},
	experimental: {
		// keep an empty experimental object to avoid Next complaining about unknown fields
	},
};

export default nextConfig;
