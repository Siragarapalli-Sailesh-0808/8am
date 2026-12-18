import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import {
  FEATURE_ICON_COMPONENTS,
  FEATURE_MODULES,
  type FeatureModule,
} from "@/lib/features";

type FeatureGroupsSectionProps = {
  sectionId?: string;
  eyebrow?: string;
  heading?: string;
  descriptions?: string[];
  items?: FeatureModule[];
  tags?: string[];
  linkModules?: boolean;
};

export default function FeatureGroupsSection({
  sectionId = "platform-features",
  eyebrow = "PLATFORM CAPABILITIES",
  heading = "Ten connected modules. One school platform.",
  descriptions = [
    "Manage ERP, finance, HR, transport, communication, CRM, learning, assessments, AI paper correction, and custom forms in one connected platform.",
    "Explore each module to see how its tools support everyday school operations.",
  ],
  items = FEATURE_MODULES,
  tags = ["Connected", "School-focused", "AI-assisted"],
  linkModules = true,
}: FeatureGroupsSectionProps) {
  return (
    <section
      id={sectionId}
      className="scroll-mt-14 border-t border-[#E8E2D3] bg-white py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
            {eyebrow}
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
            {heading}
          </h2>
          {descriptions.map((description, index) => (
            <p
              key={description}
              className={`text-sm leading-relaxed text-[#57534E] sm:text-base ${
                index === 0 ? "mt-4" : "mt-3"
              }`}
            >
              {description}
            </p>
          ))}
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#E8E2D3] bg-[#FBF8F1] px-3 py-1.5 text-xs font-semibold text-[#74652F]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((module) => {
            const Icon = FEATURE_ICON_COMPONENTS[module.icon];
            const cardContent = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF4D6] text-[#927000]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  {linkModules && (
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#927000] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  )}
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold text-[#222222] group-hover:text-[#927000]">
                  {module.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  {module.description}
                </p>
                <ul className="mt-4 space-y-2 border-t border-[#EEE8DC] pt-4">
                  {module.features.slice(0, 3).map((feature) => (
                    <li
                      key={feature.title}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#57534E]"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#927000]"
                      />
                      {feature.title}
                    </li>
                  ))}
                </ul>
                {linkModules && (
                  <span className="mt-5 inline-flex text-xs font-semibold text-[#927000]">
                    Explore {module.title}
                  </span>
                )}
              </>
            );
            const cardClassName =
              "group flex h-full flex-col rounded-2xl border border-[#E8E2D3] bg-white p-5 shadow-[0_8px_24px_rgba(34,34,34,0.04)] transition hover:-translate-y-0.5 hover:border-[#D9BF6E] hover:shadow-[0_16px_34px_rgba(34,34,34,0.08)]";

            return linkModules ? (
              <Link
                key={module.id}
                id={module.id}
                href={`/features/${module.id}`}
                aria-label={`Explore ${module.title}`}
                className={cardClassName}
              >
                {cardContent}
              </Link>
            ) : (
              <article
                key={module.id}
                id={module.id}
                className={cardClassName}
              >
                {cardContent}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
