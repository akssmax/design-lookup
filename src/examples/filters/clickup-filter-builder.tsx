import { useState } from "react";
import type { ReactNode } from "react";
import { Input, InputGroup } from "@ui-sdk/react/input";
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@ui-sdk/react/menu";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@ui-sdk/react/popover";
import { Tabs, TabsPanel } from "@ui-sdk/react/tabs";
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from "@ui-sdk/react/select";
import { Btn, I, IconBtn, btn, cx } from "../_kit";
import type { IconName } from "../_kit";
import { CuBoard, CuCard, CuFrame, CuLocationHeader, CuRail, CuTaskList, CuViewToolbar, CuViewsBar } from "../components/clickup";
import type { CuStatus, CuTask } from "../components/clickup";

type Field = "status" | "tags" | "due" | "priority" | "assignee" | "archived";
type Join = "and" | "or";
type Rule = { id: string; field: Field; op: string; value: string };
type Group = { id: string; join: Join; rules: Rule[] };
type Item = Rule | Group;
type Root = { join: Join; items: Item[] };

const FIELDS: Record<Field, { label: string; icon: IconName; ops: string[]; values: string[] }> = {
  status: { label: "Status", icon: "circleHalf", ops: ["is", "is not"], values: ["TO DO", "IN PROGRESS", "IN REVIEW", "DONE"] },
  tags: { label: "Tags", icon: "tag", ops: ["has", "has not"], values: ["Bug", "Design", "Payments", "Infra"] },
  due: { label: "Due date", icon: "calendar", ops: ["is", "is not"], values: ["Overdue", "This week", "Next week", "No date"] },
  priority: { label: "Priority", icon: "flag", ops: ["is", "is not"], values: ["Urgent", "High", "Normal", "Low"] },
  assignee: { label: "Assignee", icon: "user", ops: ["is", "is not"], values: ["Maya Chen", "Priya Raman", "Jonas Weber", "Lena Novak"] },
  archived: { label: "Archived", icon: "archive", ops: ["is"], values: ["No", "Yes"] },
};
const FIELD_ITEMS = (Object.keys(FIELDS) as Field[]).map((f) => ({ value: f, label: FIELDS[f].label }));

type Task = { name: string; status: CuStatus; tags: string[]; due: string; dueLabel: string; priority: string; assignee: string; archived: boolean };
const TASKS: Task[] = [
  { name: "Checkout fails with coupon and gift card", status: "IN PROGRESS", tags: ["Bug", "Payments"], due: "This week", dueLabel: "Dec 19", priority: "Urgent", assignee: "Priya Raman", archived: false },
  { name: "Bulk CSV export for invoices", status: "TO DO", tags: ["Payments"], due: "Next week", dueLabel: "Dec 22", priority: "High", assignee: "Lena Novak", archived: false },
  { name: "Onboarding skips invite step on mobile", status: "IN REVIEW", tags: ["Bug", "Design"], due: "This week", dueLabel: "Dec 18", priority: "Normal", assignee: "Maya Chen", archived: false },
  { name: "Rate-limit webhook retries", status: "TO DO", tags: ["Infra"], due: "No date", dueLabel: "—", priority: "Low", assignee: "Jonas Weber", archived: false },
  { name: "Status badge contrast in dark mode", status: "DONE", tags: ["Bug", "Design"], due: "Overdue", dueLabel: "Dec 12", priority: "Normal", assignee: "Maya Chen", archived: false },
  { name: "SSO login loops on expired sessions", status: "TO DO", tags: ["Bug"], due: "Overdue", dueLabel: "Dec 15", priority: "Urgent", assignee: "Jonas Weber", archived: false },
  { name: "Holiday banner copy", status: "DONE", tags: ["Design"], due: "Overdue", dueLabel: "Dec 10", priority: "Low", assignee: "Maya Chen", archived: true },
  { name: "Search ignores archived filter", status: "IN PROGRESS", tags: ["Bug"], due: "Next week", dueLabel: "Dec 23", priority: "High", assignee: "Priya Raman", archived: false },
];

let seq = 0;
const nid = () => `r${++seq}`;
const rule = (field: Field, op?: string, value?: string): Rule => ({ id: nid(), field, op: op ?? FIELDS[field].ops[0], value: value ?? FIELDS[field].values[0] });
const isGroup = (x: Item): x is Group => "rules" in x;

