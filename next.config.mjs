import { createRequire } from 'node:module'
import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Your Next.js config here
}

if (process.env.BLA_RELEASE === '1') {
  const previous = nextConfig.webpack
  nextConfig.productionBrowserSourceMaps = false
  nextConfig.webpack = (config, context) => {
    const result = previous ? previous(config, context) : config
    if (!context.dev && !context.isServer) {
      const ProtectRoutes = createRequire(process.cwd() + '/package.json')('./protection/routes.cjs')
      result.optimization.realContentHash = true
      result.plugins.push(new ProtectRoutes())
    }
    return result
  }
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
