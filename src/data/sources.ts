import type { Source } from '#/lib/types'

export const systems: Source[] = [
  { kind: 'system', id: 'material', name: 'Material 3', org: 'Google', url: 'https://m3.material.io', color: '#6750A4', blurb: 'Expressive, adaptive system for Android, web and Flutter.' },
  { kind: 'system', id: 'carbon', name: 'Carbon', org: 'IBM', url: 'https://carbondesignsystem.com', color: '#0F62FE', blurb: 'Dense, productive system for enterprise software.' },
  { kind: 'system', id: 'atlassian', name: 'Atlassian', org: 'Atlassian', url: 'https://atlassian.design', color: '#0C66E4', blurb: 'Collaboration tools: Jira, Confluence, Trello.' },
  { kind: 'system', id: 'primer', name: 'Primer', org: 'GitHub', url: 'https://primer.style', color: '#1F2328', blurb: 'Developer-focused, information dense UI.' },
  { kind: 'system', id: 'fluent', name: 'Fluent 2', org: 'Microsoft', url: 'https://fluent2.microsoft.design', color: '#0F6CBD', blurb: 'Cross-platform system behind Microsoft 365.' },
  { kind: 'system', id: 'spectrum', name: 'Spectrum', org: 'Adobe', url: 'https://spectrum.adobe.com', color: '#E34850', blurb: 'Creative tools with strong accessibility foundations.' },
  { kind: 'system', id: 'govuk', name: 'GOV.UK', org: 'UK Government', url: 'https://design-system.service.gov.uk', color: '#1D70B8', blurb: 'Plain, research-backed patterns for public services.' },
  { kind: 'system', id: 'apple', name: 'Apple HIG', org: 'Apple', url: 'https://developer.apple.com/design/human-interface-guidelines', color: '#1D1D1F', blurb: 'Platform conventions for iOS, iPadOS and macOS.' },
  { kind: 'system', id: 'ant', name: 'Ant Design', org: 'Ant Group', url: 'https://ant.design', color: '#1677FF', blurb: 'Comprehensive system for data-heavy admin apps.' },
  { kind: 'system', id: 'shadcn', name: 'shadcn/ui', org: 'shadcn', url: 'https://ui.shadcn.com', color: '#18181B', blurb: 'Copy-paste components popular in modern React apps.' },
  { kind: 'system', id: 'geist', name: 'Geist', org: 'Vercel', url: 'https://vercel.com/geist', color: '#000000', blurb: 'Minimal, high-contrast system for developer tools.' },
  { kind: 'system', id: 'fiori', name: 'SAP Fiori', org: 'SAP', url: 'https://experience.sap.com/fiori-design-web/', color: '#0A6ED1', blurb: 'Role-based system for ERP: object pages, worklists and approvals.' },
]

