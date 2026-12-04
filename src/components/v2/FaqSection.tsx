import Container from "./Container";
import { JsonLd, faqJsonLd } from "@/lib/json-ld";
import { cx } from "./cx";

/**
 * FAQ in the v2 design: title left, <details> accordion right (no JS).
 * Emits FAQPage JSON-LD from the same data unless jsonLd={false}.
 */
export default function FaqSection({
  title,
  faqs,
  locale,
  jsonLd = true,
  tone = "light",
  id,
  className,
}: {
  title: string;
  faqs: { question: string; answer: string }[];
  locale?: string;
  jsonLd?: boolean;
  tone?: "light" | "lightAlt";
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={cx(tone === "lightAlt" ? "bg-paper-100" : "bg-paper", "text-ink-800", className)}>
      {jsonLd && <JsonLd data={faqJsonLd(faqs, locale)} />}
      <Container className="flex flex-col gap-10 py-20 md:py-28 lg:flex-row lg:gap-20">
        <div className="lg:flex-[1_1_300px]">
          <h2 className="m-0 text-[30px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[40px]">{title}</h2>
        </div>
        <div className="min-w-0 border-b border-grey-300 lg:flex-[2_1_620px]">
          {faqs.map((f) => (
            <details key={f.question} className="group border-t border-grey-300 py-[22px]">
              <summary className="flex cursor-pointer list-none justify-between gap-6 text-lg font-semibold text-ink-800 md:text-xl [&::-webkit-details-marker]:hidden">
                {f.question}
                <span aria-hidden="true" className="flex-none font-normal text-grey-500 group-open:rotate-45 motion-safe:transition-transform">
                  +
                </span>
              </summary>
              <p className="m-0 mt-3.5 max-w-[820px] text-base leading-[1.6] text-grey-600 md:text-[17px]">{f.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
