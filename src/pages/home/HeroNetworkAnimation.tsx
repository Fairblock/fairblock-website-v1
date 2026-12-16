import { PiLockKeyFill } from "react-icons/pi";

const examples = [
  { label: "Transfer", value: "$12,450.00", y: 173, delay: -1 },
  { label: "AI prompt", value: "Review my NDA", y: 477, delay: -4 },
];

function Stream({ label, value, y, delay }: typeof examples[number]) {
  // Mirror each strand around the center so both examples share one core.
  const strand = (spread: number) => {
    const edge = y + spread;
    const waist = 325 - spread;
    return `M142 ${y} C340 ${edge} 286 ${waist} 450 325
      C614 ${waist} 560 ${edge} 758 ${y}`;
  };
  const path = strand(0);
  const textY = y < 325 ? y - 95 : y + 62;
  return (
    <g>
      <g fill="none" strokeLinecap="round">
        {Array.from({ length: 25 }, (_, i) => (
          <path key={i} d={strand((i - 12) * 6)} stroke="url(#flow-ink)" strokeOpacity=".48" />
        ))}
        <path d={path} stroke="#91ceef" strokeWidth="1.6" />
        <g className="network-packet" style={{ animationDelay: `${delay}s` }} stroke="#119ff6">
          <path d={path} pathLength="100" strokeWidth="12" strokeOpacity=".12" strokeDasharray="10 110" />
          <path d={path} pathLength="100" strokeWidth="3" strokeDasharray="9 110" />
          <path d={path} pathLength="100" strokeWidth="10" strokeDasharray=".01 119" className="network-head" />
        </g>
      </g>
      <circle cx="142" cy={y} r="6" fill="#14202c" />
      <circle cx="758" cy={y} r="7" fill="#0ba8fb" />
      <circle cx="758" cy={y} r="13" stroke="#71cfff" fill="none" />
      <g transform={`translate(142 ${textY})`}>
        <text className="network-name">{label}</text>
        <text y="43">{value}</text>
      </g>
      <g transform={`translate(758 ${textY})`}>
        <text className="network-name" x="14">Encrypted</text>
        <PiLockKeyFill color="#0878b5" x="-95" y="-21" width="25" height="25" />
        {Array.from({ length: 20 }, (_, i) => (
          <rect key={i} x={i * 11 - 108} y="21" width="7" height="26" rx="3.5"
            fill="#159eea" className="network-code"
            style={{ animationDelay: `${delay - 2.35 - i * 0.065}s`, opacity: 0.45 + (i * 7 % 11) / 20 }} />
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
        <linearGradient id="flow-veil" x2="0" y2="1">
          <stop stopColor="#64c5ff" stopOpacity="0" />
          <stop offset=".5" stopColor="#4bbcff" stopOpacity=".45" />
          <stop offset="1" stopColor="#64c5ff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="flow-ink">
          <stop stopColor="#9aabc1" />
          <stop offset=".48" stopColor="#15afff" />
          <stop offset="1" stopColor="#61c7fc" />
        </linearGradient>
        <radialGradient id="flow-halo">
          <stop stopColor="#7cd4ff" stopOpacity=".62" />
          <stop offset=".55" stopColor="#b7e7ff" stopOpacity=".28" />
          <stop offset="1" stopColor="#e0f5ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="flow-rim" x2=".25" y2="1">
          <stop stopColor="white" />
          <stop offset=".38" stopColor="#78cafa" />
          <stop offset=".6" stopColor="#eafaff" />
          <stop offset="1" stopColor="#379ce4" />
        </linearGradient>
        <radialGradient id="flow-glass" cx=".4" cy=".28" r=".75">
          <stop stopColor="white" />
          <stop offset=".74" stopColor="#f4fbff" />
          <stop offset=".94" stopColor="#c7eaff" />
          <stop offset="1" stopColor="white" />
        </radialGradient>
        <pattern id="flow-dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="1.2" fill="#569fcc" />
        </pattern>
        <mask id="flow-fade"><circle cx="450" cy="325" r="320" fill="url(#flow-halo)" /></mask>
      </defs>
      <circle cx="450" cy="325" r="320" fill="url(#flow-halo)" />
      <rect width="900" height="650" mask="url(#flow-fade)" fill="url(#flow-dots)" />
      <g fill="none" stroke="url(#flow-veil)" strokeWidth="1.2">
        {Array.from({ length: 41 }, (_, i) => {
          const x = (i - 20) * 6;
          return <path key={i} d={`M${450 + x} 5 C${450 - x * 1.8} 235 ${450 + x * 1.8} 415 ${450 - x} 645`} />;
        })}
      </g>
      {examples.map(example => <Stream key={example.label} {...example} />)}
      <g transform="translate(450 325)">
        <g fill="none" stroke="#60baf2">
          <circle r="158" opacity=".28" />
          <circle r="126" strokeWidth="7" strokeDasharray="1 7" opacity=".6" />
          <circle className="network-orbit" r="126" strokeWidth="2" pathLength="100" strokeDasharray="7 18" />
          <circle className="network-pulse" r="88" strokeWidth="2" />
        </g>
        <circle r="95" fill="white" fillOpacity=".55" stroke="white" strokeWidth="2" />
        <circle r="83" fill="url(#flow-glass)" stroke="url(#flow-rim)" strokeWidth="6" />
        <svg x="-36" y="-36" width="72" height="72" viewBox="0 0 91 91" className="invert">
          <image href="/common/fairblock-logo.svg" width="506" height="94" />
        </svg>
      </g>
    </svg>
  );
}
