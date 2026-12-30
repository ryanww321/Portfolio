import type { ReactNode } from "react";

/*
 * Line drawings of how each project works. They use the site's colour roles, so they follow the dark theme and Windows
 * contrast themes. The text beside each one says the same thing, so they are hidden from screen readers.
 */

const colors = {
  plain: { fill: "var(--ground)", text: "var(--ink)" },
  accent: { fill: "var(--accent)", text: "var(--on-accent)" },
  solid: { fill: "var(--ink)", text: "var(--ground)" },
};

type BoxProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  tone?: keyof typeof colors;
  dashed?: boolean;
  /** One or two centred lines. */
  lines?: string[];
  bold?: boolean;
  size?: number;
};

function Box({ x, y, width, height, tone = "plain", dashed = false, lines = [], bold = false, size = 19 }: BoxProps) {
  const firstLine = y + height / 2 + 7 - (lines.length - 1) * 11;

  return (
    <>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={dashed ? "none" : colors[tone].fill}
        stroke="var(--ink)"
        strokeDasharray={dashed ? "10 7" : undefined}
        strokeWidth="3"
      />
      {lines.map((line, index) => (
        <text
          key={line}
          x={x + width / 2}
          y={firstLine + index * 22}
          fill={colors[tone].text}
          fontSize={size}
          fontWeight={bold ? 700 : 600}
          textAnchor="middle"
        >
          {line}
        </text>
      ))}
    </>
  );
}

function Wire({ d }: { d: string }) {
  return <path d={d} fill="none" stroke="var(--ink)" strokeWidth="3" />;
}

function Label({ x, y, children, bold = false, size = 19 }: { x: number; y: number; children: ReactNode; bold?: boolean; size?: number }) {
  return (
    <text x={x} y={y} fill="var(--ink)" fontSize={size} fontWeight={bold ? 700 : 600}>
      {children}
    </text>
  );
}

const drawings = {
  // Invoices draw down the balance of a purchase order.
  "purchase-orders": (
    <>
      <Wire d="M156 50 H220 V110 M156 110 H268 M156 170 H220 V110" />
      {[28, 88, 148].map((y) => (
        <Box key={y} x={28} y={y} width={128} height={44} lines={["Invoice"]} />
      ))}
      <Box x={268} y={40} width={264} height={140} />
      <Label x={288} y={76} bold size={22}>
        Purchase order
      </Label>
      {[0, 1, 2, 3, 4].map((step) => (
        <Box key={step} x={288 + step * 46} y={96} width={40} height={30} tone={step < 3 ? "accent" : "plain"} />
      ))}
      <Label x={288} y={160}>
        Balance left
      </Label>
    </>
  ),
  // Claude Code writes, an AI reviews, a person approves.
  "ai-delivery": (
    <>
      <Wire d="M20 110 H540" />
      <Box x={20} y={70} width={118} height={80} lines={["Claude", "Code"]} />
      <Box x={160} y={70} width={104} height={80} lines={["AI", "review"]} />
      <path d="M352 38 L424 110 L352 182 L280 110 Z" fill="var(--accent)" stroke="var(--ink)" strokeWidth="3" />
      <text fill="var(--on-accent)" fontSize="19" fontWeight="700" textAnchor="middle">
        <tspan x="352" y="106">
          Person
        </tspan>
        <tspan x="352" y="128">
          approves
        </tspan>
      </text>
      <Box x={440} y={70} width={104} height={80} tone="solid" lines={["Release"]} />
    </>
  ),
  // Ten changes, each checked off.
  swiftpass: (
    <>
      {Array.from({ length: 10 }, (_, index) => {
        const column = (index % 5) * 102;
        const row = Math.floor(index / 5) * 74;

        return (
          <g key={index}>
            <Box x={28 + column} y={24 + row} width={92} height={62} tone="accent" />
            <path d={`M${60 + column} ${56 + row} l10 11 l20 -23`} fill="none" stroke="var(--on-accent)" strokeWidth="5" />
          </g>
        );
      })}
      <Label x={28} y={200}>
        10 shipped, each reviewed and merged
      </Label>
    </>
  ),
  // One answer decides which path comes next.
  texas: (
    <>
      <Wire d="M148 110 H196 M196 48 V172 M196 48 H232 M196 110 H232 M196 172 H232 M364 110 H412" />
      <Box x={28} y={82} width={120} height={56} lines={["Question"]} />
      <Box x={232} y={24} width={132} height={48} />
      <Box x={232} y={86} width={132} height={48} tone="accent" lines={["Your path"]} bold />
      <Box x={232} y={148} width={132} height={48} />
      <Box x={412} y={82} width={120} height={56} tone="solid" lines={["Apply"]} />
    </>
  ),
  // One bar per year of the mainframe. The platform is dashed because it was never launched.
  virginia: (
    <>
      {Array.from({ length: 29 }, (_, year) => (
        <rect key={year} x={28 + year * 11} y="58" width="6" height="96" fill="var(--ink)" />
      ))}
      <Label x={28} y={186}>
        29 years on the mainframe
      </Label>
      <Wire d="M344 106 H376" />
      <Box x={376} y={58} width={156} height={96} dashed lines={["Salesforce,", "not launched"]} />
    </>
  ),
  // Several older systems feed one new one.
  ohio: (
    <>
      <Wire d="M148 46 H240 V110 M176 110 H330 M126 174 H240 V110" />
      <Box x={28} y={24} width={120} height={44} lines={["Legacy"]} />
      <Box x={28} y={88} width={148} height={44} lines={["Legacy"]} />
      <Box x={28} y={152} width={98} height={44} lines={["Legacy"]} />
      <Box x={330} y={50} width={202} height={120} tone="accent" lines={["One Salesforce", "instance"]} bold size={20} />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type DrawingName = keyof typeof drawings;

export function Drawing({ name }: { name: DrawingName }) {
  return (
    <svg aria-hidden="true" className="block h-auto w-full font-sans" viewBox="0 0 560 220">
      {drawings[name]}
    </svg>
  );
}
