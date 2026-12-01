import Image from "next/image";
import { useTranslations } from "next-intl";
import SmartLink from "@/components/v2/SmartLink";
import Container from "@/components/v2/Container";
import LanguageSwitcher from "./LanguageSwitcher";

const COLUMNS: { title: string; links: { key: string; href: string }[] }[] = [
  {
    title: "products",
    links: [
      { key: "platform", href: "/product-overview" },
      { key: "use", href: "/use" },
      { key: "pricing", href: "/pricing" },
      { key: "engage", href: "/enterprise" },
    ],
  },
  {
    title: "industries",
    links: [
      { key: "manufacturing", href: "/industry/manufacturing" },
      { key: "energy", href: "/industry/energy" },
      { key: "aerospace", href: "/industry/aerospace" },
      { key: "defense", href: "/industry/defense" },
      { key: "agriculture", href: "/industry/agriculture" },
      { key: "recycling", href: "/industry/waste-management" },
    ],
  },
  {
    title: "resources",
    links: [
      { key: "documentation", href: "https://documentation.picsellia.com" },
      { key: "blog", href: "/blog" },
      { key: "trust", href: "/security" },
      { key: "vsCvat", href: "/compare/cvat" },
      { key: "vsEncord", href: "/compare/encord" },
      { key: "vsRoboflow", href: "/compare/roboflow" },
      { key: "vsLabelbox", href: "/compare/labelbox" },
    ],
  },
  {
    title: "company",
    links: [
      { key: "about", href: "/about-us" },
      { key: "customers", href: "/use-cases" },
      { key: "careers", href: "/about-us" },
      { key: "contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  const t = useTranslations("v2_common");
  return (
    <footer className="border-t border-ink-line bg-ink-800 text-grey-400">
      <Container className="flex flex-col gap-14 pt-16 pb-10 md:pt-[72px]">
        <div className="grid grid-cols-2 gap-10 md:flex md:flex-wrap md:justify-between md:gap-12">
          <div className="col-span-2 flex flex-col gap-4 md:flex-[1_1_260px]">
            <Image src="/v2/img/picsellia-2.svg" alt={t("logoAlt")} width={116} height={26} className="block h-[26px] w-auto self-start" />
            <span className="max-w-[280px] text-sm leading-[1.6]">{t("footer.tagline")}</span>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-3 text-sm md:flex-[0_1_160px]">
              <span className="text-white">{t(`footer.${col.title}`)}</span>
              {col.links.map((l) => (
                <SmartLink key={l.key} href={l.href} newTab={false} className="text-grey-400 transition-colors hover:text-white">
                  {t(`footer.${l.key}`)}
                </SmartLink>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-4 border-t border-ink-line pt-6 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <span className="flex flex-wrap items-center gap-5">
            <span>{t("footer.copyright")}</span>
            <SmartLink href="/privacy" className="hover:text-white">
              {t("footer.privacy")}
            </SmartLink>
            <SmartLink href="/cookies" className="hover:text-white">
              {t("footer.cookies")}
            </SmartLink>
            <span className="-ml-2.5 [&_button]:text-grey-400 [&_button:hover]:text-white">
              <LanguageSwitcher />
            </span>
          </span>
          <span>{t("footer.legal")}</span>
        </div>
      </Container>
    </footer>
  );
}
