"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BellRing,
  BookOpen,
  BriefcaseBusiness,
  ChartColumn,
  ChevronDown,
  FileText,
  IdCard,
  Landmark,
  LayoutDashboard,
  Menu,
  MessageSquareWarning,
  Scale,
  Siren,
  Wallet,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/ServiceIcon";
import { services } from "@/lib/services";
import { contact, links, mainNav, platforms } from "@/lib/site";
import { cn, isFile } from "@/lib/utils";
import { linkName } from "@/lib/link-names";
import { getLenis } from "@/components/motion/SmoothScroll";

const investorMenu = [
  { label: "Investor charter", text: "Rights, timelines, dos & don’ts", href: "/investor-charter", icon: Scale },
  { label: "Investor complaints", text: "Monthly reports since 2023", href: "/investor-complaints", icon: ChartColumn },
  { label: "Filing a complaint", text: "Procedure and status", href: "/grievance-redressal", icon: MessageSquareWarning },
  { label: "Advisory for investors", text: "Eight points to know", href: "/advisory", icon: BookOpen },
  { label: "Notices", text: "Important client information", href: "/notices", icon: BellRing },
  { label: "KYC validation", text: "Verify details with your KRA", href: "/kyc-validation", icon: IdCard },
  { label: "Client bank accounts", text: "The only accounts to pay us", href: "/client-bank-accounts", icon: Landmark },
  { label: "Links & downloads", text: "Forms, policies, regulator links", href: "/links", icon: FileText },
];

/** Short labels for the trading platforms list; each is part of the platform link's canonical name. */
const platformLabel: Record<string, string> = {
  web: "Web trading",
  ios: "iOS app",
  android: "Android app",
  exe: "Exe Based",
  call: "Call 011-23350670",
};

const loginMenu = [
  { label: "Web trading", text: "Trade and invest via our website", href: links.webTrade, icon: ChartColumn },
  { label: "Back office access", text: "Financial statements, scrip reports, demat holdings", href: links.backOffice, icon: LayoutDashboard },
  { label: "Fund transfer", text: "Transfer funds to your trading account", href: links.fundTransfer, icon: Wallet },
];

/** Label that rolls up on hover, with an aria-hidden copy rolling in from below. */
function Roll({ text }: { text: string }) {
  return (
    <span className="roll">
      <span>{text}</span>
      <span aria-hidden="true">{text}</span>
    </span>
  );
}

