import {
  Building2,
  Bus,
  Cpu,
  GraduationCap,
  MessageSquareText,
  type LucideIcon,
} from "lucide-react";
import { FEATURE_GROUPS } from "@/lib/features";

const STEP_COLORS = [
  "#F3C844",
  "#E0B100",
  "#927000",
  "#222222",
  "#74652F",
];

const STEP_ICONS: LucideIcon[] = [
  Building2,
  GraduationCap,
  MessageSquareText,
  Bus,
  Cpu,
];

const SECTOR_ANGLES = [
  [-126, -58],
  [-54, 14],
  [18, 86],
  [90, 158],
  [162, 230],
] as const;

function polarPoint(cx: number, cy: number, radius: number, angle: number) {
  const radians = (angle * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(radians),
    y: cy + radius * Math.sin(radians),
  };
}

function sectorPath(startAngle: number, endAngle: number) {
  const outerStart = polarPoint(380, 380, 292, startAngle);
  const outerEnd = polarPoint(380, 380, 292, endAngle);
  const innerEnd = polarPoint(380, 380, 164, endAngle);
  const innerStart = polarPoint(380, 380, 164, startAngle);

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A 292 292 0 0 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A 164 164 0 0 0 ${innerStart.x} ${innerStart.y}`,
    "Z",
  ].join(" ");
}

function Petal({
  index,
  group,
}: {
  index: number;
  group: (typeof FEATURE_GROUPS)[number];
}) {
  const color = STEP_COLORS[index];
  const Icon = STEP_ICONS[index];

  const [startAngle, endAngle] = SECTOR_ANGLES[index];
  const midAngle = (startAngle + endAngle) / 2;
  const position = polarPoint(380, 380, 226, midAngle);
  const titleLines =
    group.title.split(" ").length > 2
      ? [
          group.title.split(" ").slice(0, 2).join(" "),
          group.title.split(" ").slice(2).join(" "),
        ]
      : [group.title];
  const textRotation = 0;

  return (
    <g>
      <path
        d={sectorPath(
          SECTOR_ANGLES[index][0],
          SECTOR_ANGLES[index][1],
        )}
        fill="#FFFFFF"
        stroke={color}
        strokeWidth="10"
        strokeLinejoin="round"
        filter="url(#petal-shadow)"
      />
      <path
        d={sectorPath(
          SECTOR_ANGLES[index][0],
          SECTOR_ANGLES[index][1],
        )}
        fill="none"
        stroke={color}
        strokeWidth="3"
        opacity="0.22"
        transform="translate(0 8)"
      />
      <circle cx={position.x} cy={position.y - 30} r="17" fill={color} />
      <Icon
        x={position.x - 9}
        y={position.y - 39}
        width={18}
        height={18}
        stroke="#FFFFFF"
        strokeWidth={2}
      />
      <text
        x={position.x}
        y={position.y - 2}
        fill="#222222"
        fontFamily="Josefin Sans, sans-serif"
        fontSize="14"
        fontWeight="700"
        textAnchor="middle"
        transform={`rotate(${textRotation} ${position.x} ${position.y - 2})`}
      >
        {titleLines.map((line, lineIndex) => (
          <tspan
            key={line}
            x={position.x}
            dy={lineIndex === 0 ? 0 : 14}
          >
            {line}
          </tspan>
        ))}
      </text>
      <text
        x={position.x}
        y={position.y + 26}
        fill="#57534E"
        fontFamily="Poppins, sans-serif"
        fontSize="9"
        textAnchor="middle"
        transform={`rotate(${textRotation} ${position.x} ${position.y + 26})`}
      >
        <tspan x={position.x}>{group.description.slice(0, 28)}</tspan>
        {group.description.length > 28 && (
          <tspan x={position.x} dy="9">
            {group.description.slice(28, 56)}
          </tspan>
        )}
      </text>
    </g>
  );
}

export default function FeatureGroupsSection() {
  return (
    <section
      id="platform-features"
      className="scroll-mt-16 overflow-hidden border-t border-[#E8E2D3] bg-white py-14 md:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[0.85fr_1.15fr] md:gap-12 md:px-8">
        {FEATURE_GROUPS.flatMap((group) =>
          Array.from(new Set([group.id, ...group.sectionIds])).map((anchorId) => (
            <span
              key={anchorId}
              id={anchorId}
              aria-hidden="true"
              className="absolute -top-20"
            />
          )),
        )}

        <div className="max-w-xl md:pr-4">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
            PLATFORM CAPABILITIES
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl md:text-5xl">
            Five simple areas. One connected school platform.
          </h2>
          <p className="mt-8 text-sm leading-relaxed text-[#57534E] sm:text-base md:text-lg">
            8am brings school management, student records, communication,
            transportation, and smart technology into one easy-to-use platform.
          </p>
          <p className="mt-5 text-sm leading-relaxed text-[#57534E] sm:text-base md:text-lg">
            Each area works together to reduce manual work and keep your school
            team, students, and parents connected.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Simple", "Connected", "Easy to use"].map((label) => (
              <span
                key={label}
                className="rounded-full border border-[#E8E2D3] bg-white px-3 py-1.5 text-xs font-semibold text-[#74652F]"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="hidden md:block">
          <svg
            viewBox="0 0 760 760"
            role="img"
            aria-labelledby="feature-infographic-title feature-infographic-description"
            className="mx-auto h-auto w-full max-w-[30rem]"
          >
            <title id="feature-infographic-title">
              8AM five-step circular infographic
            </title>
            <desc id="feature-infographic-description">
              Five curved circular segments arranged around a central 5-step hub.
            </desc>
            <defs>
              <filter id="petal-shadow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow
                  dx="0"
                  dy="12"
                  stdDeviation="12"
                  floodColor="#222222"
                  floodOpacity="0.16"
                />
              </filter>
              <filter id="hub-shadow" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow
                  dx="0"
                  dy="10"
                  stdDeviation="10"
                  floodColor="#222222"
                  floodOpacity="0.2"
                />
              </filter>
            </defs>

            {FEATURE_GROUPS.map((group, index) => (
              <Petal key={group.id} index={index} group={group} />
            ))}

            <circle
              cx="380"
              cy="380"
              r="116"
              fill="#FFFFFF"
              stroke="#E4E3DF"
              strokeWidth="8"
              filter="url(#hub-shadow)"
            />
            <circle
              cx="380"
              cy="380"
              r="102"
              fill="#FFFFFF"
              stroke="#EAE6E1"
              strokeWidth="2"
            />
            <text
              x="380"
              y="354"
              fill="#E0B100"
              fontFamily="Josefin Sans, sans-serif"
              fontSize="28"
              fontWeight="700"
              textAnchor="middle"
            >
              5 STEPS
            </text>
            <text
              x="380"
              y="380"
              fill="#222222"
              fontFamily="Poppins, sans-serif"
              fontSize="10"
              fontWeight="700"
              letterSpacing="1.5"
              textAnchor="middle"
            >
              INFOGRAPHICS
            </text>
            {[0, 1, 2, 3, 4].map((dotIndex) => (
              <circle
                key={dotIndex}
                cx={346 + dotIndex * 17}
                cy="404"
                r="4"
                fill={STEP_COLORS[dotIndex]}
              />
            ))}
          </svg>
        </div>

        <div className="grid gap-4 md:hidden">
          {FEATURE_GROUPS.map((group, index) => (
            <article
              key={group.id}
              className="relative rounded-2xl border-4 bg-white p-5 text-center shadow-[0_12px_28px_rgba(34,34,34,0.10)]"
              style={{ borderColor: STEP_COLORS[index] }}
            >
              <span
                className="absolute -left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white text-base font-bold text-white"
                style={{ backgroundColor: STEP_COLORS[index] }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-serif text-lg font-bold text-[#222222]">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                {group.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
