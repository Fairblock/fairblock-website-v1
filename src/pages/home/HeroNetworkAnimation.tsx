import { PiLockKey } from "react-icons/pi";

const examples = [
  { label: "Transfer", value: "$12,450.00", y: 183, delay: -1 },
  { label: "AI prompt", value: "Review my NDA", y: 467, delay: -6 },
];

// Both streams pass through the same seal, reflected about its horizontal axis.
function strand(t: number) {
  const x = 320 + 28 * t;
  const y = 183 + 54 * t;
  const waist = 325 - 95 * t;
  return `M150 183 C${x} ${y} 290 ${waist} 450 325 C610 ${waist} ${900 - x} ${y} 750 183`;
}

function Stream({ label, value, y, delay }: typeof examples[number]) {
  const textY = y < 325 ? y - 99 : y + 57;
  return (
    <g>
      <g transform={y < 325 ? undefined : "translate(0 650) scale(1 -1)"} fill="none">
        {Array.from({ length: 17 }, (_, i) => (
          <path key={i} d={strand((i - 8) / 8)} stroke="#799db9" strokeOpacity=".52" strokeWidth=".95" />
        ))}
        <path d={strand(0)} pathLength="100" className="network-packet"
          stroke="#247fb4" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="14 110"
          style={{ animationDelay: `${delay}s` }} />
        {[150, 750].map(x => (
          <g key={x} transform={`translate(${x} 183)`}>
            <circle r="10" fill="white" stroke="#a2bace" />
            <circle r="5" fill={x === 150 ? "#172737" : "#388ab8"} />
          </g>
        ))}
      </g>
      <g transform={`translate(150 ${textY})`}>
        <text className="network-name">{label}</text>
        <text y="47">{value}</text>
      </g>
      <g transform={`translate(750 ${textY})`}>
        <text className="network-name">Encrypted</text>
        <PiLockKey x="-101" y="20" width="30" height="30" color="#274c67" />
        {Array.from({ length: 10 }, (_, i) => (
          <circle key={i} cx={i * 17 - 53} cy="36" r="4.5" fill="#406a88" className="network-code"
            style={{ animationDelay: `${delay + i * 0.06}s` }} />
        ))}
      </g>
    </g>
  );
}

export default function HeroNetworkAnimation() {
  return (
    <svg viewBox="0 0 900 650" className="network-diagram w-full h-auto block" role="img"
      aria-label="Fairblock protects sensitive information, from a financial transfer amount to the contents of an AI prompt.">
      {examples.map(example => <Stream key={example.label} {...example} />)}
      <g transform="translate(450 325)">
        {/* Fine intersecting ovals echo the engraving on a banknote. */}
        <g fill="none" stroke="#8eb1cb" strokeWidth=".9">
          {Array.from({ length: 36 }, (_, i) => (
            <ellipse key={i} rx="129" ry="94" transform={`rotate(${i * 5})`} opacity=".65" />
          ))}
        </g>
        <circle r="95" fill="white" stroke="#a3bdce" />
        <circle r="86" fill="#f9fcfe" stroke="#c3d6e3" />
        <svg x="-34" y="-34" width="68" height="68" viewBox="0 0 91 91" overflow="hidden">
          <image href="/common/fairblock-logo.svg" width="506" height="94" className="invert" />
        </svg>
      </g>
    </svg>
  );
}
