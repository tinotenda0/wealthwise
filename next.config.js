/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Redirect chain: A -> B -> C (intentional SEO disaster)
      {
        source: '/old-investing',
        destination: '/investing-2023',
        permanent: true,
      },
      {
        source: '/investing-2023',
        destination: '/investing',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
