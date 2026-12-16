import { PiArrowsLeftRight, PiLockKey, PiSparkle } from "react-icons/pi";

const examples = [
  { label: "Transfer", icon: PiArrowsLeftRight, value: "$12,450.00", y: 173, delay: -1 },
  { label: "AI prompt", icon: PiSparkle, value: "Review my NDA", y: 477, delay: -4 },
];

// Draw the upper stream once. Reflect it for the prompt so both meet at the mark.
function strand(t: number) {
  const x = 322 + 72 * t;
  const y = 173 + 95 * t;
  const waist = 325 - 142 * t;
  return `M142 173 C${x} ${y} ${290 + t * 64} ${waist} 450 325
    C${610 - t * 64} ${waist} ${900 - x} ${y} 758 173`;
}

function Stream({ label, icon: Icon, value, y, delay }: typeof examples[number]) {
  const textY = y < 325 ? y - 98 : y + 65;
  return (
    <g>
      <g transform={y < 325 ? undefined : "translate(0 650) scale(1 -1)"} fill="none" strokeLinecap="round">
        <g className="network-silk" style={{ animationDelay: `${delay}s` }}>
          {Array.from({ length: 43 }, (_, i) => {
            const t = (i - 21) / 21;
            return <path key={i} d={strand(t)} stroke="url(#flow-ink)" strokeWidth="1.25"
              opacity={0.68 - Math.abs(t) * 0.52} />;
          })}
        </g>
        {[-0.64, -0.36, 0, 0.38, 0.72].map((t, i) => (
          <path key={t} d={strand(t)} pathLength="100" className="network-packet"
            stroke={i === 2 ? "#007df6" : i % 2 ? "#fff" : "#30b2ff"} strokeWidth={i === 2 ? 3.5 : 2}
            strokeDasharray={i === 2 ? "12 110" : "7 110"}
            style={{ animationDelay: `${delay - (i - 2) * 0.55}s` }} />
        ))}
        <path d={strand(0)} pathLength="100" className="network-packet network-head"
          stroke="#007df6" strokeWidth="10" strokeDasharray=".01 120" style={{ animationDelay: `${delay}s` }} />
        {[142, 758].map(x => (
          <g key={x} transform={`translate(${x} 173)`}>
            <circle r="13" fill="white" stroke="#a7cdf4" strokeWidth="1.5" />
            <circle r="7" fill={x === 142 ? "#162639" : "#159fff"} />
          </g>
        ))}
      </g>
      <g transform={`translate(142 ${textY})`}>
        <Icon x="-89" y="-23" width="28" height="28" color="#247dbf" />
        <text className="network-name" x="18">{label}</text>
        <text y="48">{value}</text>
      </g>
      <g transform={`translate(758 ${textY})`}>
        <PiLockKey color="#0878b5" x="-92" y="-23" width="28" height="28" />
        <text className="network-name" x="17">Encrypted</text>
        {Array.from({ length: 12 }, (_, i) => (
          <circle key={i} cx={i * 17 - 93.5} cy="37" r="5.5" fill="#279fea" className="network-code"
            style={{ animationDelay: `${delay - 0.5 - i * 0.075}s` }} />
        ))}
      </g>
    </g>
  );
}

export default function HeroNetworkAnimation() {
  return (
    <svg viewBox="0 0 900 650" className="network-diagram w-full h-auto block" role="img"
      aria-label="Fairblock protects sensitive information, from a financial transfer amount to the contents of an AI prompt.">
      <defs>
        <linearGradient id="flow-ink">
          <stop stopColor="#a9dfff" />
          <stop offset=".17" stopColor="#4999ff" />
          <stop offset=".34" stopColor="#67e0ff" />
          <stop offset=".55" stopColor="#6876ff" />
          <stop offset=".78" stopColor="#46dfff" />
          <stop offset="1" stopColor="#008dff" />
        </linearGradient>
        <radialGradient id="flow-halo">
          <stop stopColor="#54baff" stopOpacity=".8" />
          <stop offset=".45" stopColor="#96dfff" stopOpacity=".32" />
          <stop offset=".72" stopColor="#c4d5ff" stopOpacity=".17" />
          <stop offset="1" stopColor="#e0f5ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="flow-rim" x2=".4" y2="1">
          <stop stopColor="#80b2eb" />
          <stop offset=".19" stopColor="white" />
          <stop offset=".38" stopColor="#80ebff" />
          <stop offset=".55" stopColor="#5381ec" />
          <stop offset=".72" stopColor="#fff" />
          <stop offset=".92" stopColor="#8abaff" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <radialGradient id="flow-glass" cx=".43" cy=".32" r=".69">
          <stop stopColor="#334862" />
          <stop offset=".63" stopColor="#0b192d" />
          <stop offset=".83" stopColor="#133255" />
          <stop offset=".94" stopColor="#286cb7" />
          <stop offset="1" stopColor="#91ecff" />
        </radialGradient>
        <radialGradient id="flow-light">
          <stop stopColor="white" stopOpacity=".44" />
          <stop offset="1" stopColor="#bce6ff" stopOpacity="0" />
        </radialGradient>
        <pattern id="flow-dots" width="17" height="17" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1.35" fill="#69ace4" />
        </pattern>
        <mask id="flow-fade"><circle cx="450" cy="325" r="320" fill="url(#flow-halo)" /></mask>
      </defs>
      <ellipse cx="450" cy="325" rx="430" ry="324" fill="url(#flow-halo)" />
      <rect width="900" height="650" mask="url(#flow-fade)" fill="url(#flow-dots)" />
      {examples.map(example => <Stream key={example.label} {...example} />)}
      <g transform="translate(450 325)">
        <g fill="none" stroke="#63b7ed">
          <circle r="190" opacity=".22" />
          <circle r="148" strokeWidth="6" pathLength="360" strokeDasharray=".4 3.6" opacity=".55" />
          <circle r="123" opacity=".6" />
          <circle className="network-pulse" r="100" strokeWidth="2" />
          <g className="network-orbit">
            <circle r="123" stroke="url(#flow-ink)" strokeWidth="2" pathLength="100" strokeDasharray="12 38" />
            <circle cx="123" r="5" fill="#249fff" stroke="#fff" strokeWidth="2" />
            <circle cx="-123" r="5" fill="#249fff" stroke="#fff" strokeWidth="2" />
          </g>
        </g>
        <circle r="104" fill="white" fillOpacity=".52" stroke="white" strokeWidth="2" />
        <circle r="92" fill="url(#flow-glass)" stroke="url(#flow-rim)" strokeWidth="7" />
        <ellipse cx="-12" cy="-56" rx="65" ry="32" fill="url(#flow-light)" transform="rotate(-14)" />
        <path d="M-76 -39 A86 86 0 0 1 20 -83" stroke="white" opacity=".48" strokeWidth="3" fill="none" />
        <svg x="-37" y="-37" width="74" height="74" viewBox="0 0 91 91" overflow="hidden">
          <image href="/common/fairblock-logo.svg" width="506" height="94" />
        </svg>
      </g>
    </svg>
  );
}
