interface GoldBackgroundProps {
  intensity?: 'light' | 'medium' | 'heavy';
  showCoins?: boolean;
  showParticles?: boolean;
}

/** Quiet luxury wash — no floating icons or emoji jewellery. */
export default function GoldBackground(_props: GoldBackgroundProps) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      <div className="absolute inset-0 bg-[#FFF8EE]" />
      <div className="absolute -top-24 right-0 w-[42vw] h-[42vw] max-w-[520px] max-h-[520px] rounded-full bg-[#F0C75E]/28 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[36vw] h-[36vw] max-w-[420px] max-h-[420px] rounded-full bg-[#FFE9A3]/40 blur-3xl" />
    </div>
  );
}
