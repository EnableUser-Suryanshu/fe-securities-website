"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Leaves out the site chrome (navigation, footer, preloader, smooth scrolling, cursor, widgets)
 * on /studio. The Studio is a full-screen app with its own header and scrolling; smooth scrolling
 * in particular would take over its scroll panes.
 *
 * Every public route is static, so the pathname is known while prerendering and the chrome is in
 * the HTML as before. On /studio the path is not known until the request, so the hook suspends and
 * the Suspense boundary around this gate renders nothing there.
 */
export function ChromeGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return pathname?.startsWith("/studio") ? null : children;
}
