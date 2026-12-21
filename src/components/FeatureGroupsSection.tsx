"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eyebrow,
  ScrollReveal,
  SlideLabel,
  WordReveal,
} from "@/components/MotionPrimitives";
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
  spacious?: boolean;
};

const WHEEL_PALETTE = [
  { fill: "#E0AB20", iconColor: "#222222", numberColor: "#927000" },
  { fill: "#222222", iconColor: "#F3C844", numberColor: "#222222" },
  { fill: "#927000", iconColor: "#FFFFFF", numberColor: "#927000" },
  { fill: "#F3C844", iconColor: "#222222", numberColor: "#927000" },
  { fill: "#403B32", iconColor: "#F3C844", numberColor: "#403B32" },
  { fill: "#B88912", iconColor: "#FFFFFF", numberColor: "#927000" },
  { fill: "#2E2A24", iconColor: "#F3C844", numberColor: "#2E2A24" },
  { fill: "#C9981A", iconColor: "#FFFFFF", numberColor: "#927000" },
  { fill: "#5A5243", iconColor: "#FFFFFF", numberColor: "#5A5243" },
  { fill: "#D4A11C", iconColor: "#222222", numberColor: "#927000" },
];

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function sectorPath(
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  startDeg: number,
  endDeg: number,
) {
  const p1 = polar(cx, cy, rIn, startDeg);
  const p2 = polar(cx, cy, rOut, startDeg);
  const p3 = polar(cx, cy, rOut, endDeg);
  const p4 = polar(cx, cy, rIn, endDeg);

  return [
    `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`,
    `L ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`,
    `A ${rOut} ${rOut} 0 0 1 ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`,
    `L ${p4.x.toFixed(1)} ${p4.y.toFixed(1)}`,
    `A ${rIn} ${rIn} 0 0 0 ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`,
    "Z",
  ].join(" ");
}

function splitModuleLabel(title: string): string[] {
  if (title === "AI Paper Correction") return ["AI Paper", "Correction"];
  if (title === "Grade Book") return ["Grade", "Book"];
  if (title === "Custom Forms") return ["Custom", "Forms"];
  return [title];
}