const test = (t: Task, r: Rule) => {
  const neg = r.op.endsWith("not");
  const hit = r.field === "tags" ? t.tags.includes(r.value) : r.field === "archived" ? (t.archived ? "Yes" : "No") === r.value : r.field === "due" ? t.due === r.value : t[r.field] === r.value;
  return neg ? !hit : hit;
};
const all = (t: Task, join: Join, items: Item[]): boolean => {
  if (!items.length) return true;
  const res = items.map((x) => (isGroup(x) ? all(t, x.join, x.rules) : test(t, x)));
  return join === "and" ? res.every(Boolean) : res.some(Boolean);
};

/** The AI prompt, done locally: every field value named in the request becomes a rule ("open urgent bugs for Jonas"). */
const fromPrompt = (text: string): Item[] => {
  const q = text.toLowerCase();
  const out: Item[] = [];
  if (/\b(open|not done|unfinished)\b/.test(q)) out.push(rule("status", "is not", "DONE"));
  (Object.keys(FIELDS) as Field[]).forEach((f) => {
    if (f === "archived") return;
    FIELDS[f].values.forEach((v) => {
      const words = f === "assignee" ? [v.toLowerCase(), v.split(" ")[0].toLowerCase()] : [v.toLowerCase(), `${v.toLowerCase()}s`];
      if (words.some((w) => new RegExp(`\\b${w}\\b`).test(q)) && !(f === "status" && out.length)) out.push(rule(f, FIELDS[f].ops[0], v));
    });
  });
  return out;
};

/* Two rules state: Status is not Done AND (Tags has Bug OR Priority is Urgent) */
const START = (): Item[] => [rule("status", "is not", "DONE"), { id: nid(), join: "or", rules: [rule("tags", "has", "Bug"), rule("priority", "is", "Urgent")] }];

const SAVED: { name: string; items: () => Item[] }[] = [
  { name: "Open bugs", items: () => [rule("status", "is not", "DONE"), rule("tags", "has", "Bug")] },
  { name: "Due this week", items: () => [rule("due", "is", "This week")] },
  { name: "Urgent for Jonas", items: () => [rule("priority", "is", "Urgent"), rule("assignee", "is", "Jonas Weber")] },
];

