import React from 'react';
import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';
import { Magnet } from '../components/Magnet';

export const HeroSection: React.FC = () => {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0C0C0C] select-none">
      
      {/* NAVBAR */}
      <FadeIn delay={0} y={-20} as="nav" className="w-full z-30">
        <div className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8 w-full">
          <div className="font-bold tracking-widest text-[#D7E2EA] text-sm md:text-lg lg:text-[1.4rem]">
            LEO.DEV
          </div>
          <div className="flex gap-4 sm:gap-6 md:gap-10">
            {['About', 'Services', 'Projects'].map((item) => (
              <button
                key={item}
                onClick={() => handleScroll(item.toLowerCase())}
                className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-lg lg:text-[1.1rem] transition-opacity duration-200 hover:opacity-70"
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => handleScroll('contact')}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-lg lg:text-[1.1rem] transition-opacity duration-200 hover:opacity-70"
            >
              Contact
            </button>
          </div>
        </div>
      </FadeIn>

      {/* HERO PORTRAIT (Centered Absolutely) */}
<div className="absolute left-1/2 -translate-x-1/2 z-10 bottom-0 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px]">
        <FadeIn delay={0.6} y={30} className="w-full">
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="w-full"
          >
            <img
                              src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
              alt="Leo Portrait"
              className="w-full h-auto pointer-events-none"
              loading="eager"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* HERO HEADING (Massive Centered text) */}
      <div className="flex-grow flex items-center justify-center relative z-20 pointer-events-none mt-12 sm:mt-16 md:mt-20">
        <div className="w-full text-center overflow-hidden py-4">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full
              text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw] mt-6 sm:mt-4 md:-mt-5 select-none"
            >
              Hi, i&apos;m leo
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="w-full z-20 px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 flex justify-between items-end">
        {/* Left text */}
        <FadeIn delay={0.35} y={20}>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug 
            text-[0.65rem] sm:text-xs md:text-sm lg:text-base
            max-w-[160px] sm:max-w-[220px] md:max-w-[260px] text-left"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            a shopify developer driven by crafting high-converting stores that drive real revenue
          </p>
        </FadeIn>

        {/* Right button */}
        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={() => handleScroll('contact')} />
        </FadeIn>
      </div>

    </section>
  );
};
