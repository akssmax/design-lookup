import { createFileRoute } from '@tanstack/react-router'
import { CORS_HEADERS, origin, preflight } from './api/-shared'
import { SERVER_INFO, handleRpc } from './api/-mcp'

function rpcJson(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, 'content-type': 'application/json', 'cache-control': 'no-store' },
  })
}

export const Route = createFileRoute('/mcp')({
  server: {
    handlers: {
      OPTIONS: () => preflight(),
      // Stateless server: no server-initiated SSE stream, so GET only describes the endpoint.
      GET: ({ request }) => {
        if ((request.headers.get('accept') ?? '').includes('text/event-stream')) {
          return new Response('This MCP server is stateless and does not offer an SSE stream.', { status: 405, headers: { ...CORS_HEADERS, allow: 'POST, OPTIONS' } })
        }
        return rpcJson({ ...SERVER_INFO, transport: 'streamable-http', endpoint: `${origin(request)}/mcp`, usage: 'POST JSON-RPC 2.0 messages (initialize, tools/list, tools/call, ping).' })
      },
      DELETE: () => new Response(null, { status: 405, headers: { ...CORS_HEADERS, allow: 'POST, OPTIONS' } }),
      POST: async ({ request }) => {
        let body: unknown
        try {
          body = await request.json()
        } catch {
          return rpcJson({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, 400)
        }
        const base = origin(request)
        if (Array.isArray(body)) {
          if (body.length === 0) return rpcJson({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Invalid Request' } }, 400)
          const responses = (await Promise.all(body.map((m) => handleRpc(m, base)))).filter((r) => r !== null)
          return responses.length ? rpcJson(responses) : new Response(null, { status: 202, headers: CORS_HEADERS })
        }
        const response = await handleRpc(body, base)
        return response ? rpcJson(response) : new Response(null, { status: 202, headers: CORS_HEADERS })
      },
    },
  },
})
