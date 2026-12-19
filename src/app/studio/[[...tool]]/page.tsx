/**
 * Sanity Studio, the website's admin panel, at /studio.
 *
 * Staff only: Sanity shows a sign-in screen, and only people invited to the project can edit.
 * The site chrome (navigation, footer, smooth scrolling, cursor) is switched off on this route
 * by ChromeGate in the root layout.
 */
import type { Metadata, Viewport } from "next";
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export const metadata: Metadata = {
  title: "Admin",
  referrer: "same-origin",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export default function StudioPage() {
  return <NextStudio config={config} />;
}