type MenuKey = "services" | "investor" | "login";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menu, setMenu] = useState<MenuKey | null>(null);
  const [panelTop, setPanelTop] = useState(72);
  const baseId = useId();
  const mobileId = useId();
  const navRef = useRef<HTMLElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pointerType = useRef("");
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setMenu(null);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
      setMenu(null);
    };
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [mobileOpen]);

  // Lock page scroll (native and smooth scrolling), keep the panel below the header, and move focus into it while open.
  useEffect(() => {
    if (!mobileOpen) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    getLenis()?.stop();
    mobilePanelRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    const place = () => setPanelTop(navRef.current?.getBoundingClientRect().bottom ?? 72);
    window.addEventListener("resize", place);
    return () => {
      html.style.overflow = prev;
      getLenis()?.start();
      window.removeEventListener("resize", place);
    };
  }, [mobileOpen]);

  const openMenu = useCallback((key: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenu(key);
  }, []);
  const scheduleClose = useCallback(() => {
    closeTimer.current = setTimeout(() => setMenu(null), 160);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const linkClass = (href: string) =>
    cn(
      "relative flex h-[4.5rem] items-center whitespace-nowrap px-2.5 text-[0.875rem] xl:px-3 font-medium transition-colors",
      "after:absolute after:inset-x-2.5 xl:after:inset-x-3 after:bottom-0 after:h-[3px] after:origin-left after:rounded-t-full after:bg-fe-blue after:transition-transform after:duration-300",
      isActive(href) ? "text-fe-blue after:scale-x-100" : "text-ink/80 hover:text-fe-blue after:scale-x-0 hover:after:scale-x-100",
    );

  const dropdown = (key: MenuKey, href: string, label: string, panel: ReactNode, width: string) => {
    const id = `${baseId}-${key}`;
    const open = menu === key;
    return (
      <li
        key={href}
        className="relative flex items-center"
        onMouseEnter={() => openMenu(key)}
        onMouseLeave={scheduleClose}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setMenu((m) => (m === key ? null : m));
        }}
      >
        <Link href={href} aria-label={linkName(href) ?? label} aria-current={isActive(href) ? "page" : undefined} className={cn(linkClass(href), "pr-1")}>
          <Roll text={label} />
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label={`Show ${label} menu`}
          onPointerDown={(e) => {
            pointerType.current = e.pointerType;
          }}
          onClick={() => {
            // Mouse users already opened it on hover, so a click should not close it again.
            if (pointerType.current === "mouse") openMenu(key);
            else setMenu((m) => (m === key ? null : key));
            pointerType.current = "";
          }}
          className="grid size-7 cursor-pointer place-items-center rounded-full text-muted hover:bg-fe-blue-50 hover:text-fe-blue"
        >
          <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
        </button>
        <div
          id={id}
          className={cn(
            "absolute left-1/2 top-full -translate-x-1/2 pt-2 transition-[opacity,visibility,translate] duration-200",
            width,
            open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
          )}
        >
          <div className="rounded-2xl border border-line bg-white p-3 shadow-[0_24px_60px_-20px_rgba(15,28,43,0.28)]">{panel}</div>
        </div>
      </li>
    );
  };

  const servicesPanel = (
    <div className="grid grid-cols-[1fr_1fr_13rem] gap-2">
      <ul className="col-span-2 grid grid-cols-2 gap-1">
        {services.map((s) => (
          <li key={s.id}>
            <Link
              aria-label={s.title}
              href={s.id === "pms" ? "/pms" : `/services/${s.id}`}
              onClick={() => setMenu(null)}
              className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-sky"
            >
              <IconTile icon={s.icon} size="sm" className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105" />
              <span>
                <span className="block text-[0.875rem] font-medium leading-snug text-ink group-hover:text-fe-blue">{s.title}</span>
                <span className="mt-0.5 block text-[0.75rem] leading-snug text-muted">{s.short}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="rounded-xl bg-sky p-4">
        <p className="text-[0.75rem] font-semibold text-muted">Trading platforms</p>
        <ul className="mt-2 space-y-0.5">
          {platforms.map((p) => {
            const newTab = p.href.startsWith("http") || isFile(p.href);
            return (
            <li key={p.id}>
              <a
                href={p.href}
                aria-label={`${linkName(p.href) ?? p.name}${newTab ? " (opens in a new tab)" : ""}`}
                {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex items-center justify-between rounded-lg px-2 py-1.5 text-[0.8125rem] text-body hover:bg-white hover:text-fe-blue"
              >
                {platformLabel[p.id]}
                <ArrowUpRight aria-hidden="true" className="size-3.5 opacity-50" />
                {newTab && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
            );
          })}
        </ul>
        <div className="mt-3 grid gap-1.5">
          <Link
            href="/start-investing"
            onClick={() => setMenu(null)}
            className="block rounded-lg bg-fe-blue px-3 py-2 text-center text-[0.8125rem] font-medium text-white hover:bg-fe-blue-dark"
          >
            Start investing
          </Link>
          <a
            href={links.fundTransfer}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-2 text-center text-[0.8125rem] font-medium text-fe-blue ring-1 ring-fe-blue-200 hover:bg-fe-blue-50"
          >
            <Wallet aria-hidden="true" className="size-3.5" /> Fund transfer<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={links.backOffice}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-2 text-center text-[0.8125rem] font-medium text-fe-blue ring-1 ring-fe-blue-200 hover:bg-fe-blue-50"
          >
            <LayoutDashboard aria-hidden="true" className="size-3.5" /> Back office access<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link
            href="/services"
            onClick={() => setMenu(null)}
            className="block rounded-lg bg-white px-3 py-2 text-center text-[0.8125rem] font-medium text-fe-blue ring-1 ring-fe-blue-200 hover:bg-fe-blue-50"
          >
            Products &amp; Services
          </Link>
        </div>
      </div>
    </div>
  );

  const investorPanel = (
    <div className="grid grid-cols-[1fr_13rem] gap-2">
      <ul className="grid grid-cols-2 gap-0.5">
        {investorMenu.map((m) => (
          <li key={m.href}>
            <Link href={m.href} aria-label={m.label} onClick={() => setMenu(null)} className="group flex items-center gap-3 rounded-xl p-2.5 hover:bg-sky">
              <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg bg-fe-blue-50 text-fe-blue">
                <m.icon className="size-[1.05rem]" strokeWidth={1.75} />
              </span>
              <span>
                <span className="block text-[0.875rem] font-medium leading-snug text-ink group-hover:text-fe-blue">{m.label}</span>
                <span className="block text-[0.75rem] leading-snug text-muted">{m.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-2 rounded-xl bg-sky p-4">
        <Link href="/investor-information" onClick={() => setMenu(null)} className="mb-2 block rounded-lg bg-fe-blue px-3 py-2 text-center text-[0.8125rem] font-medium text-white hover:bg-fe-blue-dark">
          Investor Information
        </Link>
        <a href={links.backOffice} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[0.8125rem] font-medium text-ink hover:text-fe-blue">
          <LayoutDashboard aria-hidden="true" className="size-4 text-fe-blue" /> Back office access<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <p className="text-[0.75rem] font-semibold text-muted">Need to escalate?</p>
        <Link href="/contact#escalation" onClick={() => setMenu(null)} className="flex items-center gap-2 text-[0.8125rem] font-medium text-ink hover:text-fe-blue">
          <Siren aria-hidden="true" className="size-4 text-fe-blue" /> Escalation matrix
        </Link>
        <Link href="/pms" onClick={() => setMenu(null)} className="flex items-center gap-2 text-[0.8125rem] font-medium text-ink hover:text-fe-blue">
          <BriefcaseBusiness aria-hidden="true" className="size-4 text-fe-blue" /> Portfolio Management Services
        </Link>
        <a href={links.scores} target="_blank" rel="noopener noreferrer" aria-label={`${linkName(links.scores)} (opens in a new tab)`} className="flex items-center gap-2 text-[0.8125rem] font-medium text-ink hover:text-fe-blue">
          <Landmark aria-hidden="true" className="size-4 text-fe-blue" /> SEBI SCORES<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a href={links.odr} target="_blank" rel="noopener noreferrer" aria-label={`${linkName(links.odr)} (opens in a new tab)`} className="flex items-center gap-2 text-[0.8125rem] font-medium text-ink hover:text-fe-blue">
          <Scale aria-hidden="true" className="size-4 text-fe-blue" /> SMART ODR<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[box-shadow,border-color] duration-300",
        scrolled ? "border-line shadow-[0_6px_24px_-16px_rgba(15,28,43,0.25)]" : "border-transparent",
      )}
    >
      {/* Frosted background on its own layer: a backdrop-filter on <header> itself would trap the fixed mobile panel inside the header. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-white/95 backdrop-blur-md" />
      <nav ref={navRef} aria-label="Primary" className="container-fe flex h-[4.5rem] items-center justify-between gap-3 xl:gap-6">
        <Logo />

        <ul className="hidden items-center lg:flex">
          {mainNav.map((item) =>
            item.href === "/services"
              ? dropdown("services", item.href, item.label, servicesPanel, "w-[min(56rem,calc(100vw-4rem))]")
              : item.href === "/investor-information"
                ? dropdown("investor", item.href, item.label, investorPanel, "w-[min(46rem,calc(100vw-4rem))]")
                : (
                  <li key={item.href} className={item.href === "/" ? "hidden xl:block" : undefined}>
                    <Link href={item.href} aria-label={linkName(item.href) ?? item.label} aria-current={isActive(item.href) ? "page" : undefined} className={linkClass(item.href)}>
                      <Roll text={item.label} />
                    </Link>
                  </li>
                ),
          )}
        </ul>

        <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-2.5">
          <div
            className="relative"
            onMouseEnter={() => openMenu("login")}
            onMouseLeave={scheduleClose}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setMenu((m) => (m === "login" ? null : m));
            }}
          >
            <button
              type="button"
              aria-expanded={menu === "login"}
              aria-controls={`${baseId}-login`}
              onPointerDown={(e) => {
                pointerType.current = e.pointerType;
              }}
              onClick={() => {
                if (pointerType.current === "mouse") openMenu("login");
                else setMenu((m) => (m === "login" ? null : "login"));
                pointerType.current = "";
              }}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-fe-blue/60 bg-white pl-5 pr-3.5 text-[0.875rem] font-medium text-fe-blue transition-colors hover:border-fe-blue hover:bg-fe-blue-50"
            >
              Log in
              <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-300", menu === "login" && "rotate-180")} />
            </button>
            <div
              id={`${baseId}-login`}
              className={cn(
                "absolute right-0 top-full w-72 pt-2 transition-[opacity,visibility,translate] duration-200",
                menu === "login" ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
              )}
            >
              <ul className="rounded-2xl border border-line bg-white p-2 shadow-[0_24px_60px_-20px_rgba(15,28,43,0.28)]">
                {loginMenu.map((m) => (
                  <li key={m.href}>
                    <a
                      href={m.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${linkName(m.href) ?? m.label} (opens in a new tab)`}
                      onClick={() => setMenu(null)}
                      className="group flex items-center gap-3 rounded-xl p-2.5 hover:bg-sky"
                    >
                      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg bg-fe-blue-50 text-fe-blue">
                        <m.icon className="size-[1.05rem]" strokeWidth={1.75} />
                      </span>
                      <span className="flex-1">
                        <span className="block text-[0.875rem] font-medium leading-snug text-ink group-hover:text-fe-blue">{m.label}</span>
                        <span className="block text-[0.75rem] leading-snug text-muted">{m.text}</span>
                      </span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5 text-muted" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ButtonLink href={links.openAccount} icon="none" className="min-h-10 !px-5 xl:!px-6">
            Open an account
          </ButtonLink>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="grid size-11 cursor-pointer place-items-center rounded-full border border-line text-ink lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls={mobileId}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => {
            if (!mobileOpen) setPanelTop(navRef.current?.getBoundingClientRect().bottom ?? 72);
            setMobileOpen(!mobileOpen);
          }}
        >
          {mobileOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>
      </nav>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-[-1px] h-[2px]">
        <div ref={progressRef} className="h-full origin-left bg-gradient-to-r from-fe-blue to-fe-green" style={{ transform: "scaleX(0)" }} />
      </div>

      {/* Mobile panel */}
      <div
        id={mobileId}
        ref={mobilePanelRef}
        className={cn(
          "fixed inset-x-0 bottom-0 overflow-y-auto overscroll-contain border-t border-line bg-white duration-200 lg:hidden",
          // Visible instantly on open (so focus can move in); fade out before hiding on close.
          mobileOpen ? "visible opacity-100 transition-opacity" : "invisible opacity-0 transition-[opacity,visibility]",
        )}
        style={{ top: panelTop }}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        data-lenis-prevent
      >
        <div className="container-fe flex min-h-full flex-col py-5">
          <ul className="space-y-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-label={linkName(item.href) ?? item.label}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3 text-[1.0625rem] font-medium",
                    isActive(item.href) ? "bg-fe-blue-50 text-fe-blue" : "text-ink hover:bg-mist",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 px-4 text-[0.75rem] font-semibold text-muted">Products &amp; services</p>
          <ul className="mt-2 grid grid-cols-2 gap-2">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={s.id === "pms" ? "/pms" : `/services/${s.id}`} className="flex h-full items-center gap-2.5 rounded-xl border border-line p-2.5 text-[0.8125rem] leading-snug text-ink">
                  <IconTile icon={s.icon} size="sm" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 px-4 text-[0.75rem] font-semibold text-muted">For investors</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 px-1">
            {investorMenu.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className="flex items-center gap-2 rounded-lg px-3 py-2 text-[0.8125rem] text-ink hover:bg-mist">
                  <m.icon aria-hidden="true" className="size-4 shrink-0 text-fe-blue" strokeWidth={1.75} />
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-2.5 pt-8">
            <ButtonLink href={links.openAccount} icon="none">
              Open an account
            </ButtonLink>
            <ButtonLink href={links.webTrade} variant="secondary" icon="none">
              Log in to web trading
            </ButtonLink>
            <div className="grid grid-cols-2 gap-2.5">
              <ButtonLink href={links.fundTransfer} variant="secondary" icon="none" className="!px-3">
                <Wallet aria-hidden="true" className="size-4" /> Fund transfer
              </ButtonLink>
              <ButtonLink href={links.backOffice} variant="secondary" icon="none" className="!px-3">
                <LayoutDashboard aria-hidden="true" className="size-4" /> Back office
              </ButtonLink>
            </div>
            <a href={contact.mobileHref} className="num py-2 text-center text-sm text-body">
              Call {contact.mobile}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
