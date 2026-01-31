/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Mempercepat build dengan mengabaikan linting saat proses build
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Mempercepat build dengan mengabaikan error type-check saat proses build
    ignoreBuildErrors: true,
  },
}

module.exports = nextConfig
