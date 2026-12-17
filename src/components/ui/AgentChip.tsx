import { Icon } from './Icon'

/** Small persistent link to the machine-readable twin of this page. */
export function AgentChip({ json, markdown }: { json?: string; markdown?: string }) {
  return (
    <span className="agent-chip">
      <Icon name="source" />
      <span>For agents</span>
      {markdown ? (
        <a href={markdown} type="text/markdown">
          Markdown
        </a>
      ) : null}
      {json ? (
        <a href={json} type="application/json">
          JSON
        </a>
      ) : null}
    </span>
  )
}
