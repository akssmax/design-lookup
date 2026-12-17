import { useState } from "react";
import {
  Menu,
  MenuContent,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@ui-sdk/react/menu";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/react/popover";
import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle";
import { Btn, I, IconBtn, cx, prevent } from "../_kit";
import { CANDIDATES, CuRoot, Due, StatusIcon, status } from "../_clickup";
import { CuLocation } from "../list-view/clickup-list";
import type { Candidate, StatusName } from "../_clickup";

type Ev = {
  day: number;
  time: string;
  who: string;
  what: string;
  s: StatusName;
};

/** December 2026 interviews in the Northwind pipeline. */
const EVENTS: Ev[] = [
  { day: 2, time: "9:30", who: "Luca Romano", what: "Final round", s: "Hired" },
  {
    day: 4,
    time: "11:00",
    who: "Tariq Haddad",
    what: "Phone screen",
    s: "Declined",
  },
  { day: 9, time: "14:00", who: "Luca Romano", what: "Offer call", s: "Hired" },
  {
    day: 10,
    time: "10:00",
    who: "Felix Gruber",
    what: "Panel",
    s: "Interview",
  },
  {
    day: 14,
    time: "15:30",
    who: "Oliver Brandt",
    what: "Phone screen",
    s: "Screening",
  },
  { day: 15, time: "10:00", who: "Rhea Kapoor", what: "Panel", s: "Interview" },
  { day: 16, time: "13:00", who: "Hana Sato", what: "Panel", s: "Interview" },
  { day: 17, time: "9:00", who: "Ines Duarte", what: "Offer call", s: "Offer" },
  {
    day: 17,
    time: "16:00",
    who: "Marcus Bell",
    what: "Portfolio",
    s: "Screening",
  },
  {
    day: 18,
    time: "9:30",
    who: "Marcus Bell",
    what: "Phone screen",
    s: "Screening",
  },
  { day: 18, time: "11:00", who: "Zoe Laurent", what: "Panel", s: "Interview" },
  {
    day: 18,
    time: "14:00",
    who: "Felix Gruber",
    what: "References",
    s: "Offer",
  },
  {
    day: 18,
    time: "16:30",
    who: "Kofi Mensah",
    what: "Take-home",
    s: "Applied",
  },
  {
    day: 21,
    time: "10:00",
    who: "Felix Gruber",
    what: "Offer review",
    s: "Offer",
  },
  { day: 22, time: "15:00", who: "Kofi Mensah", what: "Review", s: "Applied" },
  {
    day: 28,
    time: "11:30",
    who: "Nadia Petrova",
    what: "Phone screen",
    s: "Applied",
  },
];
const TRAYS: Record<string, Candidate[]> = {
  Unscheduled: CANDIDATES.filter(
    (c) => c.name === "Amara Nwosu" || c.name === "Nadia Petrova",
  ),
  Overdue: CANDIDATES.filter((c) => c.overdue),
};
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const VISIBLE = 2;

function EventChip({ e }: { e: Ev }) {
  return (
    <a
      href="#"
      onClick={prevent}
      data-cu-c={status(e.s).c}
      className="cu-chip flex h-5 min-w-0 shrink-0 items-center gap-1 rounded-(--radius-sm) px-1.5 text-xs font-medium"
    >
      <span className="shrink-0 tabular-nums opacity-80">{e.time}</span>
      <span className="truncate">{e.who}</span>
    </a>
  );
}

export function ClickupCalendarMonth({
  state = "Overdue open",
}: {
  state?: string;
}) {
  const [offset, setOffset] = useState(0);
  const [view, setView] = useState("Month");
  const [tray, setTray] = useState<string[]>(
    state === "Overdue open" ? ["Overdue"] : [],
  );
  const [promo, setPromo] = useState(true);
  const first = new Date(2026, 11 + offset, 1);
  const y = first.getFullYear();
  const m = first.getMonth();
  const lead = first.getDay();
  const weeks = Math.ceil((lead + new Date(y, m + 1, 0).getDate()) / 7);
  const cells = Array.from(
    { length: weeks * 7 },
    (_, i) => new Date(y, m, 1 - lead + i),
  );
  const isDec = y === 2026 && m === 11;
  const open = tray[0];

  return (
    <CuRoot className="flex flex-col">
      <CuLocation view="calendar" />
      <div className="relative flex min-h-0 flex-1">
        <div className="flex min-w-0 flex-1 flex-col">
          <div
            data-part="Calendar toolbar"
            className="flex h-11 shrink-0 items-center gap-1 border-b border-line px-2"
          >
            <div className="flex min-w-0 items-center gap-1">
              <Btn size="sm" onClick={() => setOffset(0)}>
                Today
              </Btn>
              <IconBtn
                label="Previous month"
                icon="chevronLeft"
                size="sm"
                onClick={() => setOffset(offset - 1)}
              />
              <IconBtn
                label="Next month"
                icon="chevronRight"
                size="sm"
                onClick={() => setOffset(offset + 1)}
              />
              <h2 aria-live="polite" className="truncate text-sm font-semibold">
                {MONTHS[m]} {y}
              </h2>
            </div>
            <Menu>
              <MenuTrigger
                aria-label={`View: ${view}`}
                className="ms-auto flex h-7 items-center gap-1 rounded-(--radius-sm) px-2 text-xs font-medium text-ink-2 hover:bg-(--cu-fill) data-open:bg-(--cu-fill)"
              >
                {view}
                <I name="chevronDown" size={12} />
              </MenuTrigger>
              <MenuContent align="end" className="min-w-32 shadow-(--shadow-pop)">
                <MenuRadioGroup
                  value={view}
                  onValueChange={(v) => setView(String(v))}
                >
                  {["Day", "Week", "Month"].map((v) => (
                    <MenuRadioItem key={v} value={v} className="text-sm">
                      {v}
                      <MenuItemIndicator className="ms-auto">
                        <I name="check" size={14} />
                      </MenuItemIndicator>
                    </MenuRadioItem>
                  ))}
                </MenuRadioGroup>
              </MenuContent>
            </Menu>
          </div>

          <div className="grid shrink-0 grid-cols-7 border-b border-line text-xs font-medium text-ink-3">
            {WEEKDAYS.map((d) => (
              <div key={d} className="px-2 py-1">
                <abbr title={d} className="no-underline">
                  {d}
                </abbr>
              </div>
            ))}
          </div>
          <div
            data-part="Month grid"
            className={cx(
              "grid min-h-0 flex-1 grid-cols-7 gap-px bg-line",
              weeks === 6 ? "grid-rows-6" : "grid-rows-5",
            )}
          >
            {cells.map((d) => {
              const inMonth = d.getMonth() === m;
              const today = isDec && inMonth && d.getDate() === 17;
              const evs =
                isDec && inMonth
                  ? EVENTS.filter((e) => e.day === d.getDate())
                  : [];
              const more = evs.length - VISIBLE;
              return (
                <div
                  key={d.toISOString()}
                  data-part={today ? "Today ring" : undefined}
                  className={cx(
                    "flex min-h-0 min-w-0 flex-col gap-0.5 overflow-hidden bg-paper p-1",
                    today && "ring-2 ring-inset ring-accent",
                  )}
                >
                  <div className="flex h-5 shrink-0 items-center gap-1">
                    {more > 0 && (
                      <span className="hidden @lg:contents">
                        <Popover>
                          <PopoverTrigger className="inline-flex h-5 items-center rounded-(--radius-sm) border-0 bg-transparent px-1 text-xs font-medium text-ink-2 hover:bg-(--cu-fill)">
                            +{more} more
                          </PopoverTrigger>
                          <PopoverContent className="flex w-56 flex-col gap-1 p-2 shadow-(--shadow-pop)">
                            <PopoverTitle className="px-1 text-xs font-semibold text-ink-2">
                              December {d.getDate()}
                            </PopoverTitle>
                            {evs.map((e) => (
                              <EventChip key={e.time + e.who} e={e} />
                            ))}
                          </PopoverContent>
                        </Popover>
                      </span>
                    )}
                    <span
                      className={cx(
                        "ms-auto flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs tabular-nums",
                        today
                          ? "bg-accent font-semibold text-(--accent-ink)"
                          : inMonth
                            ? "text-ink-2"
                            : "text-ink-3 opacity-60",
                      )}
                    >
                      {d.getDate()}
                      {today && (
                        <span className="sr-only"> December, today</span>
                      )}
                    </span>
                  </div>
                  <div className="hidden min-w-0 flex-col gap-0.5 @lg:flex">
                    {evs.slice(0, VISIBLE).map((e) => (
                      <EventChip key={e.time + e.who} e={e} />
                    ))}
                  </div>
                  {evs.length > 0 && (
                    <div
                      aria-hidden
                      className="flex flex-wrap gap-0.5 @lg:hidden"
                    >
                      {evs.map((e) => (
                        <span
                          key={e.time + e.who}
                          data-cu-c={status(e.s).c}
                          className="cu-solid size-1.5 rounded-full"
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {open && (
          <section
            aria-label={`${open} tasks`}
            className="absolute inset-y-0 end-8 z-20 flex w-64 flex-col border-s border-line bg-paper shadow-(--shadow-pop)"
          >
            <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line ps-3 pe-1">
              <h3 className="flex-1 text-sm font-semibold">
                {open}{" "}
                <span className="font-normal text-ink-3">
                  {TRAYS[open].length}
                </span>
              </h3>
              <IconBtn
                label={`Close ${open.toLowerCase()} tray`}
                icon="x"
                size="sm"
                onClick={() => setTray([])}
              />
            </header>
            <ul className="min-h-0 flex-1 overflow-auto p-1">
              {TRAYS[open].map((c) => (
                <li key={c.id}>
                  <a
                    href="#"
                    onClick={prevent}
                    className="flex h-12 items-center gap-2 rounded-(--radius-sm) px-2 hover:bg-(--cu-fill)"
                  >
                    <StatusIcon name={c.status} size={14} />
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-sm">{c.name}</span>
                      <span className="truncate text-xs text-ink-3">
                        {c.role}
                      </span>
                    </span>
                    {open === "Overdue" ? (
                      <Due c={c} />
                    ) : (
                      <span className="text-xs text-ink-3">No date</span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <ToggleGroup
          data-part="Side tabs"
          aria-label="Task trays"
          orientation="vertical"
          value={tray}
          onValueChange={(v) => setTray(v as string[])}
          className="flex w-8 shrink-0 flex-col items-stretch gap-1 border-s border-line bg-surface p-0.5 pt-2"
        >
          {Object.keys(TRAYS).map((k) => (
            <Toggle
              key={k}
              value={k}
              className="m-0 flex h-auto min-h-0 w-full min-w-0 justify-center rounded-(--radius-sm) border-0 bg-transparent p-0 py-2 text-xs font-medium text-ink-2 hover:bg-(--cu-fill) data-pressed:bg-accent-soft data-pressed:text-ink"
            >
              <span
                style={{ writingMode: "vertical-rl" }}
                className="flex items-center gap-1.5"
              >
                {k}
                <span
                  className={cx(
                    "tabular-nums",
                    k === "Overdue" ? "cu-late" : "text-ink-3",
                  )}
                >
                  {TRAYS[k].length}
                </span>
              </span>
            </Toggle>
          ))}
        </ToggleGroup>

        {promo && (
          <aside
            data-part="Promo card"
            aria-label="New calendar view"
            className="absolute bottom-3 start-3 shadow-(--shadow-pop) z-30 hidden w-80 flex-col border border-line gap-2 rounded-(--radius) bg-paper p-3 @md:flex"
          >
            <p className="flex items-center gap-2 text-sm font-semibold">
              <I name="sparkle" size={16} className="text-accent" />
              Try the new calendar view
            </p>
            <div className="flex justify-end gap-1">
              <Btn size="sm" variant="ghost" onClick={() => setPromo(false)}>
                Don’t show again
              </Btn>
              <Btn size="sm" variant="primary" onClick={() => setPromo(false)}>
                Try now
              </Btn>
            </div>
          </aside>
        )}
      </div>
    </CuRoot>
  );
}
