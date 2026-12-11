"use client";

import { useRef, useState } from "react";

/**
 * Bot checks shared by the site forms, same contract as /api/demo:
 *  - a hidden "website" honeypot that people never fill,
 *  - the time the form was rendered, so instant submissions are dropped.
 * Spread `guard()` into the POST body and render `honeypot` inside the form.
 */
export function useBotGuard() {
  const loadedAt = useRef(Date.now());
  const [website, setWebsite] = useState("");
  const honeypot = (
    <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </label>
    </div>
  );
  const guard = () => ({ website, formLoadedAt: loadedAt.current });
  return { honeypot, guard };
}
