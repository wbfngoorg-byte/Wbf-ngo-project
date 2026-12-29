"use client";

import { useState } from "react";
import { HOME_NOTICE_MAX_LENGTH } from "@/lib/home-notice";

type NoticeSettings = { homeNoticeText: string; homeNoticeEnabled: boolean };

export function HomeNoticeSettings({ notice, busy, onSave }: {
  notice: NoticeSettings;
  busy: boolean;
  onSave: (settings: NoticeSettings) => void;
}) {
  const [text, setText] = useState(notice.homeNoticeText);
  const [enabled, setEnabled] = useState(notice.homeNoticeEnabled);
  return (
    <form className="admin-card home-notice-editor" onSubmit={(event) => {
      event.preventDefault();
      onSave({ homeNoticeText: text.trim(), homeNoticeEnabled: enabled });
    }}>
      <h2>Homepage notice</h2>
      <p className="muted">This message scrolls in red below the homepage banner.</p>
      <fieldset disabled={busy}>
        <label className="check-label">
          <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />
          Show notice on homepage
        </label>
        <label className="field" htmlFor="homepage-notice-text">
          <span>Notice message</span>
          <textarea id="homepage-notice-text" value={text} rows={4} required={enabled} maxLength={HOME_NOTICE_MAX_LENGTH} aria-describedby="homepage-notice-help" onChange={(event) => setText(event.target.value)} />
        </label>
        <p className="field-help" id="homepage-notice-help">{text.length}/{HOME_NOTICE_MAX_LENGTH} characters. Save to publish your changes. Turn off the notice to hide it.</p>
        <div className="home-notice-preview" aria-label="Notice preview">
          <strong>Notice</strong>
          <p>{text.trim() || "Your notice message will appear here."}</p>
        </div>
        <button type="submit" className="button" disabled={busy || (enabled && !text.trim())}>{busy ? "Saving…" : "Save homepage notice"}</button>
      </fieldset>
    </form>
  );
}
