import type { ReactNode } from "react";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/react/popover";
import { Input } from "@ui-sdk/react/input";
import { Ava, I, IconBtn, btn, cx, prevent } from "../_kit";
import {
  CANDIDATES,
  Chip,
  CuRoot,
  Due,
  EXP_C,
  Flag,
  LIST,
  StatusPill,
} from "../_clickup";
import { useDialog } from "../components/Dialog";

const TASK = CANDIDATES[0];

const FEED = [
  {
    who: "Jonas Weber",
    when: "Dec 15, 4:12 pm",
    text: "Strong system design round. Can we book the culture chat before Friday?",
  },
  {
    who: "Aiko Tanaka",
    when: "Dec 16, 9:30 am",
    text: "Booked for Dec 18 with Maya. Moving her to Interview.",
  },
  {
    who: "Maya Chen",
    when: "Dec 16, 11:05 am",
    text: "Portfolio link added to the CV field.",
  },
];

const BENEFITS = [
  "Replies stay threaded under each comment",
  "Reactions and mentions sit in one row",
  "Resolve a thread to tuck it away",
];

/** A tiny picture of the new comments column, built from token shapes. */
function Preview() {
  return (
    <div
      data-part="Preview image"
      role="img"
      aria-label="Preview: a comment with two threaded replies"
      className="flex shrink-0 flex-col gap-1.5 rounded-(--radius-sm) bg-muted p-2.5"
    >
      {[0, 1, 1].map((indent, i) => (
        <div
          key={i}
          className={cx(
            "flex items-center gap-1.5 rounded-(--radius-sm) bg-surface px-1.5 py-1 cu-e1",
            indent > 0 && "ms-5",
          )}
        >
          <span
            className={cx(
              "size-3 shrink-0 rounded-full",
              i === 0 ? "bg-accent" : "bg-line-strong",
            )}
          />
          <span
            className={cx(
              "h-1.5 rounded-full bg-line-strong",
              i === 1 ? "w-20" : "w-24",
            )}
          />
          <span className="h-1.5 w-8 rounded-full bg-muted" />
        </div>
      ))}
    </div>
  );
}

function Prop({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex h-8 items-center gap-2">
      <dt className="w-24 shrink-0 text-xs text-ink-3">{label}</dt>
      <dd className="flex min-w-0 items-center gap-1.5 text-sm">{children}</dd>
    </div>
  );
}

export function ClickupWhatsNew({ state = "Open" }: { state?: string }) {
  const tip = useDialog(state !== "Closed");
  return (
    <CuRoot className="flex-row!">
      <article className="hidden min-h-0 min-w-0 flex-1 flex-col gap-3 overflow-auto p-5 @lg:flex">
        <p className="truncate text-xs text-ink-3">
          {LIST} / {TASK.id}
        </p>
        <h2 className="text-xl font-semibold">{TASK.name}</h2>
        <dl className="flex flex-col">
          <Prop label="Status">
            <StatusPill name={TASK.status} />
          </Prop>
          <Prop label="Assignee">
            <Ava name={TASK.owner} size="xs" />
            {TASK.owner}
          </Prop>
          <Prop label="Due date">
            <Due c={TASK} />
          </Prop>
          <Prop label="Priority">
            <Flag level={TASK.priority} />
          </Prop>
          <Prop label="Experience">
            <Chip c={EXP_C[TASK.exp]}>{TASK.exp}</Chip>
          </Prop>
          <Prop label="Role">
            <span className="truncate">{TASK.role}</span>
          </Prop>
        </dl>
        <p className="text-sm text-ink-2">
          Referred by Priya Raman. Final round with the frontend team, then the
          culture chat with Maya.
        </p>
      </article>

      <aside
        aria-label="Comments"
        className="relative flex min-h-0 w-full min-w-0 flex-col border-line @lg:w-96 @lg:shrink-0 @lg:border-s"
      >
        <Popover open={tip.open} onOpenChange={tip.setOpen}>
          <div className="shrink-0">
            <header className="flex h-12 items-center gap-1 border-b border-line ps-4 pe-2">
              <PopoverTrigger
                aria-label="What's new in comments"
                className="flex h-8 min-w-0 flex-1 items-center justify-start gap-2 rounded-(--radius-sm) border-0 bg-transparent px-0 text-start text-sm font-semibold"
              >
                <span className="truncate">Comments</span>
                <span className="inline-flex h-5 items-center rounded-full bg-accent-soft px-2 text-xs font-medium text-ink">
                  New
                </span>
              </PopoverTrigger>
              <IconBtn label="Search comments" icon="search" size="sm" />
              <IconBtn label="3 followers" icon="bell" size="sm" />
              <IconBtn label="Filter activity" icon="filter" size="sm" />
            </header>
            <PopoverContent
              inline
              initialFocus={tip.byUser ? "auto" : "none"}
              // design-lint-ignore size is relative to the comments column
              className="absolute top-14 end-3 z-30 flex max-h-[calc(100%-4rem)] w-72 max-w-[calc(100%-1.5rem)] flex-col gap-3 overflow-auto rounded-(--radius) border border-line bg-surface p-4 *:shrink-0 text-ink shadow-(--shadow-pop)"
            >
              <Preview />
              <PopoverTitle
                data-part="Announcement title"
                className="text-sm font-semibold"
              >
                Task comments have a new look
              </PopoverTitle>
              <PopoverDescription className="text-sm text-ink-2">
                Comments now have their own column beside the task, so the
                discussion stays in view while you edit.
              </PopoverDescription>
              <ul data-part="Benefit list" className="flex flex-col gap-1.5">
                {BENEFITS.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2 text-xs text-ink-2"
                  >
                    <span data-cu-c="green" className="cu-ink mt-px">
                      <I name="check" size={14} strokeWidth={2} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="flex justify-end gap-2 pt-1">
                <PopoverClose
                  data-part="Dismiss button"
                  className={btn("ghost", "sm")}
                >
                  Got it
                </PopoverClose>
                <a
                  href="#"
                  onClick={prevent}
                  data-part="Learn more button"
                  className={btn("primary", "sm")}
                >
                  Learn more
                </a>
              </div>
            </PopoverContent>
          </div>
        </Popover>

        <ol className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto px-4 py-3">
          <li className="text-xs text-ink-3">
            Aiko Tanaka changed status from{" "}
            <span className="font-medium text-ink-2">Screening</span> to{" "}
            <span className="font-medium text-ink-2">Interview</span> · Dec 16
          </li>
          {FEED.map((c) => (
            <li key={c.when} className="flex gap-2">
              <Ava name={c.who} size="sm" />
              <div className="min-w-0 flex-1 rounded-(--radius) border border-line bg-surface px-3 py-2">
                <p className="flex items-baseline gap-2 text-xs">
                  <span className="font-semibold text-ink">{c.who}</span>
                  <span className="text-ink-3">{c.when}</span>
                </p>
                <p className="mt-0.5 text-sm text-ink-2">{c.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="shrink-0 border-t border-line p-3">
          <Input
            aria-label="Write a comment"
            placeholder="Write a comment…"
            className="h-9 w-full text-sm"
          />
        </div>
      </aside>
    </CuRoot>
  );
}
