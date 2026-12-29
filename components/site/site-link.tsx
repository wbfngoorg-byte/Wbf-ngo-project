"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

export function SiteLink({ href, onMouseEnter, onFocus, onTouchStart, ...props }: ComponentProps<"a">) {
  const [intent, setIntent] = useState(false);
  const internal = href?.startsWith("/") && !href.startsWith("//") &&
    !/^\/(api|uploads|images|brand|_next)(\/|$)/.test(href) &&
    !/\.[a-z0-9]{2,5}(?:[?#]|$)/i.test(href);
  if (!internal || props.download != null || (props.target && props.target !== "_self")) {
    return <a href={href} onMouseEnter={onMouseEnter} onFocus={onFocus} onTouchStart={onTouchStart} {...props} />;
  }
  // Prefetch likely destinations only, rather than every menu/footer link.
  // Transactional pages always fetch when opened so stock/session data is fresh.
  const canPrefetch = !/^\/(admin|user|store|product|login|partner-login|register|donate|reset-password|verify-email)(\/|[?#]|$)/.test(href!);
  return <Link
    {...props}
    href={href!}
    prefetch={canPrefetch && intent}
    onMouseEnter={(event) => { onMouseEnter?.(event); if (!event.defaultPrevented) setIntent(true); }}
    onFocus={(event) => { onFocus?.(event); if (!event.defaultPrevented) setIntent(true); }}
    onTouchStart={(event) => { onTouchStart?.(event); if (!event.defaultPrevented) setIntent(true); }}
  />;
}
