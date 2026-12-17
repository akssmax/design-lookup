import { useState } from "react";
import { Btn, I, IconBtn, cx, prevent } from "../_kit";
import { CuRoot } from "../_clickup";

/** Line-art folder built from token shapes: no artwork. */
function FolderArt() {
  return (
    <div
      data-part="Illustration"
      aria-hidden="true"
      className="relative h-24 w-32"
    >
      <div className="absolute start-2 top-2 h-5 w-12 rounded-t-(--radius) border-2 border-b-0 border-line-strong" />
      <div className="absolute inset-x-2 top-6 bottom-2 rounded-(--radius) border-2 border-line-strong bg-surface" />
      <div className="absolute inset-x-6 top-12 h-1.5 rounded-full bg-muted" />
      <div className="absolute start-6 end-12 top-16 h-1.5 rounded-full bg-muted" />
      <div
        data-cu-c="purple"
        className="cu-solid absolute -end-1 -top-1 grid size-8 place-items-center rounded-full"
      >
        <I name="plus" size={16} strokeWidth={2} />
      </div>
    </div>
  );
}

export function ClickupEmptyFolder() {
  const [lists, setLists] = useState<string[]>([]);
  return (
    <CuRoot>
      <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
        <I name="folder" size={16} className="text-ink-3" />
        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center gap-1 text-xs text-ink-2"
        >
          <a
            href="#"
            onClick={prevent}
            className="hidden hover:text-ink @md:inline"
          >
            Hiring
          </a>
          <I
            name="chevronRight"
            size={12}
            className="hidden text-ink-3 @md:inline"
          />
          <span aria-current="page" className="truncate font-semibold text-ink">
            Interview kits
          </span>
        </nav>
        <span className="ms-auto">
          <IconBtn label="Folder settings" icon="more" size="sm" />
        </span>
      </header>
      {lists.length === 0 ? (
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
          <FolderArt />
          <div>
            <h2 data-part="Headline" className="text-base font-semibold">
              This Folder is empty
            </h2>
            <p className="mt-1 text-sm text-ink-2">
              Create a List to get started
            </p>
          </div>
          <Btn
            variant="primary"
            size="sm"
            icon="plus"
            data-part="Primary action"
            onClick={() => setLists(["Frontend interview kit"])}
          >
            Create List
          </Btn>
        </div>
      ) : (
        <ul className="flex flex-col p-2">
          {lists.map((l) => (
            <li
              key={l}
              className={cx(
                "flex h-9 items-center gap-2 rounded-(--radius-sm) px-2 hover:bg-muted",
              )}
            >
              <I name="list" size={16} className="text-ink-3" />
              <a href="#" onClick={prevent} className="text-sm">
                {l}
              </a>
              <span className="ms-auto text-xs text-ink-3">0 tasks</span>
            </li>
          ))}
        </ul>
      )}
    </CuRoot>
  );
}
