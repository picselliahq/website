"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Logo from "@/components/v2/Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { trackEvent } from "@/lib/track";
import { cx } from "@/components/v2/cx";

/*
 * Site navigation (website v2).
 *
 * The nav is absolutely positioned over the top of every page, with a
 * transparent background, so it always sits inside the page hero exactly as
 * in the design. Every hero must therefore reserve the nav height with the
 * `pt-nav` utility (HeroSplit, HeroFullBleed and HeroTitleBand already do).
 *
 * Light or dark: derived from the pathname with DARK_HERO_PATHS below, built
 * from the top section of each handoff page. Dark = white logo and light
 * links over a dark hero. Every other route (including legacy pages) gets
 * the light variant. A page that changes its hero tone must update this list.
 */
const DARK_HERO_PATHS = new Set<string>([
  "/", // home
  "/product-overview", // platform
  "/use/logistics",
  "/use/automotive",
  "/enterprise", // how we engage
  "/datalake",
  "/labeling-tool",
  "/ai-factory",
  "/reliability-engine",
  "/developers",
  "/thank-you",
  "/about-us", // company
  "/use-cases", // customers
  "/industry/manufacturing",
  "/industry/waste-management",
  "/industry/energy",
  "/industry/aerospace",
  "/industry/defense",
  "/blog/category/[slug]",
]);

// Feature detail pages listed under the Platform item (desktop dropdown,
// nested list in the mobile menu).
const DEV_GROUPS = [
  {
    key: "groupData",
    links: [
      { key: "datalake", href: "/datalake" },
      { key: "datasets", href: "/dataset-management" },
      { key: "labeling", href: "/labeling-tool" },
    ],
  },
  {
    key: "groupModels",
    links: [
      { key: "aiFactory", href: "/ai-factory" },
      { key: "reliability", href: "/reliability-engine" },
    ],
  },
] as const;
const DEV_LINKS: readonly (typeof DEV_GROUPS)[number]["links"][number][] = [...DEV_GROUPS[0].links, ...DEV_GROUPS[1].links];
const DOCS_URL = "https://documentation.picsellia.com";

// Developer resources listed under the Developers item.
const DEVELOPER_LINKS = [
  { key: "devOverview", href: "/developers" },
  { key: "dataModel", href: "/data-model" },
  { key: "freeTierShort", href: "/trial" },
] as const;

// Industry pages and customer case studies listed under the Solutions item.
const SOLUTION_GROUPS = [
  {
    key: "groupIndustries",
    links: [
      { key: "manufacturing", href: "/industry/manufacturing", img: "/v2/img/manufacturing-pcb-assets-grid-hero.webp" },
      { key: "energy", href: "/industry/energy", img: "/v2/img/energy-wind-turbine-damage-hero.webp" },
      { key: "aerospace", href: "/industry/aerospace", img: "/v2/img/aerospace-aircraft-assets-grid-hero.webp" },
      { key: "defense", href: "/industry/defense", img: "/v2/img/d_aerial.webp" },
      { key: "agriculture", href: "/industry/agriculture", img: "/v2/img/ag_story.webp" },
      { key: "recycling", href: "/industry/waste-management", img: "/v2/img/waste-detection-dataset-canvas-hero.webp" },
    ],
  },
  {
    key: "groupCases",
    links: [
      { key: "casePellenc", href: "/use-cases/pellencst", story: "pellenc", logo: "pellenc-st", logoW: 88 },
      { key: "caseAltaroad", href: "/use-cases/altaroad", story: "altaroad", logo: "altaroad", logoW: 92 },
      { key: "caseFicha", href: "/use-cases/ficha", story: "ficha", logo: "ficha", logoW: 64 },
      { key: "caseSgs", href: "/use-cases/sgs", story: "sgs", logo: "sgs", logoW: 44 },
    ],
  },
] as const;

// Content listed under the Resources item.
const RESOURCE_LINKS = [
  { key: "blog", href: "/blog" },
  { key: "compare", href: "/compare" },
] as const;

// Company pages listed under the Company item.
const COMPANY_LINKS = [
  { key: "about", href: "/about-us" },
  { key: "engage", href: "/enterprise" },
  { key: "trust", href: "/security" },
  { key: "contact", href: "/contact" },
] as const;

