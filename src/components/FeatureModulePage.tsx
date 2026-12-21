import { ArrowRight, Check, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import FeatureCapabilityPreview from "@/components/FeatureCapabilityPreview";
import {
  Eyebrow,
  HeroEntrance,
  ScrollReveal,
  SlideLabel,
  SlideReveal,
  StaggerGrid,
  StaggerItem,
  WordReveal,
} from "@/components/MotionPrimitives";
import WalkthroughCtaSection from "@/components/WalkthroughCtaSection";
import {
  FEATURE_ICON_COMPONENTS,
  type FeatureModule,
} from "@/lib/features";
import {
  FEATURE_PAGE_DESIGNS,
  type FeaturePointsStyle,
} from "@/lib/featurePageDesigns";

function FeatureDetails({
  module,
  feature,
}: {
  module: FeatureModule;
  feature: FeatureModule["features"][number];
}) {
  const displayTitle = module.expandedTitle ?? module.title;

  return (
    <div>
      <Eyebrow className="mb-4 break-words text-[#927000]">
        {displayTitle.toUpperCase()}
      </Eyebrow>
      <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
        <WordReveal text={feature.title} trigger="view" delay={0} />
      </h2>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
        {feature.description}
      </p>
    </div>
  );
}

function FeaturePoints({
  points,
  style,
}: {
  points: string[];
  style: FeaturePointsStyle;
}) {
  if (style === "timeline") {
    return (
      <ul className="relative space-y-4 border-l border-[#D9BF6E] pl-6">
        {points.map((point, index) => (
          <li key={point} className="relative text-sm leading-relaxed text-[#57534E]">
            <span className="absolute -left-[1.55rem] top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#F3C844] text-[9px] font-bold text-[#222222]">
              {index + 1}
            </span>
            {point}
          </li>
        ))}
      </ul>
    );
  }

  if (style === "cards") {
    return (
      <StaggerGrid className="grid gap-3 sm:grid-cols-2">
        {points.map((point, index) => (
          <StaggerItem
            key={point}
            from={index % 2 === 0 ? "left" : "right"}
          >
            <div className="flex h-full items-start gap-3 rounded-xl border border-[#E8E2D3] bg-white/80 p-4 text-sm leading-relaxed text-[#57534E] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E0B100] hover:shadow-[0_10px_24px_rgba(64,59,50,0.08)]">
              <Check
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[#927000]"
              />
              {point}
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    );
  }

  if (style === "grid") {
    return (
      <StaggerGrid className="grid gap-3 sm:grid-cols-3">
        {points.map((point, index) => (
          <StaggerItem
            key={point}
            from={index % 3 === 0 ? "left" : index % 3 === 2 ? "right" : "up"}
          >
            <div className="h-full rounded-xl bg-[#F8F6F0] p-4 text-sm leading-relaxed text-[#57534E] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_24px_rgba(64,59,50,0.08)]">
              <span className="mb-2 block text-[9px] font-bold tracking-widest text-[#927000]">
                0{index + 1}
              </span>
              {point}
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    );
  }

  return (
    <ul className="space-y-4">
      {points.map((point) => (
        <li
          key={point}
          className="flex items-start gap-3 text-sm leading-relaxed text-[#57534E] sm:text-base"
        >
          <CheckCircle2
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-[#927000]"
          />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}

export default function FeatureModulePage({
  module,
}: {
  module: FeatureModule;
}) {
  const sectionDesigns = FEATURE_PAGE_DESIGNS[module.id];
  const displayTitle = module.expandedTitle ?? module.title;
  const ModuleIcon = FEATURE_ICON_COMPONENTS[module.icon];

  if (!sectionDesigns || sectionDesigns.length !== module.features.length) {
    throw new Error(`Missing feature page designs for "${module.id}".`);
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#FBF8F1] home-warm-background">
        <div
          aria-hidden="true"
          className="absolute -left-24 top-10 h-56 w-56 rounded-full bg-[#F3C844]/15 blur-2xl sm:h-72 sm:w-72"
        />
        <div className="page-hero relative mx-auto grid page-shell items-center gap-10 py-10 md:grid-cols-[1.08fr_0.92fr] md:gap-12 md:py-12">
          <div className="relative z-10 min-w-0">
            <HeroEntrance delay={0.04}>
              <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-2xl border border-[#E8DEC0] bg-white/80 px-3 py-1.5 sm:rounded-full">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF4D6] text-[#927000]">
                  <ModuleIcon aria-hidden="true" className="h-3 w-3" />
                </span>
                <span className="min-w-0 text-[10px] font-semibold leading-snug tracking-[0.12em] text-[#927000] sm:text-xs sm:tracking-[0.18em]">
                  {displayTitle.toUpperCase()}
                </span>
              </div>
            </HeroEntrance>
            <h1 className="max-w-xl font-serif text-3xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-4xl">
              <WordReveal text={module.heroTitle} delay={0.1} />
            </h1>
            <HeroEntrance delay={0.16}>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
                {module.heroDescription}
              </p>
            </HeroEntrance>
            <HeroEntrance delay={0.22} className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#module-intro"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#222222] px-6 py-3 text-sm font-semibold text-[#F3C844] transition-colors hover:bg-[#333333]"
              >
                <SlideLabel text={`Explore ${module.title}`} />
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/demo"
                className="group inline-flex items-center justify-center rounded-lg border border-[#D8D1C4] bg-white/80 px-6 py-3 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000]"
              >
                <SlideLabel text="Book a Demo" />
              </Link>
            </HeroEntrance>
            <HeroEntrance delay={0.28}>
              <p className="mt-5 text-xs font-medium tracking-wide text-[#746A55] sm:text-sm">
                {module.supportingText}
              </p>
            </HeroEntrance>
          </div>

          <HeroEntrance delay={0.16} className="relative mx-auto w-full min-w-0 max-w-[32rem]">
            <div
              aria-hidden="true"
              className="absolute -inset-2.5 rotate-1 rounded-3xl bg-[#F3C844]/25"
            />
            <div className="relative min-w-0 rounded-2xl border border-[#E8E2D3] bg-white p-6 shadow-[0_18px_48px_rgba(64,59,50,0.08)] sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#EEE8DC] pb-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#222222] text-[#F3C844]">
                    <ModuleIcon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#927000]">
                      Inside {module.title}
                    </p>
                    <p className="text-sm font-bold text-[#222222]">
                      Module capabilities
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#FFF4D6] px-2.5 py-1 text-[10px] font-semibold text-[#927000]">
                  {module.features.length} tools
                </span>
              </div>

              <StaggerGrid className="space-y-3">
                {module.features.map((feat, idx) => (
                  <StaggerItem key={feat.title} from="right">
                    <Link
                      href={`#module-capability-${idx + 1}`}
                      className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-[#EEE8DC] bg-[#FBF8F1]/60 px-4 py-3 text-sm font-semibold text-[#222222] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E0B100] hover:bg-[#FFFBF0] hover:shadow-[0_10px_24px_rgba(64,59,50,0.08)]"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF4D6] text-[9px] font-bold text-[#927000]">
                          0{idx + 1}
                        </span>
                        <span className="relative truncate after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[#F3C844] after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                          {feat.title}
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-[#927000] transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </HeroEntrance>
        </div>
      </section>

      <section
        id="module-intro"
        className="scroll-mt-20 bg-white"
      >
        <div className="mx-auto page-shell">
          <div className="border-t border-[#E8E2D3] py-10 md:py-12">
            <ScrollReveal className="mx-auto max-w-4xl text-center">
              <Eyebrow align="center" className="mb-4 break-words text-[#927000]">
                {module.introLabel}
              </Eyebrow>
              <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
                <WordReveal text={module.introTitle} trigger="view" delay={0} />
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-[#57534E] sm:text-base">
                {module.introDescription}
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <div id="module-details">
        {module.features.map((feature, index) => {
          const design = sectionDesigns[index];
          const scene = design.scene;
          const points = (
            <FeaturePoints points={feature.points} style={design.pointsStyle} />
          );
          const reverse = design.layout === "reverse";
          const details = (
            <SlideReveal
              from={reverse ? "right" : "left"}
              className="min-w-0 space-y-8"
            >
              <FeatureDetails module={module} feature={feature} />
              {points}
            </SlideReveal>
          );
          const preview = (
            <SlideReveal
              from={reverse ? "left" : "right"}
              delay={0.08}
              className="min-w-0"
            >
              <FeatureCapabilityPreview
                label={displayTitle}
                scene={scene}
              />
            </SlideReveal>
          );
          const sectionBackground =
            design.scene.kind === "fee-plan"
              ? "bg-[#F3F0E8] home-warm-background"
              : design.scene.kind === "pipeline"
                ? "bg-white"
                : design.layout === "points-first"
                  ? "bg-white"
                  : index % 2 === 0
                    ? "bg-[#FBF8F1] home-warm-background"
                    : "bg-white";

          return (
            <section
              key={feature.title}
              id={`module-capability-${index + 1}`}
              data-section-layout={design.layout}
              className={`scroll-mt-20 ${sectionBackground}`}
            >
              <div className="mx-auto page-shell">
                <div className="border-t border-[#E8E2D3] py-10 md:py-12">
              {design.layout === "points-first" ? (
                <div className="grid items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
                  <div className="min-w-0">
                    {details}
                  </div>
                  <div className="min-w-0">{preview}</div>
                </div>
              ) : (
                <div
                  className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
                    design.layout === "reverse"
                      ? "[&>*:first-child]:md:order-2"
                      : ""
                  }`}
                >
                  <div className="min-w-0">{details}</div>
                  <div className="min-w-0">{preview}</div>
                </div>
              )}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <WalkthroughCtaSection
        eyebrow={`NEXT STEP · ${module.title.toUpperCase()}`}
        heading={`Put ${module.title} to work at your institution.`}
        description={`Book a demo to see how ${module.title} can support your institution.`}
        linkHref="/features"
        linkLabel="Browse all platform modules"
        cardHeading={`See how ${module.title} fits your institution`}
        cardDescription={module.supportingText}
      />
    </>
  );
}
