"use client";

import { useEffect, useState } from "react";
import { launchChecklist, launchChecklistItemCount } from "@/content/launch-checklist";

const storageKey = "website-launch-checklist-v1";

function readSaved(): string[] {
  try {
    const raw = window.localStorage.getItem(storageKey);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((value): value is string => typeof value === "string") : [];
  } catch {
    return [];
  }
}

export function LaunchChecklist() {
  const [done, setDone] = useState<Set<string>>(() => new Set());
  const [ready, setReady] = useState(false);

  // Saved progress lives only in this browser. Read it after hydration so the server and client markup match.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of browser storage after hydration
    setDone(new Set(readSaved()));
    setReady(true);
  }, []);

  function persist(next: Set<string>) {
    setDone(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify([...next]));
    } catch {
      // Storage can be unavailable in private windows; the checklist still works for this visit.
    }
  }

  function toggle(id: string) {
    const next = new Set(done);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    persist(next);
  }

  const percent = Math.round((done.size / launchChecklistItemCount) * 100);

  return (
    <div className="launch-checklist">
      <div className="launch-progress" role="status" aria-live="polite">
        <strong>{done.size} of {launchChecklistItemCount} done</strong>
        <progress max={launchChecklistItemCount} value={done.size} aria-label="Checklist progress" />
        <span>{percent}%</span>
        <button type="button" className="button" onClick={() => persist(new Set())} disabled={!ready || done.size === 0}>Reset</button>
      </div>
      <p className="launch-note">Your progress is saved only in this browser. Nothing is sent to a server.</p>
      {launchChecklist.map((group) => {
        const groupDone = group.items.filter((item) => done.has(item.id)).length;
        return (
          <fieldset className="launch-group" key={group.id}>
            <legend>{group.title} <span>{groupDone}/{group.items.length}</span></legend>
            <p>{group.summary}</p>
            <ul>
              {group.items.map((item) => (
                <li key={item.id}>
                  <label>
                    <input type="checkbox" checked={done.has(item.id)} onChange={() => toggle(item.id)} />
                    <span>{item.text}</span>
                  </label>
                  <details>
                    <summary>Why this matters</summary>
                    <p>{item.why}</p>
                  </details>
                </li>
              ))}
            </ul>
          </fieldset>
        );
      })}
    </div>
  );
}
