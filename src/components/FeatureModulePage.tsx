import { ArrowRight, Check, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import FeatureCapabilityPreview from "@/components/FeatureCapabilityPreview";
import {
  FEATURE_ICON_COMPONENTS,
  type FeatureModule,
} from "@/lib/features";
import {
  FEATURE_PAGE_DESIGNS,
  type FeaturePointsStyle,
  type FeaturePreviewScene,
} from "@/lib/featurePageDesigns";

function FeatureDetails({
  module,
  feature,
  index,
}: {
  module: FeatureModule;
  feature: FeatureModule["features"][number];
  index: number;
}) {
  return (
    <div>
      <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
        {module.title.toUpperCase()} · {String(index + 1).padStart(2, "0")}
      </p>
      <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
        {feature.title}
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
      <ul className="relative space-y-3 border-l border-[#D9BF6E] pl-5">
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
      <ul className="grid gap-2 sm:grid-cols-2">
        {points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2 rounded-xl border border-[#E8E2D3] bg-white/80 p-3 text-sm leading-relaxed text-[#57534E]"
          >
            <Check
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-[#927000]"
            />
            {point}
          </li>
        ))}
      </ul>
    );
  }

  if (style === "grid") {
    return (
      <ul className="grid gap-2 sm:grid-cols-3">
        {points.map((point, index) => (
          <li
            key={point}
            className="rounded-xl bg-[#F8F6F0] p-3 text-sm leading-relaxed text-[#57534E]"
          >
            <span className="mb-2 block text-[9px] font-bold tracking-widest text-[#927000]">
              0{index + 1}
            </span>
            {point}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="space-y-3">
      {points.map((point) => (
        <li
          key={point}
          className="flex items-start gap-3 text-sm leading-relaxed text-[#57534E]"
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
  const Icon = FEATURE_ICON_COMPONENTS[module.icon];
  const sectionDesigns = FEATURE_PAGE_DESIGNS[module.id];

  if (!sectionDesigns || sectionDesigns.length !== module.features.length) {
    throw new Error(`Missing feature page designs for "${module.id}".`);
  }

  const overviewScene: FeaturePreviewScene = {
    kind: "overview",
    title: `${module.title} at a glance`,
    labels: [
      module.features[0].title,
      module.features[1]?.title ?? "Connected workflows",
      module.features[2]?.title ?? "Everyday tools",
    ],
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#FBF8F1] home-warm-background">
        <div className="relative mx-auto grid min-h-[calc(100svh-3.5rem)] max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:gap-8 md:px-8 md:py-14">
          <div className="relative z-10">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              {module.title.toUpperCase()}
            </p>
            <h1 className="max-w-xl font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-5xl lg:text-6xl">
              {module.heroTitle}
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              {module.heroDescription}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#module-intro"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#151515] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333333]"
              >
                Explore {module.title}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center rounded-lg border border-[#D8D1C4] bg-white/70 px-6 py-3 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000]"
              >
                Book a Demo
              </Link>
            </div>
            <p className="mt-5 text-xs font-medium tracking-wide text-[#746A55] sm:text-sm">
              {module.supportingText}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[34rem]">
            <div
              aria-hidden="true"
              className="absolute -right-4 top-[8%] h-28 w-28 rounded-full bg-[#F3C844]/30 blur-2xl sm:h-40 sm:w-40"
            />
            <FeatureCapabilityPreview
              Icon={Icon}
              label={module.title}
              scene={overviewScene}
            />
          </div>
        </div>
      </section>

      <section
        id="module-intro"
        className="page-section-spacing scroll-mt-20 bg-white"
      >
        <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
            {module.introLabel}
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
            {module.introTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-[#57534E] sm:text-base">
            {module.introDescription}
          </p>
        </div>
      </section>

      <div id="module-details">
        {module.features.map((feature, index) => {
          const design = sectionDesigns[index];
          const scene = design.scene;
          const points = (
            <FeaturePoints points={feature.points} style={design.pointsStyle} />
          );
          const details = (
            <div className="space-y-6">
              <FeatureDetails module={module} feature={feature} index={index} />
              {points}
            </div>
          );
          const preview = (
            <FeatureCapabilityPreview
              Icon={Icon}
              label={module.title}
              scene={scene}
              className={design.layout === "showcase" ? "max-w-[48rem]" : ""}
            />
          );
          const sectionBackground =
            design.layout === "showcase"
              ? "bg-[#F3F0E8] home-warm-background"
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
              className={`page-section-spacing scroll-mt-20 ${sectionBackground}`}
            >
              {design.layout === "showcase" ? (
                <div className="mx-auto max-w-6xl px-5 md:px-8">
                  <div className="grid items-end gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
                    <FeatureDetails module={module} feature={feature} index={index} />
                    <FeaturePoints
                      points={feature.points}
                      style={design.pointsStyle}
                    />
                  </div>
                  <div className="mt-8 rounded-3xl border border-[#E8D99F] bg-white/60 p-4 sm:p-6">
                    {preview}
                  </div>
                </div>
              ) : design.layout === "points-first" ? (
                <div className="mx-auto grid max-w-6xl items-center gap-7 px-5 md:grid-cols-[0.85fr_1.15fr] md:gap-12 md:px-8">
                  <div className="rounded-2xl bg-[#FBF8F1] p-5 sm:p-7">
                    {details}
                  </div>
                  {preview}
                </div>
              ) : (
                <div
                  className={`mx-auto grid max-w-6xl items-center gap-9 px-5 md:grid-cols-2 md:gap-14 md:px-8 ${
                    design.layout === "reverse"
                      ? "[&>*:first-child]:md:order-2"
                      : ""
                  }`}
                >
                  {details}
                  {preview}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <section className="page-section-spacing bg-[#222222] text-white">
        <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
          <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#F3C844] sm:text-xs">
            {module.title.toUpperCase()}
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
            Explore {module.title} for your school.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            {module.description}
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/demo"
              className="inline-flex items-center justify-center rounded-lg bg-[#F3C844] px-6 py-3 text-sm font-semibold text-[#222222] transition-colors hover:bg-[#F7D66B]"
            >
              Book a Demo
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-white/50 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
