import { createFileRoute } from '@tanstack/react-router'
import { Icon } from '#/components/ui/Icon'

export const Route = createFileRoute('/credits')({
  head: () => ({ meta: [{ title: 'Credits and licences · Design Lookup' }] }),
  component: Credits,
})

const CREDITS = [
  { name: 'shadcn/ui', what: 'Component code adapted in live examples, registry, fetched 2026-12-17', licence: 'MIT', url: 'https://github.com/shadcn-ui/ui' },
  { name: 'Carbon', what: 'Design tokens (IBM), @carbon/themes 11.88.0', licence: 'Apache-2.0', url: 'https://github.com/carbon-design-system/carbon' },
  { name: 'Fluent UI', what: 'Design tokens (Microsoft), @fluentui/tokens 1.0.0-alpha.25', licence: 'MIT', url: 'https://github.com/microsoft/fluentui' },
  { name: 'Primer Primitives', what: 'Design tokens (GitHub), @primer/primitives 11.10.1', licence: 'MIT', url: 'https://github.com/primer/primitives' },
  { name: 'Atlassian Design Tokens', what: 'Design tokens (Atlassian), @atlaskit/tokens 20.16.0', licence: 'Apache-2.0', url: 'https://www.npmjs.com/package/@atlaskit/tokens' },
  { name: 'GOV.UK Frontend', what: 'Colour palette (GOV.UK Design System), govuk-frontend 6.6.0', licence: 'MIT', url: 'https://github.com/alphagov/govuk-frontend' },
  { name: 'Material Web', what: 'Design tokens (Google), @material/web 2.5.0', licence: 'Apache-2.0', url: 'https://github.com/material-components/material-web' },
  { name: 'Ant Design', what: 'Design tokens (Ant Group), antd 6.7.4 theme tokens', licence: 'MIT', url: 'https://github.com/ant-design/ant-design' },
  { name: 'Salesforce Lightning Design System', what: 'Design tokens (Salesforce), @salesforce-ux/design-system 2.264.3', licence: 'BSD-3-Clause', url: 'https://github.com/salesforce-ux/design-system' },
  { name: 'VS Code default themes', what: 'Light and Dark Modern theme colours (Microsoft), microsoft/vscode, fetched 2026-12-17', licence: 'MIT', url: 'https://github.com/microsoft/vscode' },
  { name: 'ui-sdk', what: 'Accessible component behaviour, @ui-sdk/react 0.1.0-beta.25', licence: 'Apache-2.0', url: 'https://ui-sdk.dev' },
  { name: 'Hugeicons (free set)', what: 'Icons, @hugeicons/core-free-icons 4.5.0', licence: 'MIT', url: 'https://hugeicons.com' },
] as const

function Credits() {
  return (
    <main className="page pb-8">
      <header className="index-head">
        <h1 className="index-title">Credits and licences</h1>
        <p className="lede m-0">Open-source code and tokens we adapt, with thanks.</p>
      </header>
      <ul className="credits m-0 mt-8 list-none p-0">
        {CREDITS.map((c) => (
          <li key={c.name} className="credits-row">
            <a href={c.url} className="link credits-name" target="_blank" rel="noreferrer">
              {c.name} <Icon name="external" />
            </a>
            <span className="text-ink-2">{c.what}</span>
            <span className="pill">{c.licence}</span>
          </li>
        ))}
      </ul>
      <p className="measure m-0 mt-8 text-sm text-ink-2">
        Product examples are look-alikes of a layout's structure, drawn and written in our own words. They aren't affiliated with or endorsed by
        the companies named. Product and system names belong to their owners.
      </p>
      <p className="measure m-0 mt-3 text-sm text-ink-2">
        Apple-style examples follow the system colours described in Apple's Human Interface Guidelines; no Apple code or assets are used.
      </p>
    </main>
  )
}