type SmallMenuLink = {
  key: string;
  href: (typeof DEVELOPER_LINKS)[number]["href"] | (typeof RESOURCE_LINKS)[number]["href"] | (typeof COMPANY_LINKS)[number]["href"];
};
const SMALL_MENUS: Partial<Record<string, { links: readonly SmallMenuLink[]; docs: boolean; mobileSkip?: string }>> = {
  developers: { links: DEVELOPER_LINKS, docs: true, mobileSkip: "devOverview" },
  resources: { links: RESOURCE_LINKS, docs: false, mobileSkip: "blog" },
  company: { links: COMPANY_LINKS, docs: false, mobileSkip: "about" },
};

function isDarkHero(pathname: string) {
  return DARK_HERO_PATHS.has(pathname) || /^\/blog\/category\//.test(pathname);
}

const PLATFORM_PATHS = [
  "/product-overview",
  "/data-engine",
  "/datalake",
  "/dataset-management",
  "/labeling-tool",
  "/ai-factory",
  "/reliability-engine",
];

type ItemKey = "platform" | "use" | "solutions" | "engage" | "pricing" | "developers" | "resources" | "company";

const ITEMS: { key: ItemKey; href: "/product-overview" | "/use" | "/use-cases" | "/enterprise" | "/pricing" | "/developers" | "/blog" | "/about-us"; match: (p: string) => boolean }[] = [
  { key: "platform", href: "/product-overview", match: (p) => PLATFORM_PATHS.includes(p) },
  { key: "developers", href: "/developers", match: (p) => p === "/developers" || p === "/trial" || p === "/data-model" },
  { key: "use", href: "/use", match: (p) => p === "/use" || p.startsWith("/use/") },
  { key: "solutions", href: "/use-cases", match: (p) => p.startsWith("/industry/") || p.startsWith("/use-cases") },
  {
    key: "resources",
    href: "/blog",
    match: (p) => p.startsWith("/blog") || p.startsWith("/compare"),
  },
  { key: "pricing", href: "/pricing", match: (p) => p === "/pricing" },
  { key: "company", href: "/about-us", match: (p) => p === "/about-us" || p === "/enterprise" || p === "/security" },
];

