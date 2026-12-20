/* Detail-page styles, hoisted once by React 19. Rules sit outside any layer, so they win over ui-sdk's web.css. */
export const DETAIL_CSS = `
.dl-kicker{font-family:var(--font-mono);font-size:.75rem;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3)}
.dl-prose{font-size:1rem;line-height:1.65;color:var(--ink-2);max-width:66ch}
.dl-prose strong{color:var(--ink);font-weight:600}
.dl-page{padding-block:clamp(1.5rem,5vw,3.5rem) 5rem}
.dl-card{padding:clamp(1rem,2.5vw,1.25rem);min-width:0}
.dl-collect[data-pressed]{background:var(--accent-soft);border-color:var(--accent)}
.dl-section{padding-top:clamp(2.5rem,6vw,4.5rem);scroll-margin-top:5rem}
.dl-section-head{display:flex;align-items:baseline;gap:.75rem;padding-bottom:1rem;margin-bottom:1.5rem;border-bottom:1px solid var(--line)}
.dl-section-num{font-family:var(--font-mono);font-size:.8rem;color:var(--ink-3)}
.dl-h2{font-size:clamp(1.5rem,3.6vw,2rem);letter-spacing:-0.02em;line-height:1.15;font-weight:600;margin:0;color:var(--ink)}
.dl-h3{font-size:1.125rem;letter-spacing:-0.01em;line-height:1.3;font-weight:600;margin:0;color:var(--ink)}
.dl-h4{font-size:14px;font-weight:600;margin:0 0 8px;color:var(--ink)}
.dl-muted{color:var(--ink-3)}
.dl-grid-2{display:grid;gap:1.25rem;grid-template-columns:minmax(0,1fr)}
.dl-grid-3{display:grid;gap:1rem;grid-template-columns:minmax(0,1fr)}
@media (min-width:760px){.dl-grid-2{grid-template-columns:repeat(2,minmax(0,1fr))}.dl-grid-3{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (min-width:1040px){.dl-grid-3{grid-template-columns:repeat(3,minmax(0,1fr))}}
.dl-split{display:grid;gap:clamp(1.25rem,3vw,2.5rem);grid-template-columns:minmax(0,1fr)}
@media (min-width:960px){.dl-split{grid-template-columns:minmax(0,5fr) minmax(0,7fr);align-items:start}.dl-split>.dl-sticky{position:sticky;top:5.5rem;order:2}}
.dl-list{margin:0;padding:0;list-style:none;display:grid;gap:.5rem}
.dl-list>li{position:relative;padding-left:1.1rem;line-height:1.55;color:var(--ink-2)}
.dl-list>li::before{content:"";position:absolute;left:0;top:.68em;width:.4rem;height:1px;background:var(--ink-3)}
.dl-ol{margin:0;padding:0;list-style:none;counter-reset:dl;display:grid;gap:.4rem}
.dl-ol>li{counter-increment:dl;display:flex;gap:.6rem;line-height:1.5;color:var(--ink-2)}
.dl-ol>li::before{content:counter(dl);flex:none;font-family:var(--font-mono);font-size:.75rem;color:var(--ink-3);width:1.3rem;padding-top:.15em}
.dl-do,.dl-dont{display:grid;gap:.45rem;margin:0;padding:0;list-style:none}
.dl-do>li,.dl-dont>li{display:flex;gap:.55rem;line-height:1.5;color:var(--ink-2);font-size:.95rem}
.dl-do>li::before,.dl-dont>li::before{flex:none;font-family:var(--font-mono);font-size:.8rem;width:1rem;padding-top:.1em}
.dl-do>li::before{content:"✓";color:var(--ink)}
.dl-dont>li::before{content:"✕";color:var(--accent)}
.dl-missing{border-style:dashed;color:var(--ink-3);cursor:default}
.dl-missing:hover{border-color:var(--line);color:var(--ink-3)}
.dl-row{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}
.dl-actions{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}
.dl-parts{display:grid;gap:.4rem}
.dl-part{height:auto;justify-content:flex-start;white-space:normal;line-height:1.3;display:flex;gap:.75rem;align-items:flex-start;text-align:left;width:100%;min-height:44px;padding:.65rem .8rem;border-radius:var(--radius-sm);border:1px solid var(--line);background:var(--surface);color:var(--ink-2);font:inherit;cursor:pointer}
.dl-part:hover{border-color:var(--ink-3)}
.dl-part[data-pressed]{border-color:var(--accent);background:color-mix(in oklab,var(--accent) 7%,var(--surface))}
.dl-part-num{flex:none;display:inline-grid;place-items:center;width:1.5rem;height:1.5rem;border-radius:50%;font-family:var(--font-mono);font-size:.72rem;background:color-mix(in oklab,var(--ink) 7%,transparent);color:var(--ink-2)}
.dl-part[data-pressed] .dl-part-num{background:var(--accent);color:var(--accent-ink)}
.dl-part-name{display:block;font-weight:600;color:var(--ink);font-size:.95rem}
.dl-part-what{display:block;font-size:.9rem;line-height:1.5;margin-top:.15rem}
.dl-part-hint{display:block;font-family:var(--font-mono);font-size:.7rem;color:var(--ink-3);margin-top:.25rem}
.dl-fig{margin:0;display:grid;gap:.6rem}
.dl-fig figcaption{font-size:.85rem;color:var(--ink-3);line-height:1.5}
.dl-filters{display:flex;flex-wrap:wrap;gap:.75rem 1rem;align-items:end;margin-bottom:1.5rem}
.dl-field{display:grid;gap:.35rem;min-width:0}
.dl-field-label{font-family:var(--font-mono);font-size:.72rem;letter-spacing:.05em;text-transform:uppercase;color:var(--ink-3)}
.dl-select-trigger:focus-visible{outline:2px solid var(--focus);outline-offset:2px}
.dl-select-trigger{min-height:44px;height:auto;min-width:12rem;max-width:100%;padding:.5rem .9rem;border-radius:var(--radius-sm);border:1px solid var(--line-strong);background:var(--surface);color:var(--ink);font:inherit;font-size:.9rem;display:inline-flex;align-items:center;justify-content:space-between;gap:.5rem;cursor:pointer}
.dl-select-content{background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:4px;min-width:var(--anchor-width);max-height:min(320px,var(--available-height));overflow:auto;box-shadow:var(--shadow-pop)}
.dl-select-item{display:flex;align-items:center;gap:.5rem;min-height:40px;padding:.4rem .7rem;border-radius:8px;font-size:.9rem;cursor:pointer}
.dl-select-item[data-highlighted]{background:color-mix(in oklab,var(--ink) 8%,transparent)}
.dl-select-item[data-selected]{font-weight:600}
.dl-group{display:grid;gap:1rem}
.dl-group+.dl-group{margin-top:2.5rem}
.dl-group-head{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:.25rem 1rem}
.dl-variant{scroll-margin-top:5rem;display:grid;gap:1rem;align-content:start}
.dl-variant-head{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.35rem .75rem;align-items:baseline}
.dl-dd{display:grid;gap:1rem;grid-template-columns:minmax(0,1fr)}
@media (min-width:520px){.dl-dd{grid-template-columns:repeat(2,minmax(0,1fr))}}
.dl-code{font-family:var(--font-mono);font-size:.8rem;background:color-mix(in oklab,var(--ink) 4%,var(--surface));border:1px solid var(--line);border-radius:var(--radius-sm);padding:.75rem 1rem;overflow-x:auto;white-space:pre;color:var(--ink-2);margin:0;max-width:100%}
.dl-checks{display:grid;gap:.5rem;margin:0;padding:0;list-style:none}
.dl-checks>li{display:flex;gap:.65rem;align-items:flex-start;padding:.7rem .85rem;border:1px solid var(--line);border-radius:var(--radius-sm);background:var(--surface);line-height:1.5;color:var(--ink-2)}
.dl-checks>li::before{content:"";flex:none;width:.95rem;height:.95rem;margin-top:.2em;border:1.5px solid var(--ink-3);border-radius:4px}
.dl-pair-label{display:inline-flex;align-items:center;gap:.4rem;font-family:var(--font-mono);font-size:.75rem;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--ink-2)}
.dl-pair{display:grid;grid-template-columns:minmax(0,1fr);gap:1rem;align-items:stretch}
@media (min-width:640px){.dl-pair{grid-template-columns:repeat(2,minmax(0,1fr))}}
.dl-pair-fig{margin:0;display:grid;grid-template-rows:auto 1fr;gap:.5rem;min-width:0}
.dl-pair-frame{display:grid;place-items:center;padding:1rem;border:1px solid var(--line);border-radius:var(--radius);background:var(--muted);min-height:100%}
.dl-pair-frame [data-hl]{outline-offset:calc(var(--px) * 4)}
.dl-pair-frame>.wf-frame{width:100%;max-width:440px;height:auto;align-self:center;border:0;box-shadow:none}
.dl-steps{margin:0;padding:0;list-style:none;display:grid;gap:0;counter-reset:step}
.dl-steps>li{counter-increment:step;position:relative;padding:0 0 1rem 2.25rem;line-height:1.5;color:var(--ink-2)}
.dl-steps>li::before{content:counter(step);position:absolute;left:0;top:0;width:1.5rem;height:1.5rem;border-radius:50%;display:grid;place-items:center;font-family:var(--font-mono);font-size:.72rem;border:1px solid var(--line);background:var(--surface);color:var(--ink-2)}
.dl-steps>li:not(:last-child)::after{content:"";position:absolute;left:.75rem;top:1.6rem;bottom:.1rem;width:1px;background:var(--line)}
.dl-entities{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center;margin:0;padding:0;list-style:none}
.dl-screen{display:grid;gap:1.25rem;padding-top:2rem}
.dl-screen+.dl-screen{border-top:1px solid var(--line);margin-top:2rem}
.dl-toc{display:flex;flex-wrap:wrap;gap:.25rem 1rem;margin-top:1.5rem;font-size:.88rem}
.dl-toc a{color:var(--ink-3);text-decoration:none;min-height:44px;display:inline-flex;align-items:center}
.dl-toc a:hover{color:var(--ink)}
.dl-empty{border:1px dashed var(--line);border-radius:var(--radius);padding:1.5rem;color:var(--ink-3);text-align:center}
.dl-screen,.dl-variant,.dl-fig,.dl-group,.dl-parts{grid-template-columns:minmax(0,1fr)}
.dl-row .pill{white-space:normal;height:auto;min-height:22px;padding-block:2px;line-height:1.35}
.dl-row .chip{white-space:normal;height:auto;max-width:100%}
.dl-part[data-linked]{border-color:var(--accent)}
.dl-part[data-linked] .dl-part-num{background:var(--accent);color:var(--accent-ink)}
.dl-part:hover .dl-part-num,.dl-part:focus-visible .dl-part-num{background:var(--accent);color:var(--accent-ink)}
.dl-parts.dl-parts-compact{display:flex;flex-wrap:wrap;gap:6px}
.dl-parts-compact .dl-part{width:auto;min-height:30px;padding:3px 10px 3px 4px;border-radius:999px;align-items:center;gap:6px;position:relative}
.dl-parts-compact .dl-part::after{content:"";position:absolute;inset:-4px -1px}
.dl-parts-compact .dl-part-num{width:20px;height:20px;font-size:.6875rem}
.dl-parts-compact .dl-part-name{font-size:.8125rem;font-weight:400;color:var(--ink-2)}
.dl-parts-compact .dl-part[data-pressed] .dl-part-name{color:var(--ink)}
.dl-parts-compact .dl-part[data-undrawn]{border-style:dashed}
.dl-parts-compact .dl-part[data-undrawn] .dl-part-num{background:transparent;border:1px dashed var(--line-strong)}
.dl-pv{display:grid;gap:8px;grid-template-columns:minmax(0,1fr);min-width:0}
.dl-pv-bar{display:flex;justify-content:flex-start}
.dl-pv-bar [data-slot=segmented-control-item]{min-height:32px;padding-inline:12px;font-size:.8125rem}
.dl-pv-wrap{position:relative;min-width:0}
.dl-pv-stage{min-width:0}
.dl-pv-stage[data-dim]>*{opacity:.62;transition:opacity .15s}
.dl-pv-layer{position:absolute;inset:0;pointer-events:none;z-index:3}
.dl-pv-box{position:absolute;border:1px solid var(--accent);border-radius:4px;background:color-mix(in oklab,var(--accent) 6%,transparent)}
.dl-pv-box[data-active]{border-width:2px;box-shadow:0 0 0 3px color-mix(in oklab,var(--accent) 22%,transparent)}
.dl-pv-lines{position:absolute;left:0;top:0;overflow:visible}
.dl-pv-lines g{stroke:color-mix(in oklab,var(--accent) 70%,var(--ink-3));fill:color-mix(in oklab,var(--accent) 70%,var(--ink-3));stroke-width:1}
.dl-pv-lines g polyline{fill:none}
.dl-pv-lines g[data-active]{stroke:var(--accent);fill:var(--accent);stroke-width:2}
.dl-pv-callout{position:absolute;pointer-events:auto;display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 8px 0 3px;border:1px solid var(--line);border-radius:999px;background:var(--surface);color:var(--ink-2);font-size:.8125rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dl-pv-callout b,.dl-pv-list b{display:inline-grid;place-items:center;flex:none;min-width:18px;height:18px;border-radius:999px;background:color-mix(in oklab,var(--ink) 8%,transparent);font:600 .6875rem/1 var(--font-mono);color:var(--ink-2)}
.dl-pv-callout[data-active],.dl-pv-list li[data-active]{border-color:var(--accent);color:var(--ink)}
.dl-pv-callout[data-active] b,.dl-pv-list li[data-active] b{background:var(--accent);color:var(--accent-ink)}
.dl-pv-marker{position:absolute;pointer-events:auto;display:inline-grid;place-items:center;min-width:18px;height:18px;padding-inline:4px;border-radius:999px;background:var(--accent);color:var(--accent-ink);font:600 .6875rem/1 var(--font-mono);box-shadow:0 0 0 2px var(--surface);cursor:default}
.dl-pv-marker[data-active]{box-shadow:0 0 0 2px var(--surface),0 0 0 4px var(--accent)}
.dl-pv-list{display:flex;flex-wrap:wrap;gap:6px;margin:0;padding:0;list-style:none}
.dl-pv-list li{display:inline-flex;align-items:center;gap:6px;min-height:28px;padding:2px 10px 2px 4px;border:1px solid var(--line);border-radius:999px;font-size:.8125rem;color:var(--ink-2)}
.dl-pv-cap{margin:0;font-size:.8125rem;color:var(--ink-3)}
.dl-parts-quiet{margin:.5rem 0 0;font-size:.8125rem;color:var(--ink-3)}

.dl-hero{display:grid;gap:.75rem;padding-bottom:1rem}
.dl-oneline{margin:0;font-size:1rem;line-height:1.5;color:var(--ink-2);max-width:60ch;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dl-oneline-sm{margin:0;font-size:.9375rem;line-height:1.5;color:var(--ink-2);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dl-tags{gap:.375rem}
.pill[data-tone=muted]{color:var(--ink-3)}
.dl-small{font-size:.9375rem;margin:.5rem 0 0}
.dl-stack{display:grid;grid-template-columns:minmax(0,1fr);gap:1rem;align-content:start}
.dl-section-head .dl-copy-section{margin-left:auto;color:var(--ink-3)}
.dl-details{margin-top:.75rem}
.dl-details-trigger{display:inline-flex;align-items:center;gap:.375rem;min-height:44px;padding:0;border:0;background:none;color:var(--ink-2);font:inherit;font-size:.9375rem;cursor:pointer}
.dl-details-trigger:hover{color:var(--ink)}
.dl-details-trigger:focus-visible{outline:2px solid var(--focus);outline-offset:2px;border-radius:var(--radius-sm)}
.dl-details-trigger svg{transition:transform .15s}
.dl-details-trigger[data-open] svg{transform:rotate(180deg)}
.dl-more .dl-details-trigger{min-height:32px;font-size:.875rem;color:var(--ink-3)}
.dl-marks ul{list-style:none;margin:0;padding:0;display:grid;gap:.375rem}
.dl-marks li{display:flex;gap:.5rem;font-size:.9375rem;line-height:1.45;color:var(--ink-2)}
.dl-mark{flex:none;width:1.1em;text-align:center;font-weight:600}
.dl-marks[data-kind=do] .dl-mark{color:var(--accent)}
.dl-marks[data-kind=dont] .dl-mark,.dl-marks[data-kind=a11y] .dl-mark{color:var(--ink-3)}
.dl-best{white-space:normal}
.dl-variation{display:grid;grid-template-columns:minmax(0,1fr);gap:.75rem;align-content:start}
.dl-rule{display:grid;grid-template-columns:minmax(0,1fr);gap:.5rem;align-content:start;justify-items:start}
.dl-part-desc{margin:.5rem 0 0;font-size:.9375rem;line-height:1.45;color:var(--ink-2);min-height:1.45em}
.dl-part-desc[data-empty]{color:var(--ink-3)}
.dl-pv-callout[data-pinned]{background:var(--surface)}

.dl-pv-scale{position:relative;overflow:hidden;border:1px solid var(--line);border-radius:var(--radius)}
.dl-pv-native{position:absolute;left:0;top:0;transform-origin:0 0}
.dl-pv-native>[data-live-example]{height:100%;border:0;border-radius:0}
.dl-pv-native>.wf-frame{border:0;border-radius:0}
/* open popups sit in the top layer, outside the frame's scale: scale them to match, from the corner that touches the trigger */
.dl-pv-native [popover]:popover-open{scale:var(--pv-scale,1);transform-origin:left top;position-try-fallbacks:none!important}
.dl-pv-native [popover]:popover-open[data-side=bottom][data-align=start]{transform-origin:left top}
.dl-pv-native [popover]:popover-open[data-side=bottom][data-align=center]{transform-origin:center top}
.dl-pv-native [popover]:popover-open[data-side=bottom][data-align=end]{transform-origin:right top}
.dl-pv-native [popover]:popover-open[data-side=top][data-align=start]{transform-origin:left bottom}
.dl-pv-native [popover]:popover-open[data-side=top][data-align=center]{transform-origin:center bottom}
.dl-pv-native [popover]:popover-open[data-side=top][data-align=end]{transform-origin:right bottom}
.dl-pv-native [popover]:popover-open[data-side=right][data-align=start]{transform-origin:left top}
.dl-pv-native [popover]:popover-open[data-side=right][data-align=center]{transform-origin:left center}
.dl-pv-native [popover]:popover-open[data-side=right][data-align=end]{transform-origin:left bottom}
.dl-pv-native [popover]:popover-open[data-side=inline-end][data-align=start]{transform-origin:left top}
.dl-pv-native [popover]:popover-open[data-side=inline-end][data-align=center]{transform-origin:left center}
.dl-pv-native [popover]:popover-open[data-side=inline-end][data-align=end]{transform-origin:left bottom}
.dl-pv-native [popover]:popover-open[data-side=left][data-align=start]{transform-origin:right top}
.dl-pv-native [popover]:popover-open[data-side=left][data-align=center]{transform-origin:right center}
.dl-pv-native [popover]:popover-open[data-side=left][data-align=end]{transform-origin:right bottom}
.dl-pv-native [popover]:popover-open[data-side=inline-start][data-align=start]{transform-origin:right top}
.dl-pv-native [popover]:popover-open[data-side=inline-start][data-align=center]{transform-origin:right center}
.dl-pv-native [popover]:popover-open[data-side=inline-start][data-align=end]{transform-origin:right bottom}
[data-live-example]:has([data-skin]){background:transparent}
.dl-variants{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr));gap:1rem}
.dl-variants>[data-frame=desktop]{grid-column:1/-1}
.dl-icon-link{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:var(--radius-sm);color:var(--ink-2)}
.dl-icon-link:hover{color:var(--ink);background:var(--muted)}
.dl-icon-link:focus-visible{outline:2px solid var(--focus);outline-offset:2px}

.dl-top{display:grid;gap:8px;padding-bottom:16px}
.dl-top-main{display:grid;gap:8px;min-width:0}
.dl-title{margin:4px 0 0;font-size:clamp(32px,4vw,44px);line-height:1.1;font-weight:600;letter-spacing:-.02em;color:var(--ink)}
.dl-meta{margin:0;font-size:14px;color:var(--ink-3)}
.dl-names{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.dl-name{display:inline-flex;align-items:center;gap:8px;min-height:32px;padding:0 12px;border:1px solid var(--line);border-radius:999px;font-size:13px;color:var(--ink-2);text-decoration:none}
a.dl-name:hover{border-color:var(--line-strong);color:var(--ink)}
a.dl-name:focus-visible{outline:2px solid var(--focus);outline-offset:2px}
.dl-block{margin-top:48px}
.dl-block:first-of-type{margin-top:0}
.dl-ex{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
@media (min-width:768px){.dl-ex{grid-template-columns:240px minmax(0,1fr);gap:32px;align-items:start}}
@media (min-width:1024px){.dl-ex{grid-template-columns:260px minmax(0,1fr)}}
.dl-ex-list{display:flex;flex-wrap:nowrap;gap:8px;overflow-x:auto;scrollbar-width:none;margin-inline:-16px;padding:2px 16px}
@media (min-width:768px){.dl-ex-list{position:sticky;top:calc(var(--header-h) + 72px);flex-direction:column;gap:4px;overflow:visible;margin:0;padding:0}}
.dl-ex-item{flex:none;display:grid;justify-items:start;justify-content:stretch;align-content:center;height:auto;gap:2px;min-height:44px;padding:8px 12px;border:1px solid var(--line);border-radius:999px;background:var(--surface);color:var(--ink-2);text-align:left;font:inherit;cursor:pointer}
@media (min-width:768px){.dl-ex-item{width:100%;border:0;border-left:2px solid transparent;border-radius:0 var(--radius-sm) var(--radius-sm) 0;background:none;padding:8px 12px 8px 14px}}
.dl-ex-item:hover{color:var(--ink);background:var(--muted)}
.dl-ex-item[data-pressed]{color:var(--ink);border-color:var(--accent);background:var(--accent-soft)}
@media (min-width:768px){.dl-ex-item[data-pressed]{background:var(--muted);border-color:transparent;border-left-color:var(--accent)}}
.dl-ex-item:focus-visible{outline:2px solid var(--focus);outline-offset:2px}
.dl-ex-name{font-size:14px;font-weight:600;white-space:nowrap}
@media (min-width:768px){.dl-ex-name{white-space:normal}}
.dl-ex-best{font-size:13px;line-height:1.4;color:var(--ink-3)}
.dl-ex-main{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;min-width:0}
.dl-ex-tools{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
.dl-ex-tools:empty{display:none}
.dl-ex-sources{display:flex;flex-wrap:wrap;gap:8px;min-width:0}
@media (max-width:767px){.dl-ex-sources{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-left:-16px;padding:2px 0 2px 16px}}
.dl-ex-source{height:auto;display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:0 12px;border:1px solid var(--line);border-radius:999px;background:var(--surface);color:var(--ink-2);font:inherit;font-size:13px;cursor:pointer;max-width:100%}
.dl-ex-source:hover{border-color:var(--line-strong);color:var(--ink)}
.dl-ex-source[data-pressed]{border-color:var(--accent);color:var(--ink)}
.dl-ex-source:focus-visible{outline:2px solid var(--focus);outline-offset:2px}
.dl-ex-source>:not(.dl-ex-source-name){flex:none}
.dl-ex-source-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (max-width:639px){.dl-ex-source{min-height:44px}}
.dl-ex-info{display:grid;gap:8px}
.dl-ex-title{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:4px 0 0;font-size:16px;color:var(--ink)}
.dl-ex-docs{display:inline-flex;align-items:center;gap:4px;font-size:14px;min-height:44px}
.dl-ex-summary{margin:0;font-size:14px;line-height:1.5;color:var(--ink-2);max-width:68ch}
.dl-sdk{font-family:var(--font-mono);font-size:13px;padding:4px 8px;border-radius:var(--radius-sm);background:var(--muted);color:var(--ink-2)}
.dl-build{display:grid;gap:12px}
.dl-pv-quiet{position:absolute;top:0;bottom:0;background:color-mix(in oklab,var(--paper) 18%,transparent);pointer-events:none}
.dl-pv-states{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.dl-pv-states figure{margin:0;display:grid;gap:8px}
.dl-pv-states figcaption{font-size:13px;color:var(--ink-3)}
.dl-names-more{min-height:32px;padding:0 8px;border:0;background:none;color:var(--ink-3);font:inherit;font-size:13px;cursor:pointer;border-radius:var(--radius-sm)}
.dl-names-more:hover{color:var(--ink)}
.dl-names-more:focus-visible{outline:2px solid var(--focus);outline-offset:2px}
.dl-names-line{display:none}
@media (max-width:639px){.dl-names{display:none}.dl-names-line{display:block}}
.dl-ex-tools{justify-content:flex-start;flex-wrap:nowrap;align-items:flex-start}
.dl-ex-tools>.dl-ex-sources{flex:1 1 auto}
.dl-ex-tools>[role=radiogroup]{flex:none}
.dl-ex-fs{margin-left:auto;color:var(--ink-2)}
.dl-pv-stage:focus-visible{outline:2px solid var(--focus);outline-offset:4px;border-radius:var(--radius)}
.dl-pv-scale[data-fill]{height:100%;border-radius:var(--radius)}
.dl-pv-scale[data-fill]>[data-live-example]{height:100%}
@media (max-width:767px){.dl-ex-tools{flex-wrap:wrap}.dl-ex-tools>.dl-ex-sources{flex:1 1 calc(100% - 60px)}}
.dl-pv-scale-slot{width:100%;min-width:0}
.dl-pv-scale[data-crop]{max-width:100%;margin-inline:auto}
.dl-ex-cmp{gap:6px;flex:none}
.dl-ex-cmp[aria-pressed=true]{color:var(--accent)}
.dl-cmp-wrap{display:grid;gap:16px;min-width:0}
.dl-cmp{display:grid;grid-template-columns:repeat(var(--cmp-n),minmax(0,1fr));gap:16px;align-items:start;min-width:0}
.dl-cmp-col{margin:0;display:grid;gap:8px;min-width:0}
.dl-cmp-head{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--ink-2);min-width:0}
.dl-cmp-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dl-cmp-diff{margin:0;padding:0;list-style:none;display:grid;gap:4px;font-size:14px;color:var(--ink-2)}
@media (max-width:767px){.dl-cmp{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-right:-16px;padding-right:16px}.dl-cmp-col{flex:0 0 85%;scroll-snap-align:start}}
.dl-ex-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;min-width:0}
.dl-ex-tools>.dl-ex-sources{flex:1 1 auto;min-width:0;max-width:100%;flex-wrap:wrap;row-gap:6px}
.dl-ex-tools-end{display:flex;align-items:center;gap:8px;flex:none;margin-left:auto}
.dl-ex-tools .dl-ex-fs{margin-left:0}
.dl-ex-tools .dl-ex-source{flex:none;min-height:36px}
.dl-ex-tools .dl-ex-source-name{max-width:180px}
@media (max-width:767px){.dl-ex-tools{flex-wrap:wrap}.dl-ex-tools>.dl-ex-sources{flex:1 1 100%;margin-left:-16px;padding-left:16px}.dl-ex-tools-end{margin-left:0;flex-wrap:wrap}}
.dl-fs[data-slot=dialog-content]{position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;border-radius:0;background:var(--surface);transform:none;translate:none;box-shadow:none;overflow:hidden}
.dl-fs-stage{position:absolute;inset:0 0 64px 0;border-bottom:1px solid var(--line)}
.dl-fs-stage .dl-pv,.dl-fs-stage .dl-pv-wrap,.dl-fs-stage .dl-pv-stage,.dl-fs-stage .dl-pv-scale{height:100%;border:0;border-radius:0;margin:0}
.dl-fs-stage .dl-pv{display:block}
.dl-fs-stage [data-live-example]{height:100%;border-radius:0}
.dl-fs-stage .wf-frame{height:100%}
.dl-fs-pill{position:absolute;left:50%;bottom:5px;translate:-50% 0;display:flex;align-items:center;gap:4px;padding:4px 6px;border:1px solid var(--line);border-radius:999px;background:var(--surface);box-shadow:var(--shadow-pop);transition:opacity .2s ease-out;max-width:calc(100vw - 24px);overflow-x:auto;scrollbar-width:none;z-index:1}
.dl-fs-pill[data-idle]:not(:focus-within):not(:hover){opacity:.4}
@media (prefers-reduced-motion:reduce){.dl-fs-pill{transition:none}}
.dl-fs-source{display:flex;align-items:center;gap:2px;padding-right:4px;border-right:1px solid var(--line);margin-right:4px}
.dl-fs-source-name{font-size:13px;color:var(--ink-2);white-space:nowrap;padding:0 4px}
.dl-fs-exit{gap:6px}
.dl-pv-loading{width:100%;height:100%;min-height:160px;background:var(--muted)}
.dl-top:has(.dl-top-actions){grid-template-columns:minmax(0,1fr) auto;align-items:end;column-gap:24px}
.dl-top-actions{display:flex;gap:8px;align-items:center}
@media (max-width:639px){.dl-top:has(.dl-top-actions){grid-template-columns:minmax(0,1fr)}}
.dl-pair-caption{margin:12px 0 0}
.dl-used{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:16px;margin-bottom:12px}
.dl-used-card{display:grid;gap:8px;padding:12px;text-decoration:none;color:inherit;min-width:0}
.dl-used-name{font-size:14px;font-weight:600;color:var(--ink)}
.dl-states{margin:0 0 8px;color:var(--ink-2)}
.dl-ex-main{container:dl-ex/inline-size}
@container dl-ex (max-width:900px){.dl-ex-tools{flex-wrap:wrap}.dl-ex-tools>.dl-ex-sources{flex:1 1 100%}.dl-ex-tools-end{flex:1 1 100%;min-width:0;flex-wrap:wrap;margin-left:0}.dl-ex-tools-end .dl-ex-fs{margin-left:auto}}
.dl-ex-kind{font-size:13px;color:var(--ink-3)}
.dl-nav{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px;margin:0 0 8px}
.dl-nav-back{margin-left:-8px;gap:4px;color:var(--ink-2)}
.dl-nav-pos{display:flex;align-items:center;gap:4px}
.dl-nav-pos .dl-meta{margin-right:4px;font-variant-numeric:tabular-nums}
.dl-head{display:grid;gap:8px;padding-bottom:16px}
.dl-head .dl-title{font-size:32px;margin:0}
@media (max-width:639px){.dl-head .dl-title{font-size:24px}}
.dl-head .dl-oneline{max-width:88ch}
.dl-page:has(>.dl-nav){padding-top:16px}
.dl-aka{color:var(--ink-3)}
.dl-head-actions{grid-template-columns:minmax(0,1fr) auto;align-items:end;column-gap:24px}
.dl-head-main{display:grid;gap:8px;min-width:0}
@media (max-width:639px){.dl-head-actions{grid-template-columns:minmax(0,1fr)}}
.dl-xp{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
.dl-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 12px;padding-top:12px;border-top:1px solid var(--line)}
.dl-toolbar-end{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-left:auto}
.dl-toolbar-label{font-size:14px;font-weight:600;color:var(--ink)}
.dl-var-trigger{min-width:14rem;min-height:36px}
.dl-var-item{flex-direction:column;align-items:flex-start;gap:2px}
.dl-var-item .dl-meta{font-size:12px}
.dl-xp .dl-ex-main{gap:12px}
@media (max-width:639px){.dl-toolbar-end{margin-left:0;width:100%;justify-content:space-between}.dl-var-trigger{width:100%}}
/* long variation or state names: the segmented row scrolls on its own instead of widening the page */
.dl-toolbar>[data-slot=segmented-control],.dl-ex-tools-end>[data-slot=segmented-control]{max-width:100%;min-width:0;overflow-x:auto;scrollbar-width:none}
.dl-toolbar>[data-slot=segmented-control]>*,.dl-ex-tools-end>[data-slot=segmented-control]>*{flex:none}
/* phone: the source chips bleed to both edges, not only the left */
@media (max-width:767px){.dl-ex-tools>.dl-ex-sources{flex:1 1 calc(100% + 32px);max-width:calc(100% + 32px);margin-inline:-16px;padding-inline:16px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}}
`
