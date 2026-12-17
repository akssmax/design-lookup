/* Playground styles, hoisted once by React 19. Tokens only, so light and dark both work. */
export const PLAYGROUND_CSS = `
.pg{display:grid;gap:1rem;grid-template-columns:minmax(0,1fr);align-items:start}
@media (min-width:860px){.pg{grid-template-columns:minmax(0,3fr) minmax(16rem,2fr);gap:1.5rem}}
.pg-stage{border:1px solid var(--line);border-radius:var(--radius);background:var(--muted);padding:clamp(1rem,3vw,2rem);display:grid;place-items:center;min-height:18rem;transition:border-color .15s,box-shadow .15s;overflow:hidden}
.pg:not([data-ok]) .pg-stage{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}
.pg-stage-inner{width:100%;display:grid;place-items:center}
.pg-side{display:grid;gap:1.25rem;align-content:start}
.pg-verdict{margin:0;display:grid;gap:.25rem;padding:.75rem 1rem;border-radius:var(--radius-sm);background:var(--surface);border:1px solid var(--line);font-size:.9375rem;line-height:1.45;color:var(--ink-2);min-height:4.5rem}
.pg-verdict-mark{font-family:var(--font-mono);font-size:.75rem;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--ink)}
.pg:not([data-ok]) .pg-verdict{border-color:var(--accent);background:var(--accent-soft)}
.pg:not([data-ok]) .pg-verdict-mark{color:var(--accent)}
.pg-controls{display:grid;gap:1rem}
.pg-range{display:grid;gap:.25rem}
.pg-range-row{display:flex;align-items:baseline;justify-content:space-between;gap:.75rem;font-size:.875rem;color:var(--ink)}
.pg-range-value{font-family:var(--font-mono);font-size:.8125rem;color:var(--ink-2);font-variant-numeric:tabular-nums}
.pg-presets{display:flex;flex-wrap:wrap;gap:.5rem}

/* the mini UIs inside the stage: real type and spacing, drawn with tokens */
.pg-card{width:100%;max-width:26rem;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:1.25rem;color:var(--ink);text-align:left}
.pg-label{display:block;font-size:.8125rem;font-weight:600;color:var(--ink-2);margin-bottom:.25rem}
.pg-field{display:block;height:2.25rem;border:1px solid var(--line-strong);border-radius:var(--radius-sm);background:var(--surface);padding:0 .625rem;line-height:2.25rem;font-size:.875rem;color:var(--ink-3);white-space:nowrap;overflow:hidden}
.pg-legend{font-size:.75rem;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--ink-3)}
.pg-btn{display:inline-flex;align-items:center;justify-content:center;height:2.25rem;padding:0 .875rem;border-radius:var(--radius-sm);font-size:.875rem;font-weight:600;border:1px solid var(--line-strong);background:var(--surface);color:var(--ink);white-space:nowrap}
.pg-btn[data-primary]{background:var(--ink);border-color:var(--ink);color:var(--paper)}
.pg-btn[data-ghost]{border-color:transparent;background:transparent;color:var(--ink-2)}
.pg-row{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap}
.pg-muted{color:var(--ink-3)}
.pg-gap{position:relative;background:var(--accent-soft);opacity:.85;display:grid;place-items:center;flex:none}
.pg-gap[data-dir=x]{align-self:stretch}
.pg-gap>span{font-family:var(--font-mono);font-size:.625rem;line-height:1;color:var(--accent)}
.pg-gap[data-hot]{outline:1px dashed var(--accent)}
.pg-text{margin:0;color:var(--ink-2);line-height:1.6}
.pg-menu{width:100%;max-width:16rem;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:.375rem;display:grid;gap:1px;max-height:22rem;overflow:hidden}
.pg-menu-item{display:flex;align-items:center;gap:.5rem;padding:.375rem .5rem;border-radius:var(--radius-sm);font-size:.875rem;color:var(--ink)}
.pg-menu-item:first-child{background:var(--muted)}
.pg-menu-head{padding:.5rem .5rem .25rem;font-size:.6875rem;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--ink-3)}
.pg-dot{width:.875rem;height:.875rem;border-radius:3px;background:var(--line-strong);flex:none}
.pg-table{width:100%;max-width:30rem;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;font-size:.8125rem}
.pg-tr{display:grid;grid-template-columns:2fr 1fr 1fr;align-items:center;padding:0 .75rem;border-top:1px solid var(--line);color:var(--ink)}
.pg-tr:first-child{border-top:0;font-weight:600;color:var(--ink-3);font-size:.75rem}
.pg-target{display:grid;place-items:center;border-radius:var(--radius-sm);background:var(--surface);border:1px solid var(--line-strong);color:var(--ink);flex:none;position:relative}
.pg-target::after{content:"";position:absolute;inset:-1px;border:1px dashed var(--accent);border-radius:inherit;opacity:0}
.pg-target[data-small]::after{opacity:1}
.pg-finger{position:absolute;width:44px;height:44px;border-radius:50%;border:2px dashed var(--ink-3);pointer-events:none}
.pg-measure{font-family:var(--font-mono);font-size:.6875rem;color:var(--ink-3)}
.pg-toggle{align-items:center;cursor:pointer}
.pg-viewport-outer{width:100%;overflow:hidden}
.pg-viewport-label{font-size:.75rem;color:var(--ink-3);margin-bottom:.375rem;height:1rem}
.pg-viewport{transform-origin:top left;background:var(--surface);border:1px solid var(--line-strong);border-radius:var(--radius);overflow:hidden}
.pg-scroll{overflow-x:auto}
.pg-grid-table{display:grid;font-size:.8125rem;color:var(--ink)}
.pg-grid-table>span{padding:.5rem .625rem;border-top:1px solid var(--line);overflow:hidden;min-width:0;line-height:1.35}
.pg-grid-table>span[data-head]{border-top:0;font-weight:600;color:var(--ink-3);font-size:.75rem}
.pg-stack-card{display:grid;grid-template-columns:auto 1fr;gap:.125rem .75rem;padding:.75rem;border-top:1px solid var(--line);font-size:.8125rem;color:var(--ink)}
.pg-stack-card:first-child{border-top:0}
.pg-stack-card>dt{color:var(--ink-3)}
.pg-stack-card>dd{margin:0;text-align:right}
.pg-toast{display:grid;gap:.5rem;width:100%;max-width:20rem;padding:.75rem 1rem;border-radius:var(--radius);background:var(--ink);color:var(--paper);font-size:.875rem}
.pg-toast-bar{height:3px;border-radius:2px;background:var(--accent);transform-origin:left}
.pg-bars{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:4px;align-items:end;height:4.5rem;width:100%}
.pg-bars>span{background:var(--line-strong);border-radius:3px 3px 0 0}
.pg-bars>span[data-on]{background:var(--accent)}
.pg-nav9{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:4px;width:100%;font-size:.6875rem;text-align:center;color:var(--ink-2)}
.pg-nav9>span{padding:.375rem 0;border-radius:var(--radius-sm);background:var(--surface);border:1px solid var(--line);overflow:hidden;white-space:nowrap}
.pg-nav9>span[data-on]{border-color:var(--ink);color:var(--ink);font-weight:600}
.pg-error{font-size:.8125rem;color:var(--accent);font-weight:600}
.pg-field[data-invalid]{border-color:var(--accent);color:var(--ink)}
.pg-status{display:flex;align-items:center;justify-content:space-between;gap:.75rem;padding:.5rem 0;border-top:1px solid var(--line);font-size:.875rem;color:var(--ink)}
.pg-status:first-child{border-top:0}
.pg-status-dot{width:.75rem;height:.75rem;border-radius:50%;flex:none}
.pg-status-badge{display:inline-flex;align-items:center;gap:.375rem;font-size:.75rem;font-weight:600}
`
