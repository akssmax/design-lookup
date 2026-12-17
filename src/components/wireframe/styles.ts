/*
 * One stylesheet for every wireframe, hoisted and deduped by React 19 (<style href precedence>).
 * Geometry is in virtual pixels: --px is 1/760 (desktop), 1/360 (mobile) or 1/480 (component) of the
 * frame's width via container query units, so a wireframe scales with no JS and no layout shift.
 */
export const WIREFRAME_CSS = `
.wf-frame{position:relative;width:100%;container-type:inline-size;background:var(--wf-bg);border:1px solid var(--wf-line);border-radius:10px;overflow:hidden;color:var(--ink-2);font-family:var(--font-sans);line-height:1.2;isolation:isolate}
.wf-frame[data-frame=desktop]{aspect-ratio:16/10}
.wf-frame[data-frame=mobile]{aspect-ratio:9/19;margin-inline:auto;border-radius:clamp(12px,9cqw,28px)}
.wf-frame[data-size=sm][data-frame=mobile]{max-width:132px}
.wf-frame[data-size=md][data-frame=mobile]{max-width:210px}
.wf-frame[data-size=lg][data-frame=mobile]{max-width:300px}
.wf-canvas{--px:min(calc(100cqw / 760),1.1px);display:flex;flex-direction:column;font-size:calc(var(--px) * 12)}
.wf-frame[data-frame=mobile] .wf-canvas{--px:min(calc(100cqw / 360),1.1px)}
.wf-frame[data-frame=component] .wf-canvas{--px:min(calc(100cqw / var(--wf-vw, 480)),1.1px);padding:calc(var(--px) * 16)}
.wf-frame:not([data-frame=component]) .wf-canvas{position:absolute;inset:0}
.wf-chrome{flex:none;display:flex;align-items:center;gap:calc(var(--px) * 6);height:calc(var(--px) * 22);padding-inline:calc(var(--px) * 10);border-bottom:1px solid var(--wf-line);background:var(--wf-1)}
.wf-chrome i{width:calc(var(--px) * 7);height:calc(var(--px) * 7);border-radius:50%;background:var(--wf-2)}
.wf-chrome b{margin-inline:auto;width:30%;height:calc(var(--px) * 9);border-radius:99px;background:var(--wf-bg)}
.wf-frame[data-frame=mobile] .wf-chrome{height:calc(var(--px) * 26);background:transparent;border:0;justify-content:center}
.wf-frame[data-frame=mobile] .wf-chrome b{margin:0;width:28%;height:calc(var(--px) * 12);background:var(--wf-2)}
.wf-root{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.wf-root>*{flex:1 1 auto}
.wf-frame[data-frame=component] .wf-root>*{flex:0 1 auto}
.wf-box{display:flex;min-width:0;min-height:0;overflow:hidden}
.wf-box[data-dir=stack]{flex-direction:column}
.wf-box[data-dir=row]{flex-direction:row}
.wf-box[data-wrap]{flex-wrap:wrap}
.wf-box[data-frame=card]{background:var(--wf-bg);border:1px solid var(--wf-line);border-radius:calc(var(--px) * 8)}
.wf-box[data-frame=panel]{background:var(--wf-1);border-radius:calc(var(--px) * 6)}
.wf-box[data-frame=bar]{background:var(--wf-1);border-bottom:1px solid var(--wf-line);flex-shrink:0}
.wf-box[data-tone=muted]{background:var(--wf-1)}
.wf-box[data-tone=inverse]{background:var(--wf-3)}
.wf-box[data-tone=accent]{background:color-mix(in oklab,var(--accent) 10%,var(--wf-bg))}
.wf-grow{flex:1 1 0 !important;min-width:0;min-height:0}
.wf-grow[data-soft]{flex:1 1 auto !important}
/* in a column, plain boxes keep their content height; only the growing body shrinks and clips */
.wf-box[data-dir=stack]>:is(.wf-box,.wf-grid):not(.wf-grow){flex-shrink:0}
.wf-grid{display:grid;min-width:0;min-height:0;overflow:hidden}
.wf-overlay{position:absolute;inset:0;z-index:2;display:flex;background:color-mix(in oklab,var(--ink) 24%,transparent);padding:calc(var(--px) * 20)}
.wf-frame[data-frame=component][style]{margin-inline:auto}
.wf-frame[data-frame=component] .wf-overlay{position:relative;min-height:calc(var(--px) * 260);margin:calc(var(--px) * -16);border-radius:0}
.wf-frame[data-frame=component] .wf-overlay:not(:first-child){position:absolute;inset:0;min-height:0;margin:0}
.wf-frame[data-frame=component]:has(.wf-overlay:not(:first-child)) .wf-canvas{min-height:calc(var(--px) * 260)}
.wf-overlay[data-place=center]{align-items:center;justify-content:center}
.wf-overlay[data-place=right]{justify-content:flex-end;padding:0}
.wf-overlay[data-place=left]{justify-content:flex-start;padding:0}
.wf-overlay[data-place=bottom]{align-items:flex-end;padding:0}
.wf-overlay[data-place=top]{align-items:flex-start;padding:0}
.wf-sheet{display:flex;flex-direction:column;background:var(--wf-bg);border:1px solid var(--wf-line);overflow:hidden;min-width:0}
.wf-sheet>*{flex:1 1 auto}
.wf-overlay[data-place=center]>.wf-sheet{width:min(64%,calc(var(--px) * 440));max-height:92%;border-radius:calc(var(--px) * 10)}
.wf-overlay[data-place=right]>.wf-sheet,.wf-overlay[data-place=left]>.wf-sheet{height:100%;width:40%;border-block:0}
.wf-overlay[data-place=bottom]>.wf-sheet,.wf-overlay[data-place=top]>.wf-sheet{width:100%;max-height:70%;border-inline:0}
.wf-overlay[data-sized]{padding:calc(var(--px) * 40) calc(var(--px) * 16)}
.wf-overlay[data-sized]>.wf-sheet{border-radius:calc(var(--px) * 8) !important;border:1px solid var(--wf-line) !important}
.wf-overlay[data-place=bottom]>.wf-sheet{border-radius:calc(var(--px) * 14) calc(var(--px) * 14) 0 0}
.wf-frame[data-frame=mobile] .wf-overlay[data-place=center]>.wf-sheet{width:86%}
.wf-frame[data-frame=mobile] .wf-overlay[data-place=right]>.wf-sheet,.wf-frame[data-frame=mobile] .wf-overlay[data-place=left]>.wf-sheet{width:82%}
.wf-overlay[data-place=top-left]{align-items:flex-start;justify-content:flex-start}
.wf-overlay[data-place=top-right]{align-items:flex-start;justify-content:flex-end}
.wf-overlay[data-place=bottom-left]{align-items:flex-end;justify-content:flex-start}
.wf-overlay[data-place=bottom-right]{align-items:flex-end;justify-content:flex-end}
.wf-overlay[data-place=bottom-center]{align-items:flex-end;justify-content:center}
.wf-overlay[data-scrim=off]{background:none;pointer-events:none}
.wf-overlay[data-scrim=off]>.wf-sheet{pointer-events:auto}
.wf-overlay[data-size=floating]{padding:calc(var(--px) * 14)}
.wf-overlay[data-size=floating][data-place=left],.wf-overlay[data-size=floating][data-place=right]{align-items:flex-start}
.wf-overlay[data-size=floating][data-place=top],.wf-overlay[data-size=floating][data-place=bottom]{justify-content:center}
.wf-frame .wf-overlay[data-size=floating][data-place]>.wf-sheet{width:auto;height:auto;max-width:min(60%,calc(var(--px) * 360));max-height:80%;border:1px solid var(--wf-line);border-radius:calc(var(--px) * 10);box-shadow:var(--shadow-pop)}
.wf-frame[data-frame=mobile] .wf-overlay[data-size=floating][data-place]>.wf-sheet{max-width:86%}
.wf-bars{display:flex;flex-direction:column;flex-shrink:0;min-width:0}
.wf-bar{display:block;border-radius:99px;background:var(--wf-2);flex-shrink:0}
.wf-bar[data-tone=muted]{background:var(--wf-1)}
.wf-bar[data-tone=inverse]{background:var(--wf-3)}
.wf-bar[data-tone=accent]{background:var(--accent)}
.wf-label{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink-2);font-size:max(8px,calc(var(--px) * 12));line-height:1.25;min-width:0}
.wf-label[data-size=lg]{font-size:max(9px,calc(var(--px) * 16));font-weight:600;color:var(--ink)}
.wf-label[data-size=xl]{font-size:max(10px,calc(var(--px) * 22));font-weight:650;color:var(--ink);letter-spacing:-0.01em}
.wf-label[data-size=xs]{font-size:max(7px,calc(var(--px) * 10));color:var(--ink-3)}
.wf-label[data-tone=muted]{color:var(--ink-3)}
.wf-match{background:var(--accent-soft);color:var(--ink);font-weight:600;border-radius:2px;padding-inline:1px}
.wf-label[data-tone=accent]{color:var(--accent)}
.wf-btn{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;gap:calc(var(--px) * 6);height:calc(var(--px) * 28);padding-inline:calc(var(--px) * 12);border-radius:calc(var(--px) * 6);border:1px solid var(--wf-line);background:var(--wf-bg);min-width:0;max-width:100%}
.wf-btn .wf-bar{height:calc(var(--px) * 7);background:var(--wf-3)}
.wf-btn[data-variant=primary]{background:var(--accent);border-color:var(--accent)}
.wf-btn[data-variant=primary] .wf-bar{background:color-mix(in oklab,var(--accent-ink) 80%,transparent)}
.wf-btn[data-variant=primary] .wf-label{color:var(--accent-ink);font-weight:600}
.wf-btn[data-variant=ghost]{border-color:transparent;background:transparent}
.wf-btn[data-variant=link]{border-color:transparent;background:transparent;padding-inline:calc(var(--px) * 2)}
.wf-btn[data-variant=link] .wf-bar{background:var(--wf-2);box-shadow:0 calc(var(--px) * 3) 0 calc(var(--px) * -1.5) var(--wf-3)}
.wf-btn[data-variant=link] .wf-label{text-decoration:underline;text-underline-offset:2px}
.wf-btn[data-variant=icon]{width:calc(var(--px) * 28);padding:0}
.wf-glyph{flex:none;width:calc(var(--px) * 11);height:calc(var(--px) * 11);border-radius:50%;border:max(1px,calc(var(--px) * 1.5)) solid var(--wf-3)}
.wf-field{display:flex;flex-direction:column;gap:calc(var(--px) * 4);min-width:0}
.wf-input{display:flex;align-items:center;gap:calc(var(--px) * 8);height:calc(var(--px) * 30);padding-inline:calc(var(--px) * 10);border:1px solid var(--wf-line);border-radius:calc(var(--px) * 6);background:var(--wf-bg);min-width:0}
.wf-input[data-multiline]{height:calc(var(--px) * 72);align-items:flex-start;padding-top:calc(var(--px) * 9)}
.wf-input .wf-bar{height:calc(var(--px) * 7);background:var(--wf-2);opacity:.7}
.wf-input .wf-label{color:var(--ink-3)}
.wf-svg{flex:none;width:calc(var(--px) * 13);height:calc(var(--px) * 13);color:var(--wf-3)}
.wf-img{position:relative;background:var(--wf-1);border-radius:calc(var(--px) * 6);overflow:hidden;min-width:0;flex-shrink:0}
.wf-img svg{position:absolute;inset:0;width:100%;height:100%;color:var(--wf-2)}
.wf-avatar{flex:none;border-radius:50%;background:var(--wf-2)}
.wf-icon{flex:none;border-radius:50%;border:max(1px,calc(var(--px) * 1.5)) solid var(--wf-3)}
.wf-chip{display:inline-flex;align-items:center;gap:calc(var(--px) * 5);flex-shrink:0;height:calc(var(--px) * 24);padding-inline:calc(var(--px) * 10);border:1px solid var(--wf-line);border-radius:99px;background:var(--wf-bg);min-width:0;max-width:100%}
.wf-chip .wf-bar{height:calc(var(--px) * 6);background:var(--wf-2)}
.wf-chip[data-active]{border-color:var(--accent);background:color-mix(in oklab,var(--accent) 12%,var(--wf-bg))}
.wf-chip[data-active] .wf-bar{background:var(--accent)}
.wf-chip[data-active] .wf-label{color:color-mix(in oklab,var(--accent) 70%,var(--ink))}
.wf-x{flex:none;width:calc(var(--px) * 8);height:calc(var(--px) * 8);color:var(--wf-3)}
.wf-chip[data-active] .wf-x{color:var(--accent)}
.wf-badge{display:inline-flex;align-items:center;flex-shrink:0;height:calc(var(--px) * 16);padding-inline:calc(var(--px) * 7);border-radius:99px;background:var(--wf-1);border:1px solid var(--wf-line);min-width:calc(var(--px) * 16)}
.wf-badge .wf-bar{height:calc(var(--px) * 5);background:var(--wf-3)}
.wf-badge .wf-label{font-size:max(7px,calc(var(--px) * 10))}
.wf-badge[data-tone=accent]{background:color-mix(in oklab,var(--accent) 14%,var(--wf-bg));border-color:color-mix(in oklab,var(--accent) 40%,var(--wf-bg))}
.wf-badge[data-tone=inverse]{background:var(--wf-3);border-color:var(--wf-3)}
.wf-badge[data-tone=inverse] .wf-bar{background:var(--wf-bg)}
.wf-toggle{display:flex;align-items:center;gap:calc(var(--px) * 7);min-width:0;flex-shrink:0}
.wf-toggle .wf-bar{height:calc(var(--px) * 7)}
.wf-box-ctl{flex:none;width:calc(var(--px) * 13);height:calc(var(--px) * 13);border:1px solid var(--wf-3);border-radius:calc(var(--px) * 3);background:var(--wf-bg);display:grid;place-items:center}
.wf-box-ctl[data-kind=radio]{border-radius:50%}
.wf-box-ctl[data-on]{background:var(--wf-3)}
.wf-box-ctl[data-on]::after{content:"";width:40%;height:40%;border-radius:inherit;background:var(--wf-bg)}
.wf-box-ctl[data-kind=checkbox][data-on]::after{border-radius:1px}
.wf-switch{flex:none;width:calc(var(--px) * 24);height:calc(var(--px) * 14);border-radius:99px;background:var(--wf-2);padding:calc(var(--px) * 2);display:flex}
.wf-switch::after{content:"";width:calc(var(--px) * 10);height:calc(var(--px) * 10);border-radius:50%;background:var(--wf-bg)}
.wf-switch[data-on]{background:var(--wf-3);justify-content:flex-end}
.wf-tabs{display:flex;align-items:flex-end;gap:calc(var(--px) * 16);border-bottom:1px solid var(--wf-line);flex-shrink:0;min-width:0;overflow:hidden}
.wf-tab{display:flex;align-items:center;height:calc(var(--px) * 28);border-bottom:calc(var(--px) * 2) solid transparent;margin-bottom:-1px;flex-shrink:0;min-width:0}
.wf-tab .wf-bar{height:calc(var(--px) * 7)}
.wf-tab[data-active]{border-bottom-color:var(--accent)}
.wf-tab[data-active] .wf-bar{background:var(--accent)}
.wf-tab[data-active] .wf-label{color:var(--ink);font-weight:600}
.wf-tabs[data-style=pill]{border:0;gap:calc(var(--px) * 4);padding:calc(var(--px) * 3);background:var(--wf-1);border-radius:calc(var(--px) * 8);align-self:flex-start;max-width:100%}
.wf-tabs[data-style=pill] .wf-tab{height:calc(var(--px) * 24);padding-inline:calc(var(--px) * 10);border:0;margin:0;border-radius:calc(var(--px) * 6)}
.wf-tabs[data-style=pill] .wf-tab[data-active]{background:color-mix(in oklab,var(--accent) 14%,var(--wf-bg));box-shadow:inset 0 0 0 1px var(--accent)}
.wf-divider{flex:none;align-self:stretch;background:var(--wf-line);height:1px}
.wf-divider[data-vertical]{height:auto;width:1px}
.wf-progress{flex:none;height:calc(var(--px) * 6);border-radius:99px;background:var(--wf-1);overflow:hidden;min-width:calc(var(--px) * 40)}
.wf-progress>span{display:block;height:100%;background:var(--wf-3);border-radius:inherit}
.wf-table{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;border:1px solid var(--wf-line);border-radius:calc(var(--px) * 6)}
.wf-tr{display:grid;align-items:center;gap:calc(var(--px) * 12);height:calc(var(--px) * 28);flex:none;padding-inline:calc(var(--px) * 10);border-bottom:1px solid var(--wf-line)}
.wf-tr:last-child{border-bottom:0}
.wf-tr[data-head]{background:var(--wf-1);height:calc(var(--px) * 24)}
.wf-tr .wf-bar{height:calc(var(--px) * 6);background:var(--wf-2)}
.wf-tr[data-head] .wf-bar{background:var(--wf-3)}
.wf-tr[data-head] .wf-label{font-size:max(7px,calc(var(--px) * 10));font-weight:600;color:var(--ink-3);text-transform:uppercase;letter-spacing:.04em}
.wf-list{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}
.wf-li{display:flex;align-items:center;gap:calc(var(--px) * 10);padding-block:calc(var(--px) * 8);border-bottom:1px solid var(--wf-line);flex:none;min-width:0}
.wf-li:last-child{border-bottom:0}
.wf-li .wf-bars{flex:1 1 0;gap:calc(var(--px) * 5)}
.wf-li .wf-bar{height:calc(var(--px) * 7)}
.wf-li .wf-bar+.wf-bar{height:calc(var(--px) * 5);background:var(--wf-2);opacity:.6}
.wf-chev{flex:none;width:calc(var(--px) * 10);height:calc(var(--px) * 10);color:var(--wf-3)}
[data-hl]{outline:max(2px,calc(var(--px) * 2.5)) solid var(--accent) !important;outline-offset:-1px;box-shadow:0 0 0 calc(var(--px) * 4) color-mix(in oklab,var(--accent) 22%,transparent) !important;border-radius:calc(var(--px) * 4)}
.wf-frame[data-dim] :is(.wf-bar,.wf-btn,.wf-input,.wf-chip,.wf-table,.wf-list,.wf-img,.wf-avatar,.wf-icon,.wf-badge,.wf-tabs,.wf-toggle):not([data-hl] *,[data-hl]){opacity:.45}
@media (prefers-reduced-motion:no-preference){[data-hl]{transition:outline-color .15s}}
.wf-label[data-wrap]{white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow-wrap:break-word}
.wf-sheet.wf-frame[data-size=sm]
.wf-label[data-cell]{color:var(--ink-2);font-size:max(8px,calc(var(--px) * 11))}
.wf-tr .wf-label{min-width:0}
/* ── UI view (content=sample): real ui-sdk controls at 1 virtual px = 1 css px; the preview scales the frame ── */
.wf-frame[data-ui]{background:var(--surface);color:var(--ink);border:0;border-radius:0;height:100%;font-size:13px;line-height:1.4}
.wf-frame[data-ui][data-frame=desktop],.wf-frame[data-ui][data-frame=mobile]{aspect-ratio:auto;max-width:none}
.wf-frame[data-ui][data-frame=component]{height:auto;background:transparent}
.wf-frame[data-ui] .wf-canvas{--px:1px;font-size:13px}
.wf-frame[data-ui][data-frame=component] .wf-canvas{padding:16px}
.wf-frame[data-ui] .wf-box[data-frame=card]{position:relative;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius)}
.wf-frame[data-ui] .wf-box[data-frame=panel],.wf-frame[data-ui] .wf-box[data-tone=muted],.wf-frame[data-ui] .wf-box[data-tone=accent]{background:var(--muted)}
.wf-frame[data-ui] .wf-box[data-frame=panel]{border-radius:var(--radius-sm)}
.wf-frame[data-ui] .wf-box[data-frame=bar]{background:var(--surface);border-bottom:1px solid var(--line)}
.wf-frame[data-ui] .wf-box[data-tone=inverse]{background:var(--ink);color:var(--paper)}
.wf-frame[data-ui] .wf-box[data-tone=inverse] .wf-label{color:var(--paper)}
.wf-frame[data-ui] .wf-box[data-selected]{background:var(--surface);border:2px solid var(--ui-primary)}
.wf-frame[data-ui] .wf-box[data-nav]{height:30px;margin-inline:-8px;padding-inline:8px;border-radius:var(--radius-sm);color:var(--ink-2)}
.wf-frame[data-ui] .wf-box:has(>.wf-box[data-nav]){overflow:visible}
.wf-frame[data-ui] .wf-box[data-nav=active]{background:color-mix(in oklab,var(--ink) 8%,transparent)}
.wf-frame[data-ui] .wf-box[data-nav=active] .wf-label{color:var(--ink);font-weight:600}
.wf-frame[data-ui] .wf-box[data-nav=active] .wf-ui-icon{color:var(--ink)}
/* a dark bar is a selection toolbar: in the UI view it floats as a raised card */
.wf-frame[data-ui] .wf-box[data-tone=inverse][data-frame=bar]{position:relative;z-index:1;align-self:center;flex:none;flex-wrap:wrap;justify-content:center;width:auto;max-width:100%;margin-top:4px;padding:4px 6px;gap:2px;background:color-mix(in oklab,var(--ink) 4%,var(--surface));color:var(--ink);border:1px solid var(--line-strong);border-radius:calc(var(--radius) + 2px);box-shadow:var(--shadow-pop),0 0 0 1px color-mix(in oklab,var(--ink) 6%,transparent)}
.wf-frame[data-ui] .wf-box[data-tone=inverse][data-frame=bar] .wf-label{color:var(--ink);font-weight:600;padding-inline:6px}
.wf-frame[data-ui] .wf-box[data-tone=inverse][data-frame=bar] .wf-ui-btn{height:28px;padding-inline:8px;font-size:13px}
.wf-frame[data-ui] .wf-box[data-tone=inverse][data-frame=bar] .wf-ui-leaf{flex-shrink:0}
.wf-frame[data-ui] .wf-box[data-tone=inverse][data-frame=bar]>.wf-spacer{flex:0 0 8px !important;margin:0 !important}
.wf-frame[data-ui] .wf-box[data-dir=row]:has(>.wf-ui-leaf[data-t=progress]){flex-wrap:wrap;row-gap:6px}
.wf-frame[data-ui] .wf-box[data-dir=row]:has(>.wf-ui-leaf[data-t=progress])>*:not(.wf-ui-leaf){flex:1 1 100% !important;max-width:100%}
.wf-frame[data-ui] .wf-box[data-dir=row]:has(>.wf-ui-leaf[data-t=progress]) .wf-label{white-space:normal}
.wf-frame[data-ui] .wf-box[data-dir=row]>.wf-ui-leaf[data-t=progress]{flex:1 1 100%}
.wf-ui-leaf[data-t=table]{container-type:inline-size}
.wf-ui-chart{display:block;max-height:220px;overflow:visible}
.wf-ui-chart-grid{stroke:var(--line);stroke-width:1;vector-effect:non-scaling-stroke}
.wf-ui-chart-line{fill:none;stroke:var(--ink);stroke-width:2;vector-effect:non-scaling-stroke}
.wf-ui-chart-soft{stroke:var(--ink-3);stroke-dasharray:4 3}
.wf-ui-chart-area{fill:color-mix(in oklab,var(--ink) 7%,transparent)}
.wf-ui-chart-bar{fill:color-mix(in oklab,var(--ink) 22%,var(--surface))}
.wf-ui-chart-strong{fill:var(--ink-2)}
.wf-ui-doc{display:grid;place-items:center;max-height:360px;padding:12px;border-radius:var(--radius-sm);background:var(--muted);overflow:hidden}
.wf-ui-doc-page{--s-side:var(--line);--s-line:color-mix(in oklab,var(--ink) 14%,var(--surface));display:flex;flex-direction:column;gap:8px;width:min(100%,260px);height:100%;padding:16px;background:var(--surface);border:1px solid var(--line);box-shadow:var(--shadow-pop)}
.wf-ui-doc-page>.wf-ui-shot-head{height:12px}
.wf-ui-doc-page>.wf-ui-shot-line{height:6px}
.wf-ui-fill{display:block;min-height:24px;border-radius:var(--radius-sm);background:color-mix(in oklab,var(--ink) 18%,var(--surface))}
.wf-ui-tick{position:absolute;bottom:8px;right:8px;display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--ui-primary);color:var(--ui-primary-foreground)}
.wf-frame[data-ui] .wf-label{font-size:13px;line-height:1.4;color:var(--ink)}
.wf-frame[data-ui] .wf-label[data-size=xs]{font-size:12px;color:var(--ink-2)}
.wf-frame[data-ui] .wf-label[data-size=md]{font-size:14px}
.wf-frame[data-ui] .wf-label[data-size=lg]{font-size:16px;font-weight:600}
.wf-frame[data-ui] .wf-label[data-size=xl]{font-size:22px;font-weight:650}
.wf-frame[data-ui] .wf-label[data-tone=muted]{color:var(--ink-2)}
.wf-frame[data-ui] .wf-label[data-tone=accent]{color:var(--ink);font-weight:600}
.wf-frame[data-ui] .wf-label[data-lines]{-webkit-line-clamp:3;line-clamp:3}
.wf-frame[data-ui] .wf-sheet{background:var(--surface);border-color:var(--line)}
.wf-frame[data-ui] .wf-overlay[data-size=floating][data-place]>.wf-sheet{max-width:92%;border-color:var(--line);border-radius:var(--radius)}
.wf-frame[data-ui] .wf-overlay[data-size=floating][data-place]>.wf-sheet .wf-box{flex-wrap:nowrap}
.wf-ui-leaf{display:inline-flex;align-items:center;min-width:0;max-width:100%;flex-shrink:0}
.wf-ui-leaf[data-t=table],.wf-ui-leaf[data-t=list],.wf-ui-leaf[data-t=progress],.wf-ui-leaf[data-t=tabs],.wf-ui-leaf[data-t=image]{display:flex;width:100%;flex-shrink:1}
.wf-ui-leaf[data-t=image][style]{width:auto}
.wf-frame[data-ui] .wf-field{gap:6px}
.wf-frame[data-ui] .wf-field>.wf-ui-input{width:100%;min-width:0}
.wf-ui-flabel{font-size:12px;font-weight:500;color:var(--ink-2)}
.wf-ui-btn[data-kind=primary]{border-color:var(--ui-primary);background:var(--ui-primary);color:var(--ui-primary-foreground)}
.wf-ui-btn[data-kind=primary]:hover{background:color-mix(in oklab,var(--ui-primary) 85%,var(--ui-background))}
.wf-ui-leaf[data-t=button][style]>.wf-ui-btn{width:100%}
.wf-ui-btn[data-kind=ghost],.wf-ui-btn[data-kind=link]{border-color:transparent;background:transparent}
.wf-frame[data-ui] .wf-ui-btn[data-kind=link]{height:auto;min-height:0;padding-block:2px;padding-inline:2px;text-decoration:underline;text-underline-offset:2px}
.wf-ui-btn[data-kind=icon]{width:32px;padding:0;border-color:transparent;background:transparent}
.wf-ui-chip{display:inline-flex;align-items:center;gap:4px;height:24px;padding-inline:9px;border:1px solid var(--line);border-radius:999px;background:var(--surface);color:var(--ink-2);font-size:12px;font-weight:500;white-space:nowrap}
.wf-ui-chip[data-nav]{width:calc(100% + 16px);margin-inline:-8px;height:28px;padding-inline:8px;border:0;border-radius:var(--radius-sm);background:transparent;color:var(--ink);font-size:13px;font-weight:400}
.wf-ui-leaf[data-t=chip]:has(>[data-nav]){align-self:stretch}
.wf-ui-chip[data-active]{border-color:transparent;background:var(--muted);color:var(--ink);font-weight:600}
.wf-ui-badge{display:inline-flex;align-items:center;height:20px;padding-inline:7px;border-radius:999px;background:var(--muted);color:var(--ink-2);font-size:11px;font-weight:600;white-space:nowrap}
.wf-ui-badge:is([data-tone=accent],[data-tone=inverse]){background:var(--ui-primary);color:var(--ui-primary-foreground)}
.wf-ui-badge[data-tone=muted]{background:transparent;box-shadow:inset 0 0 0 1px var(--line)}
.wf-ui-ava{border-radius:50%;width:28px;height:28px;font-size:11px;font-weight:600;flex:none;background:color-mix(in oklab,var(--ink) 14%,var(--surface));color:var(--ink)}
.wf-ui-ava[data-shape=square]{border-radius:var(--radius-sm)}
/* design-lint-ignore --tl-cols is set inline by the renderer from the timeline's Time scale grid */
.wf-frame[data-ui] .wf-box[data-dir=stack]:has(>.wf-box[data-dir=row]>.wf-box[data-dir=row]:empty:first-child){background-image:linear-gradient(var(--accent),var(--accent)),repeating-linear-gradient(to right,var(--line) 0 1px,transparent 1px calc(100% / var(--tl-cols,4)));background-size:1.5px 100%,100% 100%;background-position:38% 0,0 0;background-repeat:no-repeat}
.wf-frame[data-ui] .wf-box[data-dir=row]:has(>.wf-box[data-dir=row]:empty:first-child){gap:0;align-items:center}
.wf-frame[data-ui] .wf-box[data-dir=row]:has(>.wf-box[data-dir=row]:empty:first-child)>.wf-box[data-frame=panel]{min-width:0;height:26px;padding:0 10px;border:0;border-radius:var(--radius-sm);background:color-mix(in oklab,var(--accent) 24%,var(--surface));box-shadow:inset 3px 0 var(--accent);overflow:hidden}
.wf-frame[data-ui] .wf-box[data-dir=row]:has(>.wf-box[data-dir=row]:empty:first-child)>.wf-box[data-frame=panel]:not([data-tone=accent]){background:var(--muted);box-shadow:inset 3px 0 var(--line-strong)}
.wf-frame[data-ui] .wf-box[data-dir=row]:has(>.wf-box[data-dir=row]:empty:first-child)>.wf-box[data-frame=panel] .wf-label{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink);font-weight:500}
.wf-frame[data-ui] .wf-box[data-note="Dependency line"]{gap:0;height:0;margin-block:-2px;position:relative;z-index:1;align-items:flex-start;overflow:visible}
.wf-frame[data-ui] .wf-box[data-note="Dependency line"]>.wf-bars{color:transparent;flex:none;height:17px;width:calc(2% + 10px);min-width:0;margin-left:-10px;border-left:1.5px solid var(--ink-3);border-bottom:1.5px solid var(--ink-3);border-bottom-left-radius:4px;position:relative}
.wf-frame[data-ui] .wf-box[data-note="Dependency line"] .wf-label{visibility:hidden}
.wf-frame[data-ui] .wf-box[data-note="Dependency line"]>.wf-bars::after{content:"";position:absolute;right:-1px;bottom:-4.5px;border:4px solid transparent;border-left:5px solid var(--ink-3);border-right:0}
.wf-frame[data-ui] .wf-overlay[data-dock]{background:transparent;padding:0;pointer-events:none}
.wf-frame[data-ui] .wf-overlay[data-dock]>.wf-sheet{pointer-events:auto}
.wf-frame[data-ui] .wf-overlay[data-dock] .wf-box[data-dir=stack]>.wf-bars:has(>.wf-label[data-size=xs]:not([data-tone=muted])){display:flex;align-items:center;gap:8px;flex-direction:row;justify-content:flex-start;align-self:stretch;min-height:32px;padding:0 8px;border:1px solid var(--line);border-radius:var(--radius-sm);background:var(--surface)}
.wf-frame[data-ui] .wf-overlay[data-dock] .wf-box[data-dir=stack]>.wf-bars:has(>.wf-label[data-size=xs]:not([data-tone=muted]))::before{content:"";flex:none;width:6px;height:12px;background:radial-gradient(circle,var(--ink-3) 1px,transparent 1.3px) 0 0/3px 4px}
.wf-frame[data-ui] .wf-box[data-dir=stack]>.wf-bars:not(:first-child):not(:last-child):has(>.wf-label[data-size=xs][data-tone=muted]){margin-top:12px}
.wf-frame[data-ui] .wf-box[data-dir=stack][data-frame=card]:not(:has(>:not(.wf-box[data-dir=row])))>.wf-box[data-dir=row]+.wf-box[data-dir=row]{border-top:1px solid var(--line);padding-top:12px;margin-top:4px}
.wf-ui-ava[data-size=sm]{width:24px;height:24px;font-size:10px}
.wf-ui-ava[data-size=lg]{width:40px;height:40px;font-size:14px}
.wf-ui-icon{display:inline-grid;place-items:center;color:var(--ink-2)}
.wf-ui-toggle{display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--ink)}
.wf-ui-tabs{width:100%;min-width:0}
.wf-ui-tabs [data-slot=tabs-list]{overflow-x:auto;scrollbar-width:none}
.wf-ui-tabs [data-slot=tabs-tab],.wf-ui-seg [data-slot=segmented-control-item]{white-space:nowrap;flex:none}
.wf-ui-leaf[data-t=divider]{align-self:stretch;justify-content:center}
.wf-ui-leaf[data-t=divider]:has([data-orientation=horizontal]){width:100%}
.wf-ui-leaf[data-t=divider]:has([data-orientation=horizontal])>*{width:100%}
.wf-ui-progress{width:100%}
.wf-ui-table{display:grid;column-gap:14px;width:100%;min-width:0;border:1px solid var(--line);border-radius:var(--radius-sm);overflow-x:auto;overflow-y:hidden;scrollbar-width:thin;align-content:start}
.wf-ui-tr{grid-column:1/-1;display:grid;grid-template-columns:subgrid;align-items:center;height:36px;padding-inline:12px;border-bottom:1px solid var(--line);font-size:13px;color:var(--ink)}
.wf-ui-tr[data-head]{height:32px;background:var(--muted);font-size:12px;font-weight:600;color:var(--ink-2)}
.wf-ui-tr[data-selected]{background:color-mix(in oklab,var(--ink) 5%,var(--surface))}
.wf-ui-tr>[data-num]{text-align:end;font-variant-numeric:tabular-nums}
.wf-ui-tr:last-child{border-bottom:0}
.wf-ui-tr>span{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.wf-ui-list{display:flex;flex-direction:column;width:100%;min-width:0}
.wf-ui-li{display:flex;align-items:center;gap:10px;min-height:44px;padding-block:6px;border-bottom:1px solid var(--line);color:var(--ink-2)}
.wf-ui-li:last-child{border-bottom:0}
.wf-ui-li-text{display:flex;flex:1 1 0;min-width:0;flex-direction:column;gap:2px;color:var(--ink)}
.wf-ui-li-text>span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.wf-ui-meta{font-size:12px;color:var(--ink-2)}
.wf-ui-media{display:grid;place-items:center;max-height:180px;border-radius:var(--radius-sm);background:color-mix(in oklab,var(--ink) 6%,var(--surface));color:var(--ink-3)}
/* a theme preview is a tiny app screen in that theme's own colours, whatever the page theme */
/* design-lint-ignore fixed light and dark palettes: a theme preview shows that theme, not the page's */
.wf-frame[data-ui]{--wf-shot-light-bg:#ffffff;--wf-shot-light-side:#eef1f4;--wf-shot-light-line:#d0d7de;--wf-shot-dark-bg:#0d1117;--wf-shot-dark-side:#1c2129;--wf-shot-dark-line:#3d444d;--wf-shot-contrast-line:#0e1116;--wf-shot-contrast-line-dark:#f0f3f6}
.wf-ui-shot{--s-bg:var(--wf-shot-light-bg);--s-side:var(--wf-shot-light-side);--s-line:var(--wf-shot-light-line);display:flex;gap:6%;max-height:150px;padding:5%;border:1px solid var(--line);border-radius:var(--radius-sm);background:var(--s-bg);overflow:hidden}
.wf-ui-shot[data-theme-hint=dark]{--s-bg:var(--wf-shot-dark-bg);--s-side:var(--wf-shot-dark-side);--s-line:var(--wf-shot-dark-line)}
.wf-ui-shot[data-theme-hint=dark-contrast]{--s-bg:var(--wf-shot-dark-bg);--s-side:var(--wf-shot-dark-side);--s-line:var(--wf-shot-contrast-line-dark);border-width:2px;border-color:var(--s-line)}
.wf-ui-shot[data-theme-hint=contrast]{--s-line:var(--wf-shot-contrast-line);border-width:2px;border-color:var(--wf-shot-contrast-line)}
.wf-ui-shot-side{width:22%;border-radius:3px;background:var(--s-side)}
.wf-ui-shot-main{display:flex;flex:1;flex-direction:column;gap:9%}
.wf-ui-shot-head{height:16%;border-radius:3px;background:var(--s-side)}
.wf-ui-shot-line{height:8%;border-radius:99px;background:var(--s-line)}
.wf-li .wf-label+.wf-label{margin-top:calc(var(--px) * 2)}
`
