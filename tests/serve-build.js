import { preview } from 'vite'

export default async function serveBuild(config) {
  const { hostname, port } = new URL(config.projects[0].use.baseURL)
  const server = await preview({
    configFile: false,
    preview: { host: hostname, port: Number(port), strictPort: true },
  })

  return async () => {
    server.httpServer.closeAllConnections()
    await server.close()
  }
}
