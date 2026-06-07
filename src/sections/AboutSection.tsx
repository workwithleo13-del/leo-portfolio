import React from 'react';
import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';
import { AnimatedText } from '../components/AnimatedText';

export const AboutSection: React.FC = () => {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="about" 
      className="relative min-h-screen w-full flex flex-col justify-center items-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 overflow-hidden select-none z-20"
    >
      
      {/* DECORATIVE 3D IMAGES */}
      {/* Top Left - Moon */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px] pointer-events-none z-0">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img 
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png" 
            alt="3D Moon Icon" 
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom Left - 3D Object */}
      <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px] pointer-events-none z-0">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img 
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png" 
            alt="3D Object Icon" 
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Top Right - Lego Icon */}
      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px] pointer-events-none z-0">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img 
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png" 
            alt="3D Lego Icon" 
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom Right - 3D Group */}
      <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px] pointer-events-none z-0">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img 
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png" 
            alt="3D Group Icon" 
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* CONTENT WRAPPER */}
      <div className="flex flex-col items-center z-10 max-w-4xl w-full text-center">
        
        {/* HEADING */}
        <div className="mb-10 sm:mb-14 md:mb-16 overflow-hidden">
          <FadeIn delay={0} y={40}>
            <h2 
              className="hero-heading font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 10vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>
        </div>

        {/* PARAGRAPH */}
        <div className="mb-16 sm:mb-20 md:mb-24 w-full flex justify-center px-4">
          <AnimatedText 
            text="With over 1.5 years of experience in Shopify development, i focus on building high-converting stores, custom Liquid themes, and seamless user experiences. I truly enjoy working with brands that want to stand out and sell more online. Let's build something incredible together!"
            className="text-[#D7E2EA] font-medium leading-relaxed max-w-[650px] text-center"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' } as React.CSSProperties}
          />
        </div>

        {/* CONTACT BUTTON */}
        <FadeIn delay={0.2} y={20}>
          <ContactButton onClick={() => handleScroll('contact')} />
        </FadeIn>

      </div>

    </section>
  );
};
