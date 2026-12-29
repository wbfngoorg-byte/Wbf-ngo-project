"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Bell, Pause, Play } from "@/components/icons";

export function HomeNotice({ text, enabled }: { text: string; enabled: boolean }) {
  const [paused, setPaused] = useState(false);
  const message = typeof text === "string" ? text.trim() : "";
  const windowRef = useRef<HTMLDivElement>(null);
  const unitRef = useRef<HTMLDivElement>(null);
  const [motion, setMotion] = useState({ copies: 1, duration: Math.max(24, message.length / 5) });
  useEffect(() => {
    if (!enabled || !message || !windowRef.current || !unitRef.current) return;
    const measure = () => {
      const width = windowRef.current?.clientWidth || 0;
      const unitWidth = unitRef.current?.getBoundingClientRect().width || 0;
      if (!width || !unitWidth) return;
      const copies = Math.ceil(width / unitWidth) + 1;
      const duration = Math.max(12, unitWidth * copies / 55);
      setMotion((current) => current.copies === copies && current.duration === duration ? current : { copies, duration });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(windowRef.current);
    observer.observe(unitRef.current);
    return () => observer.disconnect();
  }, [enabled, message]);
  if (!enabled || !message) return null;

  return (
    <section className="home-notice" aria-label="Foundation notice" data-paused={paused}>
      <strong className="home-notice-label"><Bell size={18} aria-hidden="true" /> Notice</strong>
      <div className="home-notice-window" ref={windowRef}>
        <div className="home-notice-track" style={{ "--notice-duration": `${motion.duration}s` } as CSSProperties}>
          {[false, true].map((duplicate) => (
            <div className="home-notice-copy" key={String(duplicate)} aria-hidden={duplicate ? true : undefined}>
              {Array.from({ length: motion.copies }, (_, index) => (
                <div className="home-notice-unit" key={index} ref={!duplicate && index === 0 ? unitRef : undefined} aria-hidden={index > 0 ? true : undefined}>
                  <span className="home-notice-text">{message}</span>
                  <span className="home-notice-separator" aria-hidden="true">•</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button className="home-notice-toggle" type="button" aria-label={paused ? "Resume notice scrolling" : "Pause notice scrolling"} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
      </button>
    </section>
  );
}
