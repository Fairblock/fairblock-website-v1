// Short hex excerpts from sample ciphertext for the illustration.
const examples = [
  { label: "Onchain Finance", value: "Stablecoin transfer", ciphertext: "d80c349625d5f2", y: 183, delay: -1 },
  { label: "AI Inference", value: "Review my financials", ciphertext: "af14440a408416", y: 467, delay: -6 },
];

// Both streams pass through the same loop, reflected about its horizontal axis.
function strand(t: number) {
  const x = 322 + 28 * t;
  const y = 183 + 54 * t;
  const waist = 325 - 95 * t;
  return `M173 183 C${x} ${y} 290 ${waist} 450 325 C610 ${waist} ${900 - x} ${y} 727 183`;
}

function Stream({ label, value, ciphertext, y, delay }: typeof examples[number]) {
  const textY = y < 325 ? y - 99 : y + 57;
  return (
    <g>
      <g transform={y < 325 ? undefined : "translate(0 650) scale(1 -1)"} fill="none">
        {Array.from({ length: 17 }, (_, i) => (
          <path key={i} d={strand((i - 8) / 8)} stroke="#799db9" strokeOpacity=".39" strokeWidth=".95" />
        ))}
        <path d={strand(0)} pathLength="100" className="network-packet"
          stroke="#247fb4" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="14 110"
          style={{ animationDelay: `${delay}s` }} />
        {[173, 727].map(x => (
          <g key={x} transform={`translate(${x} 183)`}>
            <circle r="10" fill="white" stroke="#a2bace" />
            <circle r="5" fill={x === 173 ? "#172737" : "#388ab8"} />
          </g>
        ))}
      </g>
      <g transform={`translate(173 ${textY})`}>
        <text className="network-name">{label}</text>
        <text y="47">{value}</text>
      </g>
      <g transform={`translate(727 ${textY})`}>
        <text className="network-name">Encrypted</text>
        <text y="47" className="network-code" style={{ animationDelay: `${delay}s` }}>
          {ciphertext}
        </text>
      </g>
    </g>
  );
}

// Offset the contours through the waist so the two lobes fold over each other.
function FoldedRibbon() {
  return (
    <g transform="translate(450 325)" fill="none">
      <defs>
        <linearGradient id="ribbon-ink" x1="0" y1="0" x2=".9" y2="1">
          <stop stopColor="#b767ce" />
          <stop offset=".15" stopColor="#8262db" />
          <stop offset=".30" stopColor="#388dea" />
          <stop offset=".43" stopColor="#28c9bb" />
          <stop offset=".54" stopColor="#5969cf" />
          <stop offset=".65" stopColor="#8a66d7" />
          <stop offset=".80" stopColor="#30bdde" />
          <stop offset=".92" stopColor="#577bd8" />
          <stop offset="1" stopColor="#ac6ecb" />
        </linearGradient>
      </defs>
      {Array.from({ length: 59 }, (_, i) => {
        const t = (i - 29) / 29;
        const w = 125 + 27 * t;
        const h = 151 + 28 * t;
        const z = t * 45;
        return (
          <g key={i} transform={`rotate(${t * 28})`}>
            <path className="network-fold" style={{ animationDelay: `${-i * 0.16}s, ${-i * 0.16 - 3.2}s` }}
              stroke="url(#ribbon-ink)" strokeWidth="1.65" opacity=".54"
              d={`M0 ${-h} C${w} ${-h} ${w} -62 ${z} 0
                S${-w} ${h} 0 ${h} C${w} ${h} ${w} 62 ${-z} 0
                S${-w} ${-h} 0 ${-h}Z`} />
          </g>
        );
      })}
    </g>
  );
}

export default function HeroNetworkAnimation() {
  return (
    <svg viewBox="0 0 900 650" className="network-diagram w-full h-auto block" role="img"
      aria-label="Fairblock protects sensitive information, from a stablecoin transfer to the contents of an AI prompt.">
      {examples.map(example => <Stream key={example.label} {...example} />)}
      <FoldedRibbon />
    </svg>
  );
}
