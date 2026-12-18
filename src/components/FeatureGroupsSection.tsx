import {
  Building2,
  Bus,
  Cpu,
  GraduationCap,
  MessageSquareText,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { FEATURE_GROUPS, type FeatureGroup } from "@/lib/features";

type PetalStyle = {
  rimLight: string;
  rimDark: string;
  iconBg: string;
  iconColor: string;
  titleColor: string;
  left: string;
  top: string;
  icon: LucideIcon;
};

type FeatureDiagramItem = Pick<FeatureGroup, "id" | "title" | "description">;

type FeatureGroupsSectionProps = {
  sectionId?: string;
  eyebrow?: string;
  heading?: string;
  descriptions?: string[];
  items?: FeatureDiagramItem[];
  anchorGroups?: FeatureGroup[];
  centerTitle?: string;
  centerSubtitle?: string;
  tags?: string[];
  diagramOnLeft?: boolean;
  linkGroups?: boolean;
};

const PETALS: PetalStyle[] = [
  {
    rimLight: "#F3C844",
    rimDark: "#C99700",
    iconBg: "bg-[#FFF4D6]",
    iconColor: "text-[#927000]",
    titleColor: "text-[#927000]",
    left: "46.25%",
    top: "24%",
    icon: Building2,
  },
  {
    rimLight: "#E0B100",
    rimDark: "#B45309",
    iconBg: "bg-[#FEF3C7]",
    iconColor: "text-[#B45309]",
    titleColor: "text-[#B45309]",
    left: "72.1%",
    top: "36.3%",
    icon: GraduationCap,
  },
  {
    rimLight: "#927000",
    rimDark: "#222222",
    iconBg: "bg-[#222222]",
    iconColor: "text-[#F3C844]",
    titleColor: "text-[#222222]",
    left: "68.5%",
    top: "66.5%",
    icon: MessageSquareText,
  },
  {
    rimLight: "#222222",
    rimDark: "#171717",
    iconBg: "bg-[#F8F7F2]",
    iconColor: "text-[#222222]",
    titleColor: "text-[#222222]",
    left: "38%",
    top: "72.5%",
    icon: Bus,
  },
  {
    rimLight: "#74652F",
    rimDark: "#292524",
    iconBg: "bg-[#F4EFE4]",
    iconColor: "text-[#292524]",
    titleColor: "text-[#292524]",
    left: "24.2%",
    top: "44.5%",
    icon: Cpu,
  },
];

const PETAL_PATH =
  "M 144 200 C 220 105, 405 68, 490 128 C 535 165, 515 248, 442 278 C 385 258, 345 282, 312 308 C 260 240, 200 210, 144 200 Z";

const DIAGRAM_DESCRIPTIONS: Record<string, string> = {
  "school-operations": "Set up schools and track activity.",
  "student-management": "Manage students, staff, families, and learning.",
  communication: "School updates and parent concerns.",
  transportation: "Manage buses, routes, cards, and tracking.",
  "smart-technology": "Manage fees, absences, and complaint calls.",
};

export default function FeatureGroupsSection({
  sectionId = "platform-features",
  eyebrow = "PLATFORM CAPABILITIES",
  heading = "Five simple areas. One connected school platform.",
  descriptions = [
    "8am brings school management, student records, communication, transportation, and smart technology into one easy-to-use platform.",
    "Each area works together to reduce manual work and keep your school team, students, and parents connected.",
  ],
  items = FEATURE_GROUPS,
  anchorGroups = FEATURE_GROUPS,
  centerTitle = "5 PILLARS",
  centerSubtitle = "8AM PLATFORM",
  tags = ["Simple", "Connected", "Easy to use"],
  diagramOnLeft = false,
  linkGroups = true,
}: FeatureGroupsSectionProps) {
  return (
    <section
      id={sectionId}
      className="relative isolate scroll-mt-14 overflow-hidden border-t border-[#E8E2D3] bg-white pt-0 pb-10 md:pb-14"
    >
      <div
        className={`relative z-10 mx-auto grid min-w-0 max-w-6xl items-center gap-6 px-5 md:gap-8 md:px-8 ${
          diagramOnLeft
            ? "md:grid-cols-[1.15fr_0.85fr]"
            : "md:grid-cols-[0.85fr_1.15fr]"
        }`}
      >
        {anchorGroups.flatMap((group) =>
          Array.from(new Set([group.id, ...group.sectionIds])).map((anchorId) => (
            <span
              key={anchorId}
              id={anchorId}
              aria-hidden="true"
              className="absolute -top-20"
            />
          )),
        )}

        <div
          className={`w-full min-w-0 max-w-xl md:pr-4 ${
            diagramOnLeft ? "md:order-2 md:pl-4 md:pr-0" : ""
          }`}
        >
          <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
            {eyebrow}
          </p>
          <h2 className="break-words font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl md:text-5xl">
            {heading}
          </h2>
          {descriptions.map((description, index) => (
            <p
              key={description}
              className={`${index === 0 ? "mt-5" : "mt-3"} min-w-0 break-words text-sm leading-relaxed text-[#57534E] sm:text-base md:text-lg`}
            >
              {description}
            </p>
          ))}
          <div className="mt-6 flex flex-wrap gap-2">
            {tags.map((label) => (
              <span
                key={label}
                className="rounded-full border border-[#E8E2D3] bg-white px-3 py-1.5 text-xs font-semibold text-[#74652F]"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className={`block min-w-0 ${diagramOnLeft ? "md:order-1" : ""}`}>
          <div className="relative mx-auto aspect-square w-full max-w-[520px] select-none">
            <svg
              viewBox="0 0 800 800"
              className="h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <filter id="petal-shadow" x="-15%" y="-15%" width="130%" height="130%">
                  <feDropShadow
                    dx="0"
                    dy="10"
                    stdDeviation="12"
                    floodColor="#222222"
                    floodOpacity="0.14"
                  />
                </filter>
                <filter id="hub-shadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow
                    dx="0"
                    dy="10"
                    stdDeviation="12"
                    floodColor="#222222"
                    floodOpacity="0.16"
                  />
                </filter>
                <linearGradient id="hub-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F3C844" />
                  <stop offset="100%" stopColor="#927000" />
                </linearGradient>
                {PETALS.map((petal, index) => (
                  <linearGradient
                    key={index}
                    id={`rim-gradient-${index}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor={petal.rimLight} />
                    <stop offset="100%" stopColor={petal.rimDark} />
                  </linearGradient>
                ))}
              </defs>

              {PETALS.map((petal, index) => (
                <g
                  key={index}
                  transform={`rotate(${index * 72} 400 400)`}
                  filter="url(#petal-shadow)"
                >
                  <path
                    d={PETAL_PATH}
                    fill={`url(#rim-gradient-${index})`}
                    stroke={`url(#rim-gradient-${index})`}
                    strokeWidth="14"
                    strokeLinejoin="round"
                  />
                  <path
                    d={PETAL_PATH}
                    fill="#FFFFFF"
                    stroke="#E8E2D3"
                    strokeWidth="1.5"
                  />
                </g>
              ))}

              <g filter="url(#hub-shadow)">
                <circle cx="400" cy="400" r="114" fill="url(#hub-ring)" />
                <circle cx="400" cy="400" r="100" fill="#FFFFFF" />
              </g>
            </svg>

            {items.map((group, index) => {
              const petal = PETALS[index];
              const Icon = petal.icon;
              const content = (
                <>
                  <span
                    className={`mb-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full shadow-sm md:h-7 md:w-7 ${petal.iconBg} ${petal.iconColor}`}
                  >
                    <Icon className="h-3.5 w-3.5 md:h-4 md:w-4" />
                  </span>
                  <span
                    className={`mb-0.5 max-w-full whitespace-nowrap text-[8px] font-black leading-tight tracking-wide md:text-[9px] ${petal.titleColor}`}
                  >
                    {group.title}
                  </span>
                  <span className="max-w-full break-words text-[7.5px] font-medium leading-[1] text-[#57534E] md:text-[9px] md:leading-tight">
                    {DIAGRAM_DESCRIPTIONS[group.id] ?? group.description}
                  </span>
                </>
              );
              const isLowerPetal =
                group.id === "communication" || group.id === "transportation";
              const className =
                `absolute flex h-[20%] w-[26%] max-w-[90px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-0.5 text-center md:w-[18%] md:max-w-[132px] ${
                  isLowerPetal ? "h-[16%] md:h-[18%]" : ""
                }`;
              const style = { left: petal.left, top: petal.top };

              return linkGroups ? (
                <Link
                  key={group.id}
                  href={`/features/${group.id}`}
                  aria-label={`Explore ${group.title}`}
                  style={style}
                  className={`${className} rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#927000]`}
                >
                  {content}
                </Link>
              ) : (
                <div
                  key={group.id}
                  style={style}
                  className={className}
                >
                  {content}
                </div>
              );
            })}

            <div className="pointer-events-none absolute left-1/2 top-1/2 flex w-[24%] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
              <span className="text-[10px] font-black leading-none tracking-tight text-[#927000] md:text-xl lg:text-2xl">
                {centerTitle}
              </span>
              <span className="mt-1 text-[6px] font-black uppercase tracking-[0.12em] text-[#222222] md:text-[11px] md:tracking-[0.22em]">
                {centerSubtitle}
              </span>
              <div className="mt-2.5 flex items-center gap-1.5">
                {PETALS.map((petal, index) => (
                  <span
                    key={index}
                    className="h-2 w-2 rounded-full opacity-75"
                    style={{ backgroundColor: petal.rimLight }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
