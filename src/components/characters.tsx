/**
 * Hand-drawn animated characters, original to this site. All decorative:
 * each one is hidden from screen readers and stops moving when the visitor
 * has asked for reduced motion.
 */

type Props = { className?: string };

/** The mascot: an owl in the red graduation cap our graduates wear. */
export function Owl({
  className = "w-40",
  pose = "wave",
}: Props & { pose?: "wave" | "read" }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 230"
      className={`owl ${className}`}
      fill="none"
    >
      <ellipse
        cx="100"
        cy="222"
        rx="52"
        ry="6"
        fill="#000"
        opacity=".18"
        className="owl-shadow"
      />
      <g className="owl-body">
        {/* feet */}
        <ellipse cx="80" cy="206" rx="15" ry="7" fill="#ff9d2e" />
        <ellipse cx="120" cy="206" rx="15" ry="7" fill="#ff9d2e" />
        {/* far wing */}
        <ellipse
          cx="42"
          cy="142"
          rx="20"
          ry="42"
          fill="#162a8a"
          transform="rotate(14 42 142)"
        />
        {/* body */}
        <path
          d="M100 52c40 0 64 30 64 78s-26 78-64 78-64-30-64-78 24-78 64-78z"
          fill="#2447c9"
        />
        <path d="M40 74 52 44l22 22zM160 74l-12-30-22 22z" fill="#2447c9" />
        <ellipse cx="100" cy="156" rx="40" ry="46" fill="#e6ecff" />
        <path
          d="M84 146l6 6 6-6M104 146l6 6 6-6M94 164l6 6 6-6M84 182l6 6 6-6M104 182l6 6 6-6"
          stroke="#9db2f5"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* eyes */}
        <circle cx="76" cy="104" r="25" fill="#fff" />
        <circle cx="124" cy="104" r="25" fill="#fff" />
        <g className="owl-eyes">
          <circle cx="79" cy="106" r="11" fill="#0b1230" />
          <circle cx="121" cy="106" r="11" fill="#0b1230" />
          <circle cx="83" cy="102" r="3.5" fill="#fff" />
          <circle cx="125" cy="102" r="3.5" fill="#fff" />
        </g>
        <circle cx="56" cy="126" r="8" fill="#ff7a90" opacity=".55" />
        <circle cx="144" cy="126" r="8" fill="#ff7a90" opacity=".55" />
        <path d="M100 112l10 10-10 12-10-12z" fill="#ffbe2e" />
        {/* graduation cap */}
        <path d="M70 52h60v14c-18 8-42 8-60 0z" fill="#b3101d" />
        <path d="M100 20 164 44 100 66 36 44z" fill="#e0202f" />
        <path d="M100 26 148 44 100 60 52 44z" fill="#ff4a57" opacity=".5" />
        <g className="owl-tassel">
          <path
            d="M100 44c22 0 44 4 52 10v26"
            stroke="#ffbe2e"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect x="146" y="78" width="12" height="18" rx="4" fill="#ffbe2e" />
        </g>
        <circle cx="100" cy="44" r="5" fill="#ffbe2e" />
        {pose === "read" ? (
          <g className="owl-book">
            <path
              d="M52 150c16-8 32-8 48 0v44c-16-8-32-8-48 0z"
              fill="#fff"
              stroke="#111d5e"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M148 150c-16-8-32-8-48 0v44c16-8 32-8 48 0z"
              fill="#fff8e6"
              stroke="#111d5e"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M62 162c9-3 18-3 28 0M62 174c9-3 18-3 28 0M110 162c9-3 18-3 28 0M110 174c9-3 18-3 28 0"
              stroke="#9db2f5"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <ellipse cx="50" cy="172" rx="11" ry="16" fill="#162a8a" />
            <ellipse cx="150" cy="172" rx="11" ry="16" fill="#162a8a" />
          </g>
        ) : (
          <g className="owl-wing">
            <ellipse
              cx="166"
              cy="118"
              rx="18"
              ry="40"
              fill="#162a8a"
              transform="rotate(-38 166 118)"
            />
          </g>
        )}
      </g>
    </svg>
  );
}

/** A pencil with a face, hopping along as it draws a line. */
export function Pencil({ className = "w-56" }: Props) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 260 120"
      className={`pencil ${className}`}
      fill="none"
    >
      <path
        className="pencil-line"
        d="M14 100c22-18 40 14 62 0s40 14 62 0 34 8 52-2"
        stroke="#ffbe2e"
        strokeWidth="6"
        strokeLinecap="round"
        pathLength="100"
      />
      <g className="pencil-body">
        <g transform="rotate(38 196 62)">
          <rect x="170" y="-6" width="34" height="22" rx="8" fill="#ff7a90" />
          <rect x="170" y="14" width="34" height="10" fill="#c9d2ee" />
          <rect x="170" y="24" width="34" height="62" fill="#ffbe2e" />
          <rect x="181" y="24" width="12" height="62" fill="#ffd266" />
          <path d="M170 86h34l-17 30z" fill="#f3d2a2" />
          <path d="M181 106h12l-6 10z" fill="#0b1230" />
          <circle cx="180" cy="46" r="3.5" fill="#0b1230" />
          <circle cx="194" cy="46" r="3.5" fill="#0b1230" />
          <path
            d="M180 56c4 5 10 5 14 0"
            stroke="#0b1230"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}

/** Three alphabet blocks that take turns to jump. */
export function Blocks({ className = "w-48" }: Props) {
  const blocks = [
    { letter: "A", fill: "#e0202f", x: 6, rotate: -8 },
    { letter: "B", fill: "#ffbe2e", x: 70, rotate: 5 },
    { letter: "C", fill: "#0f9d8a", x: 134, rotate: -4 },
  ];
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 96"
      className={`blocks ${className}`}
      fill="none"
    >
      {blocks.map((block, index) => (
        <g
          key={block.letter}
          className="block-hop"
          style={{ "--n": index } as React.CSSProperties}
        >
          <g transform={`rotate(${block.rotate} ${block.x + 30} 56)`}>
            <rect
              x={block.x}
              y="26"
              width="60"
              height="60"
              rx="12"
              fill={block.fill}
            />
            <rect
              x={block.x + 6}
              y="32"
              width="48"
              height="48"
              rx="8"
              fill="#fff"
              opacity=".22"
            />
            <text
              x={block.x + 30}
              y="71"
              textAnchor="middle"
              fontSize="40"
              fontWeight="800"
              fill="#fff"
              fontFamily="var(--font-display)"
            >
              {block.letter}
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}

/** A paper plane looping across a section. */
export function PaperPlane({ className = "w-16" }: Props) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 64"
      className={`plane ${className}`}
      fill="none"
    >
      <path d="M4 30 60 6 44 58 30 38z" fill="#fff" />
      <path d="M30 38 60 6 24 34z" fill="#c9d6ff" />
      <path d="M30 38v16l8-10z" fill="#9db2f5" />
    </svg>
  );
}
