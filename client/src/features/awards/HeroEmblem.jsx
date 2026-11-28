import styles from './HeroEmblem.module.css';

const CENTRE = 160;
const WREATH_RADIUS = 104;
const LEAVES_PER_SIDE = 9;

const LEAF_TILT = 28;

// Leaves sit along an arc on each side, lying with the curve and tilted outwards like a laurel wreath.
function wreathLeaves() {
  const leaves = [];
  for (let index = 0; index < LEAVES_PER_SIDE; index += 1) {
    const angle = 112 + index * 15;
    for (const side of [1, -1]) {
      const positionAngle = side === 1 ? angle : 180 - angle;
      const radians = (positionAngle * Math.PI) / 180;
      leaves.push({
        key: `${side}-${index}`,
        x: CENTRE + WREATH_RADIUS * Math.cos(radians),
        y: CENTRE + WREATH_RADIUS * Math.sin(radians),
        rotation: positionAngle - side * LEAF_TILT,
      });
    }
  }
  return leaves;
}

export default function HeroEmblem() {
  return (
    <svg className={styles.emblem} viewBox="0 0 320 320" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="emblem-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ead08a" />
          <stop offset="50%" stopColor="#c9a227" />
          <stop offset="100%" stopColor="#a8841b" />
        </linearGradient>
        <radialGradient id="emblem-glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="rgba(201,162,39,0.28)" />
          <stop offset="100%" stopColor="rgba(201,162,39,0)" />
        </radialGradient>
      </defs>

      <circle cx={CENTRE} cy={CENTRE} r="150" fill="url(#emblem-glow)" />
      <circle
        cx={CENTRE}
        cy={CENTRE}
        r="136"
        fill="none"
        stroke="url(#emblem-gold)"
        strokeOpacity="0.35"
      />
      <circle
        cx={CENTRE}
        cy={CENTRE}
        r="126"
        fill="none"
        stroke="url(#emblem-gold)"
        strokeOpacity="0.6"
        strokeDasharray="1 7"
        strokeLinecap="round"
      />

      <g fill="url(#emblem-gold)">
        {wreathLeaves().map((leaf) => (
          <ellipse
            key={leaf.key}
            cx={leaf.x}
            cy={leaf.y}
            rx="5"
            ry="13"
            transform={`rotate(${leaf.rotation} ${leaf.x} ${leaf.y})`}
            opacity="0.9"
          />
        ))}
      </g>

      <circle
        cx={CENTRE}
        cy={CENTRE}
        r="70"
        fill="rgba(44,8,16,0.55)"
        stroke="url(#emblem-gold)"
        strokeWidth="1.5"
      />
      <polygon
        points="160 104 168.4 121.4 187 123.8 173.5 137 176.8 155.6 160 146.4 143.2 155.6 146.5 137 133 123.8 151.6 121.4"
        fill="url(#emblem-gold)"
      />
      <text x={CENTRE} y="190" textAnchor="middle" className={styles.year}>
        2026
      </text>
      <text x={CENTRE} y="208" textAnchor="middle" className={styles.caption}>
        OCAI AWARDS
      </text>
    </svg>
  );
}
