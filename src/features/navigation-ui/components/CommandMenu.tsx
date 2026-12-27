/* eslint-disable */
// Command Menu — 21st.dev (keyboard-first ⌘K / Ctrl+K portfolio palette)

import React, { useLayoutEffect, useMemo, useRef, useState } from "react";

export interface CommandAction {
  id: string;
  group: string;
  label: string;
  description?: string;
  shortcut?: string;
  icon: React.ReactNode;
  run: () => void;
}

interface CommandMenuProps {
  open: boolean;
  onClose: () => void;
  actions: CommandAction[];
}

export function CommandMenu({ open, onClose, actions }: CommandMenuProps) {
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    const shortcut = actions.find(a => a.shortcut?.toLowerCase() === q);
    if (shortcut) return [shortcut];
    // Prefer direct matches over words in a description.
    const byLabel = actions.filter(a => a.label.toLowerCase().includes(q));
    const byContext = actions.filter(a => !byLabel.includes(a) &&
      (a.description?.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)));
    return [...byLabel, ...byContext];
  }, [actions, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, CommandAction[]>();
    filtered.forEach((a) => {
      if (!map.has(a.group)) map.set(a.group, []);
      map.get(a.group)!.push(a);
    });
    return Array.from(map.entries());
  }, [filtered]);

  const options = grouped.flatMap(([, items]) => items);
  const selected = options[selectedIdx];

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    setQuery("");
    setSelectedIdx(0);
    dialog.showModal();
    inputRef.current?.focus();
    return () => dialog.close();
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [open, selectedIdx, query]);

  function dismiss() {
    dialogRef.current?.close();
    onClose();
  }

  function execute(action: CommandAction) {
    // Release modal focus before handing off to another dialog or section.
    dismiss();
    action.run();
  }

  function navigate(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || !selected) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setSelectedIdx((selectedIdx + step + options.length) % options.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      execute(selected);
    }
  }

  if (!open) return null;
  let flatCounter = -1;

  return (
    <dialog
      ref={dialogRef}
      className="cmd-backdrop"
      aria-label="Command Menu"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div className="cmd-card">
        <div className="cmd-search-row">
          <svg
            className="cmd-search-icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Search commands…"
            role="combobox"
            aria-controls="command-results"
            aria-expanded="true"
            aria-autocomplete="list"
            aria-activedescendant={selected ? "command-" + selected.id : undefined}
            onKeyDown={navigate}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelectedIdx(0); }}
            aria-label="Search commands"
          />
          <button type="button" className="cmd-kbd cmd-close" aria-label="Close command menu" onClick={dismiss}>Esc</button>
        </div>

        <div ref={listRef} className="cmd-list" id="command-results" role="listbox" aria-label="Commands">
          {grouped.map(([groupName, groupItems]) => (
            <div key={groupName} role="group" aria-label={groupName} className="cmd-group">
              <div className="cmd-group-label" aria-hidden="true">{groupName}</div>
              {groupItems.map((item) => {
                flatCounter += 1;
                const idx = flatCounter;
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    id={"command-" + item.id}
                    tabIndex={-1}
                    role="option"
                    aria-selected={isSelected}
                    className={`cmd-item ${isSelected ? "is-selected" : ""}`}
                    onPointerMove={() => setSelectedIdx(idx)}
                    onClick={() => execute(item)}
                  >
                    <span className="cmd-item-icon" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span className="cmd-item-label">{item.label}</span>
                    {item.description && (
                      <span className="cmd-item-desc">{item.description}</span>
                    )}
                    {item.shortcut && <kbd className="cmd-kbd">{item.shortcut}</kbd>}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {!options.length && <div className="cmd-empty" role="status">No matching commands</div>}
        <div className="cmd-footer" aria-hidden="true">
          <span>↑↓ Navigate</span>
          <span>↵ Execute</span>
          <span>ESC Close</span>
        </div>
      </div>
    </dialog>
  );
}

export default CommandMenu;