function Sel({
  label,
  value,
  items,
  onChange,
  className,
  icon,
}: {
  label: string;
  value: string;
  items: { value: string; label: string }[];
  onChange: (v: string) => void;
  className?: string;
  icon?: (v: string) => IconName;
}) {
  return (
    <Select items={items} value={value} onValueChange={(v) => v && onChange(v as string)}>
      <SelectTrigger aria-label={label} className={cx("h-8 min-w-0 justify-start gap-1.5 bg-surface text-sm", className)}>
        {icon && <I name={icon(value)} size={14} className="text-ink-3" />}
        <SelectValue className="min-w-0 flex-1 truncate text-start" />
      </SelectTrigger>
      <SelectContent className="text-sm">
        {items.map((x) => (
          <SelectItem key={x.value} value={x.value} className="gap-2">
            {icon && <I name={icon(x.value)} size={14} className="text-ink-3" />}
            <span className="flex-1">{x.label}</span>
            <SelectItemIndicator />
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

const opt = (xs: string[]) => xs.map((x) => ({ value: x, label: x }));
const JOINS = opt(["and", "or"]);

function Lead({ i, join, setJoin, label }: { i: number; join: Join; setJoin: (j: Join) => void; label: string }) {
  if (i === 0) return <span className="w-20 shrink-0 px-1 text-sm text-ink-3">Where</span>;
  if (i === 1) return <Sel label={label} value={join} items={JOINS} onChange={(v) => setJoin(v as Join)} className="w-20 shrink-0" />;
  return <span className="w-20 shrink-0 px-2 text-sm text-ink-3">{join}</span>;
}

function RuleRow({ r, lead, onChange, onRemove }: { r: Rule; lead: ReactNode; onChange: (r: Rule) => void; onRemove: () => void }) {
  const f = FIELDS[r.field];
  return (
    <div data-part="Filter row" className="flex flex-wrap items-center gap-1.5 @lg:flex-nowrap">
      {lead}
      <Sel label="Field" value={r.field} items={FIELD_ITEMS} icon={(v) => FIELDS[v as Field].icon} onChange={(v) => onChange(rule(v as Field))} className="w-32" />
      <Sel label={`${f.label} operator`} value={r.op} items={opt(f.ops)} onChange={(op) => onChange({ ...r, op })} className="w-24" />
      <Sel label={`${f.label} value`} value={r.value} items={opt(f.values)} onChange={(value) => onChange({ ...r, value })} className="flex-1 basis-28" />
      <IconBtn label={`Remove ${f.label} filter`} icon="trash" size="sm" onClick={onRemove} />
    </div>
  );
}

type P = { state?: string };

// The preview passes a new `state` without remounting; the key resets the seeded state.
const VIEWS = [
  { value: "list", label: "List", icon: "list" as const },
  { value: "board", label: "Board", icon: "board" as const },
];

export function ClickupFilterBuilder({ state = "Two rules" }: P) {
  const [rail, setRail] = useState("Home");
  const [open, setOpen] = useState(true);
  const [root, setRoot] = useState<Root>(() => ({ join: "and", items: state === "Empty" ? [] : START() }));
  const [saved, setSaved] = useState(SAVED);
  const [prompt, setPrompt] = useState("");
  const [heard, setHeard] = useState("");
  const ask = () => {
    const items = fromPrompt(prompt);
    setHeard(items.length ? "" : "No fields found in that. Try a status, tag, priority or name.");
    if (items.length) {
      setRoot({ join: "and", items });
      setPrompt("");
    }
  };
  const shown = TASKS.filter((t) => all(t, root.join, root.items));
  const tasks: CuTask[] = shown.map((t) => ({ id: t.name, name: t.name, status: t.status, assignee: t.assignee, due: t.dueLabel === "—" ? undefined : t.dueLabel, priority: t.priority as CuTask["priority"] }));
  const count = root.items.reduce((n, x) => n + (isGroup(x) ? x.rules.length : 1), 0);

  const setItems = (items: Item[]) => setRoot({ ...root, items });
  const patch = (id: string, next: Item | null) => setItems(root.items.flatMap((x) => (x.id === id ? (next ? [next] : []) : [x])));

  return (
    <CuFrame className="@container flex-row">
      <CuRail active={rail} onSelect={setRail} className="hidden @md:flex" />
      <div className="flex min-w-0 flex-1 p-1.5">
        <CuCard className="@container">
          <CuLocationHeader crumbs={["Northwind", "Product"]} title="Sprint 14" meta={`${shown.length} of ${TASKS.length} tasks${count ? ` · ${count} filter${count > 1 ? "s" : ""}` : ""}`} />
          <Tabs defaultValue="list" className="flex min-h-0 flex-1 flex-col">
            <CuViewsBar views={VIEWS} shown={2} />
            <Popover
              open={open}
              onOpenChange={(next, details) => {
                // Picking from a rule's select moves focus out for a moment; an outside press or Escape still closes.
                if (!next && details.reason === "focus-out") return details.cancel();
                setOpen(next);
              }}
            >
              <div className="relative">
                <CuViewToolbar
                  filterTrigger={
                    <PopoverTrigger className={btn("ghost", "sm")}>
                      <I name="filter" size={14} />
                      Filter
                    </PopoverTrigger>
                  }
                />
                <PopoverContent
                  inline
                  aria-label="Filters"
                  // design-lint-ignore width is relative to the example frame
                  className="absolute end-2 top-full z-30 mt-1 flex max-h-72 w-[min(36rem,calc(100%-1rem))] max-w-none flex-col gap-3 overflow-y-auto rounded-(--radius) border border-line bg-surface p-3 shadow-(--shadow-pop)"
                >
                  <div className="flex items-center gap-2">
                    <PopoverTitle className="flex-1 text-base font-semibold">Filters</PopoverTitle>
                    <Menu>
                      <MenuTrigger data-part="Saved filters" className={btn("ghost", "sm")}>
                        Saved filters
                        <I name="chevronDown" size={14} />
                      </MenuTrigger>
                      <MenuContent align="end" className="min-w-44 text-sm">
                        {saved.map((s) => (
                          <MenuItem key={s.name} onSelect={() => setRoot({ join: "and", items: s.items() })}>
                            {s.name}
                          </MenuItem>
                        ))}
                        <MenuSeparator />
                        <MenuItem
                          disabled={!count}
                          onSelect={() => {
                            const items = root.items;
                            setSaved((v) => [...v, { name: `My filters ${v.length - SAVED.length + 1}`, items: () => items }]);
                          }}
                        >
                          Save current filters
                        </MenuItem>
                      </MenuContent>
                    </Menu>
                  </div>

                  <InputGroup data-part="AI filter prompt" className="h-8 gap-2 bg-paper px-2">
                    <I name="sparkle" size={14} className="text-accent" />
                    <Input
                      aria-label="Ask AI to build filters"
                      placeholder="Ask AI to build filters, e.g. urgent bugs for Jonas"
                      value={prompt}
                      onChange={(e) => setPrompt(e.currentTarget.value)}
                      onKeyDown={(e) => e.key === "Enter" && prompt.trim() && ask()}
                      className="h-7 text-sm"
                    />
                  </InputGroup>
                  {heard && (
                    <p role="status" className="-mt-1 text-xs text-ink-3">
                      {heard}
                    </p>
                  )}

                  {root.items.length === 0 ? (
                    <p className="flex items-center gap-2 rounded-(--radius-sm) border border-dashed border-line-strong px-3 py-4 text-sm text-ink-3">
                      <I name="filter" size={14} />
                      No filters yet. Add one, or ask AI to build them.
                    </p>
                  ) : (
                    <div className="flex flex-col gap-2">
                      {root.items.map((x, i) => {
                        const lead = <Lead i={i} join={root.join} setJoin={(join) => setRoot({ ...root, join })} label="Join filters with" />;
                        if (!isGroup(x)) return <RuleRow key={x.id} r={x} lead={lead} onChange={(r) => patch(x.id, r)} onRemove={() => patch(x.id, null)} />;
                        const setG = (g: Partial<Group>) => patch(x.id, { ...x, ...g });
                        return (
                          <div key={x.id} className="flex items-start gap-1.5">
                            {lead}
                            <div data-part="Nested group" className="flex min-w-0 flex-1 flex-col gap-2 rounded-(--radius-sm) border border-line bg-paper p-2">
                              {x.rules.map((r, j) => (
                                <RuleRow
                                  key={r.id}
                                  r={r}
                                  lead={<Lead i={j} join={x.join} setJoin={(join) => setG({ join })} label="Join nested filters with" />}
                                  onChange={(n) => setG({ rules: x.rules.map((o) => (o.id === r.id ? n : o)) })}
                                  onRemove={() => (x.rules.length > 1 ? setG({ rules: x.rules.filter((o) => o.id !== r.id) }) : patch(x.id, null))}
                                />
                              ))}
                              <Btn variant="ghost" size="sm" icon="plus" className="self-start" onClick={() => setG({ rules: [...x.rules, rule("priority")] })}>
                                Add filter to group
                              </Btn>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-1 border-t border-line pt-2">
                    <Btn data-part="Add filter" variant="ghost" size="sm" icon="plus" onClick={() => setItems([...root.items, rule("status")])}>
                      Add filter
                    </Btn>
                    <Btn variant="ghost" size="sm" icon="layers" onClick={() => setItems([...root.items, { id: nid(), join: "or", rules: [rule("priority", "is", "Urgent"), rule("priority", "is", "High")] }])}>
                      Add nested filter
                    </Btn>
                    <Btn variant="ghost" size="sm" className="ms-auto" disabled={!count} onClick={() => setItems([])}>
                      Clear all
                    </Btn>
                  </div>
                </PopoverContent>
              </div>
            </Popover>
            <TabsPanel value="list" className="min-h-0 flex-1 p-0">
              <CuTaskList key={tasks.map((t) => t.id).join("|")} tasks={tasks} groups={["IN PROGRESS", "IN REVIEW", "TO DO", "DONE"]} collapsed={[]} className="h-full" />
            </TabsPanel>
            <TabsPanel value="board" className="min-h-0 flex-1 p-0">
              <CuBoard tasks={tasks} />
            </TabsPanel>
          </Tabs>
        </CuCard>
      </div>
    </CuFrame>
  );
}
