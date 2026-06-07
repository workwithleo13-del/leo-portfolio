import React, { useEffect, useRef } from 'react';

const row1Images = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif"
];

const row2Images = [
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif"
];

const tripledRow1 = [...row1Images, ...row1Images, ...row1Images];
const tripledRow2 = [...row2Images, ...row2Images, ...row2Images];

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      
      // Calculate scroll offset based on section scroll position
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      // Update positions directly via ref style to bypass React state overhead
      if (row1Ref.current) {
        row1Ref.current.style.transform = `translateX(${offset - 400}px) translateZ(0)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translateX(${-(offset - 400)}px) translateZ(0)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial position on load
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div id="projects" className="relative">
      {/* Anchor for projects navigation */}
    <section 
      ref={sectionRef}
      className="w-full bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden flex flex-col gap-3 select-none"
    >
      {/* Row 1 (Moves RIGHT on scroll) */}
      <div 
        ref={row1Ref}
        className="flex gap-3 will-change-transform"
        style={{ transform: 'translateX(-400px) translateZ(0)' }}
      >
        {tripledRow1.map((url, i) => (
          <div 
            key={`r1-${i}`}
            className="w-[280px] h-[180px] sm:w-[360px] sm:h-[230px] md:w-[420px] md:h-[270px] flex-shrink-0 rounded-2xl overflow-hidden bg-[#111111]"
          >
            <img 
              src={url}
              alt={`Shopify Dev Work ${i + 1}`}
              className="w-full h-full object-cover pointer-events-none"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Row 2 (Moves LEFT on scroll) */}
      <div 
        ref={row2Ref}
        className="flex gap-3 will-change-transform"
        style={{ transform: 'translateX(400px) translateZ(0)' }}
      >
        {tripledRow2.map((url, i) => (
          <div 
            key={`r2-${i}`}
            className="w-[280px] h-[180px] sm:w-[360px] sm:h-[230px] md:w-[420px] md:h-[270px] flex-shrink-0 rounded-2xl overflow-hidden bg-[#111111]"
          >
            <img 
              src={url}
              alt={`Shopify Dev Work ${i + 12}`}
              className="w-full h-full object-cover pointer-events-none"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
    </div>
  );
};