export default function Navigation() {
  const t = useTranslations("v2_common");
  const tcu = useTranslations("v2_customers");
  const pathname = usePathname();
  // The menu remembers the path it was opened on, so it closes on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean) => setOpenOn(v ? pathname : null);
  // Desktop dropdowns open on hover/focus. After a click inside one, keep it
  // closed until the pointer leaves, so it does not linger on the new page.
  const [dismissed, setDismissed] = useState<string | null>(null);
  const groupProps = (key: string) => ({
    onClickCapture: () => {
      (document.activeElement as HTMLElement | null)?.blur();
      setDismissed(key);
    },
    onMouseLeave: () => setDismissed((d) => (d === key ? null : d)),
  });

  const dark = isDarkHero(pathname);
  const onUse = pathname === "/use" || pathname.startsWith("/use/");

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const ctaLabel = onUse ? t("nav.ctaDiagnostic") : t("nav.ctaTalk");
  const ctaHref = onUse ? { pathname: "/contact" as const, query: { topic: "use" } } : ("/contact" as const);
  const onCta = () =>
    trackEvent(onUse ? "cta_book_diagnostic" : "cta_talk_to_engineer", { page: pathname, section: "nav" });

  const linkBase = dark ? "text-grey-300 hover:text-white" : "text-grey-600 hover:text-ink-800";
  const linkActive = dark ? "text-white border-b border-white pb-1" : "text-ink-800 border-b border-ink-800 pb-1";

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <nav
        aria-label={t("nav.ariaLabel")}
        className="mx-auto flex max-w-site items-center justify-between gap-6 px-5 py-5 md:px-10 lg:py-6"
      >
        <Link href="/" className="flex items-center" aria-label={t("logoAlt")}>
          <Image
            src={dark ? "/v2/img/picsellia-2.svg" : "/v2/img/picsellia.svg"}
            alt={t("logoAlt")}
            width={125}
            height={28}
            priority
            className="block h-6 w-auto lg:h-7"
          />
        </Link>

        <div className="hidden items-center gap-5 whitespace-nowrap text-[14px] lg:flex xl:gap-8 xl:text-[15px]">
          {ITEMS.map((it) => {
            const active = it.match(pathname);
            const link = (
              <Link
                key={it.key}
                href={it.href}
                aria-current={active ? "page" : undefined}
                className={cx("transition-colors motion-reduce:transition-none", active ? linkActive : linkBase)}
              >
                {t(`nav.${it.key}`)}
              </Link>
            );
            const small = SMALL_MENUS[it.key];
            if (small) {
              return (
                <div key={it.key} {...groupProps(it.key)} className="group relative -mb-10 flex pb-10">
                  {link}
                  <div className={cx("invisible absolute left-1/2 top-full z-50 -translate-x-1/2 opacity-0 transition-[opacity,visibility] delay-100 duration-200 motion-reduce:transition-none group-hover:visible group-hover:opacity-100 group-hover:delay-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:delay-0", dismissed === it.key && "!invisible !opacity-0")}>
                    <ul className="w-[320px] whitespace-normal rounded-[10px] border border-paper-line bg-paper p-2 text-ink-800 shadow-[0_30px_60px_-30px_rgba(10,10,10,0.3)]">
                      {small.links.map((d) => {
                        const on = pathname === d.href;
                        return (
                          <li key={d.key}>
                            <Link href={d.href} aria-current={on ? "page" : undefined} className="block rounded-[6px] px-4 py-3 hover:bg-paper-100">
                              <span className={cx("flex items-center gap-2 text-[15px]", on ? "font-semibold" : "font-medium")}>
                                {on && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />}
                                {t(`nav.devMenu.${d.key}`)}
                              </span>
                              <span className="mt-0.5 block text-[13px] text-grey-500">{t(`nav.devMenu.${d.key}Desc`)}</span>
                            </Link>
                          </li>
                        );
                      })}
                      {small.docs && (
                        <li className="mt-1 border-t border-paper-line pt-1">
                          <a href={DOCS_URL} target="_blank" rel="noopener noreferrer" className="block rounded-[6px] px-4 py-3 hover:bg-paper-100">
                            <span className="block text-[15px] font-medium">{t("nav.devMenu.docs")} ↗</span>
                            <span className="mt-0.5 block text-[13px] text-grey-500">{t("nav.devMenu.docsDesc")}</span>
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              );
            }
            if (it.key === "solutions") {
              const [industries, cases] = SOLUTION_GROUPS;
              return (
                <div key={it.key} {...groupProps(it.key)} className="group -mb-10 flex pb-10">
                  {link}
                  <div className={cx("invisible absolute inset-x-0 top-full z-50 opacity-0 transition-[opacity,visibility] delay-100 duration-200 motion-reduce:transition-none group-hover:visible group-hover:opacity-100 group-hover:delay-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:delay-0", dismissed === it.key && "!invisible !opacity-0")}>
                    <div className="whitespace-normal border-y border-paper-line bg-paper text-ink-800 shadow-[0_30px_60px_-30px_rgba(10,10,10,0.3)]">
                      <div className="mx-auto grid max-w-site grid-cols-[1.5fr_1.2fr] gap-8 px-10 py-10 xl:grid-cols-[0.8fr_1.7fr_1.35fr] xl:gap-10">
                        <div className="hidden flex-col gap-3 pr-2 xl:flex">
                          <p className="text-[28px] font-semibold leading-[1.05] tracking-[-0.02em]">{t("nav.solutions")}</p>
                          <p className="text-[15px] leading-relaxed text-grey-600">{t("nav.devMenu.solutionsIntro")}</p>
                          <Link href="/use-cases" className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink-800 underline decoration-accent decoration-2 underline-offset-[6px] hover:decoration-ink-800">
                            {t("nav.devMenu.allCases")} <span aria-hidden="true">→</span>
                          </Link>
                        </div>
                        <div className="xl:border-l xl:border-paper-line xl:pl-8">
                          <p className="mb-4 text-[13px] font-medium text-grey-500">{t(`nav.devMenu.${industries.key}`)}</p>
                          <ul className="grid grid-cols-3 gap-3">
                            {industries.links.map((d) => {
                              const on = pathname === d.href;
                              return (
                                <li key={d.key}>
                                  <Link href={d.href} aria-current={on ? "page" : undefined} className={cx("group/tile relative block aspect-[16/10] overflow-hidden rounded-[8px] bg-ink-900", on && "ring-2 ring-accent")}>
                                    <Image src={d.img} alt="" fill sizes="220px" className="object-cover opacity-80 transition-[transform,opacity] duration-300 motion-reduce:transition-none group-hover/tile:scale-[1.04] group-hover/tile:opacity-100" />
                                    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
                                    <span className="absolute inset-x-3 bottom-2.5 flex items-center gap-1.5 text-[13px] xl:text-[14px] font-semibold text-white">
                                      {on && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />}
                                      {t(`nav.devMenu.${d.key}`)}
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                        <div className="border-l border-paper-line pl-8">
                          <p className="mb-2 text-[13px] font-medium text-grey-500">{t(`nav.devMenu.${cases.key}`)}</p>
                          <ul className="flex flex-col">
                            {cases.links.map((d) => {
                              const on = pathname === d.href;
                              return (
                                <li key={d.key} className="border-b border-paper-line last:border-b-0">
                                  <Link href={d.href} aria-current={on ? "page" : undefined} className="group/case -mx-3 grid grid-cols-[96px_1fr_auto] items-center gap-5 rounded-[6px] px-3 py-3 hover:bg-paper-100">
                                    <span className="flex items-center">
                                      <Logo name={d.logo} width={d.logoW} />
                                    </span>
                                    <span className="min-w-0">
                                      <span className="block whitespace-nowrap text-[15px] font-semibold leading-tight">{tcu(`stories.${d.story}.metric`)}</span>
                                      <span className="mt-0.5 block truncate text-[12.5px] leading-snug text-grey-500">{tcu(`stories.${d.story}.label`)}</span>
                                    </span>
                                    <span aria-hidden="true" className="text-grey-400 transition-transform motion-reduce:transition-none group-hover/case:translate-x-0.5 group-hover/case:text-ink-800">→</span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }
            if (it.key !== "platform") return link;
            return (
              <div key={it.key} {...groupProps(it.key)} className="group -mb-10 flex pb-10">
                {link}
                <div className={cx("invisible absolute inset-x-0 top-full z-50 pt-0 opacity-0 transition-[opacity,visibility] delay-100 duration-200 motion-reduce:transition-none group-hover:delay-0 group-focus-within:delay-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100", dismissed === it.key && "!invisible !opacity-0")}>
                  <div className="whitespace-normal border-y border-paper-line bg-paper text-ink-800 shadow-[0_30px_60px_-30px_rgba(10,10,10,0.3)]">
                    <div className="mx-auto grid max-w-site grid-cols-[1.1fr_1fr_1fr_1.25fr] gap-10 px-10 py-10">
                      <div className="flex flex-col gap-3 pr-4">
                        <p className="text-[28px] font-semibold leading-[1.05] tracking-[-0.02em]">{t("nav.devMenu.title")}</p>
                        <p className="text-[15px] leading-relaxed text-grey-600">{t("nav.devMenu.intro")}</p>
                        <Link href="/product-overview" className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink-800 underline decoration-accent decoration-2 underline-offset-[6px] hover:decoration-ink-800">
                          {t("nav.devMenu.overview")} <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                      {DEV_GROUPS.map((g) => (
                        <div key={g.key} className="border-l border-paper-line pl-8">
                          <p className="mb-4 text-[13px] font-medium text-grey-500">{t(`nav.devMenu.${g.key}`)}</p>
                          <ul className="flex flex-col gap-4">
                            {g.links.map((d) => {
                              const on = pathname === d.href;
                              return (
                                <li key={d.key}>
                                  <Link href={d.href} aria-current={on ? "page" : undefined} className="group/item block">
                                    <span className={cx("flex items-center gap-2 text-[15px] font-medium", on && "text-ink-800")}>
                                      {on && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />}
                                      <span className="group-hover/item:underline group-hover/item:decoration-accent group-hover/item:decoration-2 group-hover/item:underline-offset-4">{t(`nav.devMenu.${d.key}`)}</span>
                                    </span>
                                    <span className="mt-0.5 block text-[13px] text-grey-500">{t(`nav.devMenu.${d.key}Desc`)}</span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                      <div className="flex flex-col justify-between gap-5 rounded-[10px] bg-ink-800 p-6 text-white">
                        <pre className="overflow-hidden font-mono text-[12.5px] leading-[1.7] text-grey-400">
                          <span className="text-grey-500">$</span> <span className="text-white">pip install picsellia</span>{"\n"}
                          <span className="text-use">from</span> picsellia <span className="text-use">import</span> Client{"\n"}
                          client = Client(){"\n"}
                          ds = client.get_datalake(){"\n"}
                        </pre>
                        <div className="flex flex-col gap-3">
                          <Link href="/trial" className="inline-flex min-h-11 items-center justify-between rounded-[6px] bg-accent px-4 text-[14px] font-semibold text-ink-800 transition-[filter] hover:brightness-[1.06]">
                            {t("nav.devMenu.freeTier")} <span aria-hidden="true">→</span>
                          </Link>
                          <a href={DOCS_URL} target="_blank" rel="noopener noreferrer" className="text-[14px] text-grey-300 hover:text-white">
                            {t("nav.devMenu.docs")} ↗
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <LanguageSwitcher tone={dark ? "dark" : "light"} className="hidden lg:inline-flex" />
          <Link
            href={ctaHref}
            onClick={onCta}
            className="hidden min-h-11 items-center whitespace-nowrap rounded-[6px] bg-accent px-4 text-[14px] xl:px-5 xl:text-[15px] font-semibold text-ink-800 transition-[filter,transform] hover:brightness-[1.06] motion-safe:hover:-translate-y-px sm:inline-flex"
          >
            {ctaLabel}
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t("nav.openMenu")}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={cx(
              "inline-flex size-11 items-center justify-center rounded-[6px] lg:hidden",
              dark ? "text-white hover:bg-white/10" : "text-ink-800 hover:bg-ink-800/5",
            )}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex flex-col bg-ink-900 text-white lg:hidden">
          <div className="flex items-center justify-between px-5 py-5">
            <Link href="/" aria-label={t("logoAlt")}>
              <Image src="/v2/img/picsellia-2.svg" alt={t("logoAlt")} width={107} height={24} className="block h-6 w-auto" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t("nav.closeMenu")}
              className="inline-flex size-11 items-center justify-center rounded-[6px] hover:bg-white/10"
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="flex flex-1 flex-col overflow-y-auto px-5 pb-8">
            {ITEMS.map((it) => {
              const active = it.match(pathname);
              const link = (
                <Link
                  key={it.key}
                  href={it.href}
                  aria-current={active ? "page" : undefined}
                  className={cx("border-b border-ink-line py-4 text-2xl font-semibold", active ? "text-accent" : "text-white")}
                >
                  {t(`nav.${it.key}`)}
                </Link>
              );
              const small = SMALL_MENUS[it.key];
              if (small) {
                return (
                  <div key={it.key} className="flex flex-col">
                    {link}
                    <ul className="flex flex-col border-b border-ink-line py-2 pl-4">
                      {small.links.filter((d) => d.key !== small.mobileSkip).map((d) => (
                        <li key={d.key}>
                          <Link href={d.href} className={cx("block py-2 text-base", pathname === d.href ? "text-accent" : "text-grey-300")}>
                            {t(`nav.devMenu.${d.key}`)}
                          </Link>
                        </li>
                      ))}
                      {small.docs && (
                        <li>
                          <a href={DOCS_URL} target="_blank" rel="noopener noreferrer" className="block py-2 text-base text-grey-300">
                            {t("nav.devMenu.docs")} ↗
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>
                );
              }
              if (it.key === "solutions") {
                return (
                  <div key={it.key} className="flex flex-col">
                    {link}
                    {SOLUTION_GROUPS.map((g) => (
                      <div key={g.key} className="border-b border-ink-line py-2 pl-4">
                        <p className="pt-2 text-[13px] text-grey-500">{t(`nav.devMenu.${g.key}`)}</p>
                        <ul className="flex flex-col">
                          {g.links.map((d) => (
                            <li key={d.key}>
                              <Link href={d.href} className={cx("block py-2 text-base", pathname === d.href ? "text-accent" : "text-grey-300")}>
                                {t(`nav.devMenu.${d.key}`)}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                );
              }
              if (it.key !== "platform") return link;
              return (
                <div key={it.key} className="flex flex-col">
                  {link}
                  <ul className="flex flex-col border-b border-ink-line py-2 pl-4">
                    {DEV_LINKS.map((d) => (
                      <li key={d.key}>
                        <Link href={d.href} className={cx("block py-2 text-base", pathname === d.href ? "text-accent" : "text-grey-300")}>
                          {t(`nav.devMenu.${d.key}`)}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <a href={DOCS_URL} target="_blank" rel="noopener noreferrer" className="block py-2 text-base text-grey-300">
                        {t("nav.devMenu.docs")} ↗
                      </a>
                    </li>
                  </ul>
                </div>
              );
            })}
            <LanguageSwitcher className="mt-8 self-start" />
            <Link
              href={ctaHref}
              onClick={onCta}
              className="mt-6 inline-flex min-h-[52px] items-center justify-center rounded-[6px] bg-accent px-6 text-base font-semibold text-ink-800"
            >
              {ctaLabel}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