export default function FeatureGroupsSection({
  sectionId = "platform-features",
  eyebrow = "PLATFORM CAPABILITIES",
  heading = "Ten connected modules. One institution platform.",
  descriptions = [
    "Manage ERP, finance, HR, transport, communication, CRM, learning, assessments, AI paper correction, and custom forms in one connected platform.",
    "Click any module on the wheel to explore how its tools support your institution's daily work.",
  ],
  items = FEATURE_MODULES,
  tags = ["Connected", "Institution-focused", "AI-assisted"],
  linkModules = true,
  spacious = false,
}: FeatureGroupsSectionProps) {
  const router = useRouter();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pressedId, setPressedId] = useState<string | null>(null);
  const count = items.length;
  const stepDeg = 360 / count;

  return (
    <section
      id={sectionId}
      className={`${
        spacious
          ? "scroll-mt-20"
          : "page-section-spacing scroll-mt-14"
      } bg-white`}
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
      <div
        className={`grid items-center border-t border-[#E8E2D3] md:grid-cols-[1.05fr_0.95fr] ${
          spacious
            ? "gap-10 py-10 md:gap-14 md:py-12"
            : "gap-8 pt-8 md:gap-10 md:pt-10"
        }`}
      >
        <ScrollReveal>
          <Eyebrow className="mb-3 text-[#927000]">{eyebrow}</Eyebrow>
          <h2
            className={`font-serif font-bold leading-tight text-[#222222] ${
              spacious ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"
            }`}
          >
            <WordReveal text={heading} trigger="view" delay={0} />
          </h2>
          {descriptions.map((description, index) => (
            <p
              key={description}
              className={`max-w-lg leading-relaxed text-[#57534E] ${
                spacious ? "text-sm sm:text-base" : "text-sm"
              } ${index === 0 ? (spacious ? "mt-5" : "mt-3.5") : spacious ? "mt-3.5" : "mt-2.5"}`}
            >
              {description}
            </p>
          ))}
          {tags.length > 0 && (
            <div className={`flex flex-wrap gap-2 ${spacious ? "mt-6" : "mt-4"}`}>
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#E8E2D3] bg-[#FBF8F1] px-3 py-1 text-[11px] font-semibold text-[#74652F]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          {linkModules && (
            <div className="mt-6">
              <Link
                href="/features"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#222222] px-5 py-2.5 text-xs font-semibold text-[#F3C844] transition-colors hover:bg-[#333333] sm:text-sm"
              >
                <SlideLabel text="Explore All Modules" />
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          )}
        </ScrollReveal>

        {/* Responsive Vector Radial Infographic Wheel (Same on All Screens) */}
        <div className="relative mx-auto aspect-square w-full max-w-[23rem] sm:max-w-[26rem] lg:max-w-[28rem]">
          <svg
            viewBox="0 0 760 760"
            className="h-full w-full select-none"
            role="img"
            aria-label={`${count} connected platform modules diagram`}
          >
            <defs>
              <filter
                id="wheel-shadow"
                x="-12%"
                y="-12%"
                width="124%"
                height="124%"
              >
                <feDropShadow
                  dx="0"
                  dy="6"
                  stdDeviation="8"
                  floodColor="#222222"
                  floodOpacity="0.1"
                />
              </filter>
            </defs>

            {items.map((module, index) => {
              const Icon = FEATURE_ICON_COMPONENTS[module.icon];
              const midDeg = -90 + index * stepDeg;
              const startDeg = midDeg - stepDeg / 2 + 1.8;
              const endDeg = midDeg + stepDeg / 2 - 1.8;
              const palette = WHEEL_PALETTE[index % WHEEL_PALETTE.length];
              const iconPos = polar(380, 380, 172, midDeg);
              const labelPos = polar(380, 380, 282, midDeg);
              const numberLabel = String(index + 1).padStart(2, "0");
              const lines = splitModuleLabel(module.title);
              const numY = labelPos.y - (lines.length === 1 ? 14 : 20);
              const isPressed = pressedId === module.id;
              const isHovered = hoveredId === module.id;
              const petalScale = isPressed ? 0.94 : isHovered ? 1.035 : 1;

              return (
                <m.g
                  key={module.id}
                  className="motion-enter"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformOrigin: "380px 380px" }}
                >
                  <m.g
                    animate={{ scale: petalScale }}
                    transition={{ type: "spring", stiffness: 460, damping: 28 }}
                    style={{ transformOrigin: `${iconPos.x}px ${iconPos.y}px` }}
                  >
                  <g filter="url(#wheel-shadow)">
                    <path
                      d={sectorPath(380, 380, 102, 358, startDeg, endDeg)}
                      fill="#FFFFFF"
                      stroke="#ECE7DA"
                      strokeWidth="1.5"
                    />
                    <path
                      d={sectorPath(
                        380,
                        380,
                        102,
                        198,
                        startDeg,
                        startDeg + stepDeg * 0.34,
                      )}
                      fill={palette.fill}
                      fillOpacity="0.95"
                    />
                  </g>

                  <circle
                    cx={iconPos.x}
                    cy={iconPos.y}
                    r="25"
                    fill={palette.fill}
                    stroke="#FFFFFF"
                    strokeWidth="3"
                  />
                  <Icon
                    x={iconPos.x - 12}
                    y={iconPos.y - 12}
                    width={24}
                    height={24}
                    style={{ color: palette.iconColor }}
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />

                  <text
                    x={labelPos.x}
                    y={numY}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={palette.numberColor}
                    fontSize="19"
                    fontWeight="800"
                  >
                    {numberLabel}
                  </text>

                  {lines.map((line, lineIdx) => (
                    <text
                      key={line}
                      x={labelPos.x}
                      y={
                        lines.length === 1
                          ? labelPos.y + 8
                          : labelPos.y + (lineIdx === 0 ? 2 : 21)
                      }
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#222222"
                      fontSize="15.5"
                      fontWeight="700"
                    >
                      {line}
                    </text>
                  ))}
                  </m.g>
                </m.g>
              );
            })}

            {/* Center Hub */}
            <circle
              cx="380"
              cy="380"
              r="90"
              fill="#FFFFFF"
              stroke="#E8E2D3"
              strokeWidth="2"
              filter="url(#wheel-shadow)"
            />
            <text
              x="380"
              y="362"
              textAnchor="middle"
              dominantBaseline="central"
              fill="#222222"
              fontSize="30"
              fontWeight="800"
            >
              8AM
            </text>
            <text
              x="380"
              y="390"
              textAnchor="middle"
              dominantBaseline="central"
              fill="#927000"
              fontSize="12"
              fontWeight="700"
              letterSpacing="2"
            >
              {count} MODULES
            </text>
            {items.map((mod, idx) => (
              <circle
                key={mod.id}
                cx={380 + (idx - (count - 1) / 2) * 11}
                cy="414"
                r="3.5"
                fill={WHEEL_PALETTE[idx % WHEEL_PALETTE.length].fill}
              />
            ))}
          </svg>

          {/* Accessible Click Targets Matching Every Petal */}
          {linkModules &&
            items.map((module, index) => {
              const midDeg = -90 + index * stepDeg;
              const midRad = (midDeg * Math.PI) / 180;
              const hitLeft = 50 + 31.5 * Math.cos(midRad);
              const hitTop = 50 + 31.5 * Math.sin(midRad);
              const numberLabel = String(index + 1).padStart(2, "0");

              return (
                <Link
                  key={module.id}
                  id={module.id}
                  href={`/features/${module.id}`}
                  aria-label={`${numberLabel} ${module.title}`}
                  title={module.title}
                  className="absolute h-[23%] w-[23%] -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#927000]"
                  style={{ left: `${hitLeft}%`, top: `${hitTop}%` }}
                  onMouseEnter={() => setHoveredId(module.id)}
                  onMouseLeave={() => {
                    setHoveredId((current) =>
                      current === module.id ? null : current,
                    );
                    setPressedId((current) =>
                      current === module.id ? null : current,
                    );
                  }}
                  onFocus={() => setHoveredId(module.id)}
                  onBlur={() => {
                    setHoveredId((current) =>
                      current === module.id ? null : current,
                    );
                    setPressedId((current) =>
                      current === module.id ? null : current,
                    );
                  }}
                  onPointerDown={() => setPressedId(module.id)}
                  onPointerUp={() => setPressedId(null)}
                  onClick={(event) => {
                    if (
                      event.metaKey ||
                      event.ctrlKey ||
                      event.shiftKey ||
                      event.altKey ||
                      event.button !== 0
                    ) {
                      return;
                    }
                    event.preventDefault();
                    setPressedId(module.id);
                    window.setTimeout(() => {
                      router.push(`/features/${module.id}`);
                    }, 160);
                  }}
                />
              );
            })}
        </div>
      </div>
      </div>
    </section>
  );
}
