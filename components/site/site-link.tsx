"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";
import { resolveDocumentHref } from "@/lib/legacy-documents";

export function SiteLink({ href, onMouseEnter, onFocus, onTouchStart, ...props }: ComponentProps<"a">) {
  if (href) href = resolveDocumentHref(href);
  const [intent, setIntent] = useState(false);
  const internal = href?.startsWith("/") && !href.startsWith("//") &&
    !/^\/(api|uploads|images|brand|_next)(\/|$)/.test(href) &&
    !/\.[a-z0-9]{2,5}(?:[?#]|$)/i.test(href);
  if (!internal || props.download != null || (props.target && props.target !== "_self")) {
    return <a href={href} onMouseEnter={onMouseEnter} onFocus={onFocus} onTouchStart={onTouchStart} {...props} />;
  }
  // Preload visible public loading shells, then the full destination on intent.
  // Transactional pages always fetch when opened so stock/session data is fresh.
  const canPrefetch = !/^\/(admin|user|store|product|login|partner-login|register|donate|reset-password|verify-email)(\/|[?#]|$)/.test(href!);
  // Next uses slash-free routes by default. Skip an extra redirect per click,
  // preserving query strings and section anchors.
  const destination = href!.replace(/\/(?=[?#]|$)/, "") || "/";
  return <Link
    {...props}
    href={destination.startsWith("/") ? destination : `/${destination}`}
    prefetch={canPrefetch ? (intent ? true : null) : false}
    onMouseEnter={(event) => { onMouseEnter?.(event); if (!event.defaultPrevented) setIntent(true); }}
    onFocus={(event) => { onFocus?.(event); if (!event.defaultPrevented) setIntent(true); }}
    onTouchStart={(event) => { onTouchStart?.(event); if (!event.defaultPrevented) setIntent(true); }}
  />;
}