/** Products are described in our own words and drawn as wireframes, never screenshotted. */
export const products: Source[] = [
  { kind: 'product', id: 'linear', name: 'Linear', org: 'Linear', url: 'https://linear.app', color: '#5E6AD2', blurb: 'Keyboard-first issue tracking with a dense, calm UI.' },
  { kind: 'product', id: 'stripe', name: 'Stripe Dashboard', org: 'Stripe', url: 'https://stripe.com', color: '#635BFF', blurb: 'Payments admin known for clear data tables and filters.' },
  { kind: 'product', id: 'notion', name: 'Notion', org: 'Notion', url: 'https://notion.so', color: '#191919', blurb: 'Block-based docs and databases.' },
  { kind: 'product', id: 'clickup', name: 'ClickUp', org: 'ClickUp', url: 'https://clickup.com', color: '#7B68EE', blurb: 'All-in-one work management with deep hierarchies and many views of the same tasks.' },
  { kind: 'product', id: 'jira', name: 'Jira', org: 'Atlassian', url: 'https://www.atlassian.com/software/jira', color: '#2684FF', blurb: 'Issue and project tracking with configurable workflows, boards and fields.' },
  { kind: 'product', id: 'asana', name: 'Asana', org: 'Asana', url: 'https://asana.com', color: '#F06A6A', blurb: 'Team task and project tracking with lists, boards, timelines and goals.' },
  { kind: 'product', id: 'monday', name: 'monday.com', org: 'monday.com', url: 'https://monday.com', color: '#FF3D57', blurb: 'Colourful board-based work OS built around status columns.' },
  { kind: 'product', id: 'airtable', name: 'Airtable', org: 'Airtable', url: 'https://airtable.com', color: '#FCB400', blurb: 'Spreadsheet-like database with typed fields, views and interfaces.' },
  { kind: 'product', id: 'figma', name: 'Figma', org: 'Figma', url: 'https://www.figma.com', color: '#A259FF', blurb: 'Collaborative design canvas with live cursors, comments and panels.' },
  { kind: 'product', id: 'slack', name: 'Slack', org: 'Salesforce', url: 'https://slack.com', color: '#4A154B', blurb: 'Team messaging with channels, threads, mentions and a quick switcher.' },
  { kind: 'product', id: 'github', name: 'GitHub', org: 'GitHub', url: 'https://github.com', color: '#24292F', blurb: 'Code hosting with dense lists, reviews, labels and an activity-heavy UI.' },
  { kind: 'product', id: 'salesforce', name: 'Salesforce', org: 'Salesforce', url: 'https://www.salesforce.com', color: '#00A1E0', blurb: 'CRM platform with record pages, list views, approvals and a builder for everything.' },
  { kind: 'product', id: 'hubspot', name: 'HubSpot', org: 'HubSpot', url: 'https://www.hubspot.com', color: '#FF7A59', blurb: 'Marketing, sales and service CRM with friendly record and pipeline views.' },
  { kind: 'product', id: 'netsuite', name: 'NetSuite', org: 'Oracle', url: 'https://www.netsuite.com', color: '#125580', blurb: 'Cloud ERP with transaction forms, saved searches and approval routing.' },
  { kind: 'product', id: 'zendesk', name: 'Zendesk', org: 'Zendesk', url: 'https://www.zendesk.com', color: '#03363D', blurb: 'Helpdesk with ticket views, macros and a multi-panel agent workspace.' },
  { kind: 'product', id: 'intercom', name: 'Intercom', org: 'Intercom', url: 'https://www.intercom.com', color: '#1F8DED', blurb: 'Customer messaging inbox with an AI agent and side context panels.' },
  { kind: 'product', id: 'vercel', name: 'Vercel', org: 'Vercel', url: 'https://vercel.com', color: '#000000', blurb: 'Deployment dashboard with stark, fast, developer-first screens.' },
  { kind: 'product', id: 'raycast', name: 'Raycast', org: 'Raycast', url: 'https://www.raycast.com', color: '#FF6363', blurb: 'Keyboard launcher where everything is a searchable command list.' },
  { kind: 'product', id: 'mixpanel', name: 'Mixpanel', org: 'Mixpanel', url: 'https://mixpanel.com', color: '#7856FF', blurb: 'Product analytics with query builders, boards and report cards.' },
  { kind: 'product', id: 'airbnb', name: 'Airbnb', org: 'Airbnb', url: 'https://www.airbnb.com', color: '#FF385C', blurb: 'Consumer booking with a famous segmented search bar and date picker.' },
  { kind: 'product', id: 'vscode', name: 'VS Code', org: 'Microsoft', url: 'https://code.visualstudio.com', color: '#007ACC', blurb: 'Code editor with an activity bar, side panels and a command palette.' },
  { kind: 'product', id: 'discord', name: 'Discord', org: 'Discord', url: 'https://discord.com', color: '#5865F2', blurb: 'Community chat with a server rail, channel list and member presence.' },
  { kind: 'product', id: 'google-workspace', name: 'Google Workspace', org: 'Google', url: 'https://workspace.google.com', color: '#4285F4', blurb: 'Gmail, Docs and Drive: suggestions, comments, app launcher and account menu.' },
  { kind: 'product', id: 'zapier', name: 'Zapier', org: 'Zapier', url: 'https://zapier.com', color: '#FF4F00', blurb: 'Automation builder with a large app directory and step-by-step editors.' },
  { kind: 'product', id: 'dropbox', name: 'Dropbox', org: 'Dropbox', url: 'https://www.dropbox.com', color: '#0061FF', blurb: 'File storage with upload queues, sharing and file trees.' },
  // Renamed 2026-11-30: https://grok.com/news/cursor-is-now-grok-build and https://forum.cursor.com/t/cursor-is-now-grok-build/179623. Id stays 'cursor'.
  { kind: 'product', id: 'cursor', name: 'Grok Build (formerly Cursor)', org: 'SpaceXSI', url: 'https://grok.com/product/build', color: '#000000', blurb: 'AI code editor, formerly Cursor, with inline completions, diffs to accept or reject and a chat pane.' },
  { kind: 'product', id: 'shopify', name: 'Shopify admin', org: 'Shopify', url: 'https://help.shopify.com/en/manual/shopify-admin', color: '#5E8E3E', blurb: 'Merchant admin: sectioned sidebar, index tables with filters and saved views, resource pages and app store.' },
  { kind: 'product', id: 'chatgpt', name: 'ChatGPT', org: 'OpenAI', url: 'https://chatgpt.com', color: '#10A37F', blurb: 'Conversational AI with a central prompt box and chat history sidebar.' },
]

export const sources: Source[] = [...systems, ...products]
export const sourcesById: Record<string, Source> = Object.fromEntries(sources.map((s) => [s.id, s]))
/** @deprecated use sourcesById */
export const systemsById = sourcesById
