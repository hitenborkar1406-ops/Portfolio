/* eslint-disable */
// Command Menu — 21st.dev (keyboard-first ⌘K / Ctrl+K portfolio palette)

import React, { useEffect, useMemo, useRef, useState } from "react";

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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        (a.description && a.description.toLowerCase().includes(q)) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, CommandAction[]>();
    filtered.forEach((a) => {
      if (!map.has(a.group)) map.set(a.group, []);
      map.get(a.group)!.push(a);
    });
    return Array.from(map.entries());
  }, [filtered]);

  React.useLayoutEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIdx(0);
      const dialog = dialogRef.current!;
      dialog.showModal();
      inputRef.current?.focus();
      return () => dialog.close();
    }
  }, [open]);

  // Close while the dialog is still connected so the browser restores focus.
  const dismiss = () => {
    dialogRef.current?.close();
    onClose();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!filtered.length || event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setSelectedIdx(i => (i + step + filtered.length) % filtered.length);
    } else if (event.key === "Enter" && filtered[selectedIdx]) {
      event.preventDefault();
      dismiss();
      filtered[selectedIdx].run();
    }
  };

  useEffect(() => {
    if (open && document.activeElement === inputRef.current) document.getElementById('cmd-' + filtered[selectedIdx]?.id)?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [open, selectedIdx, filtered]);

  if (!open) return null;

  let flatCounter = -1;

  return (
    <dialog
      ref={dialogRef}
      className="cmd-backdrop"
      onCancel={dismiss}
      aria-label="Command Menu"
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
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={filtered[selectedIdx] ? 'cmd-' + filtered[selectedIdx].id : undefined}
            placeholder="Find a section or action"
            value={query}
            onKeyDown={onKeyDown}
            onChange={(e) => { setQuery(e.target.value); setSelectedIdx(0); }}
            aria-label="Search commands"
          />
          <button type="button" className="cmd-kbd" onClick={dismiss} aria-label="Close command menu">Esc</button>
        </div>

        <div className="cmd-list" id="command-list" role="listbox" aria-label="Commands">
          {grouped.length === 0 ? (
            <div className="cmd-empty">No matching commands for &ldquo;{query}&rdquo;</div>
          ) : (
            grouped.map(([groupName, groupItems]) => (
              <div key={groupName} className="cmd-group">
                <div className="cmd-group-label">{groupName}</div>
                {groupItems.map((item) => {
                  flatCounter += 1;
                  const idx = flatCounter;
                  const isSelected = idx === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      id={'cmd-' + item.id}
                      tabIndex={-1}
                      aria-selected={isSelected}
                      className={`cmd-item ${isSelected ? "is-selected" : ""}`}
                      onMouseMove={() => setSelectedIdx(idx)}
                      onClick={() => {
                        dismiss();
                        item.run();
                      }}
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
            ))
          )}
        </div>

        <div className="cmd-footer">
          <span>↑↓ Navigate</span>
          <span>↵ Execute</span>
          <span>ESC Close</span>
        </div>
      </div>
    </dialog>
  );
}

export default CommandMenu;

