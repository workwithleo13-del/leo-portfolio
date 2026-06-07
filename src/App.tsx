import { HeroSection } from './sections/HeroSection';
import { MarqueeSection } from './sections/MarqueeSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { FadeIn } from './components/FadeIn';

function App() {
  return (
    <div className="relative w-full overflow-x-clip bg-[#0C0C0C] text-[#D7E2EA] font-sans antialiased">
      
      {/* Page Sections */}
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />

      {/* Contact Footer */}
      <footer 
        id="contact" 
        className="w-full bg-[#0C0C0C] px-6 md:px-10 py-16 sm:py-24 border-t border-[#151515] flex flex-col items-center justify-center text-center relative z-40 select-none"
      >
        <FadeIn delay={0.1} y={20}>
          <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA] opacity-60 mb-2 block">
            Have a project in mind?
          </span>
        </FadeIn>
        
        <div className="overflow-hidden mb-8 sm:mb-12">
          <FadeIn delay={0.2} y={30}>
            <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[8vw] sm:text-[6vw] md:text-[5vw] lg:text-[4vw]">
              Let&apos;s build something great
            </h2>
          </FadeIn>
        </div>

        <FadeIn delay={0.3} y={20} className="mb-12">
          <a 
            href="mailto:hello@leo.dev"
            className="text-[#D7E2EA] font-medium text-xl sm:text-2xl md:text-3xl lg:text-4xl hover:opacity-85 transition-opacity"
          >
            hello@leo.dev
          </a>
        </FadeIn>

        <FadeIn delay={0.4} y={20}>
          <div className="flex gap-6 sm:gap-10 mb-10 text-xs sm:text-sm">
            {['Twitter', 'LinkedIn', 'GitHub'].map((social) => (
              <a 
                key={social} 
                href={`https://${social.toLowerCase()}.com`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D7E2EA] opacity-75 hover:opacity-100 uppercase tracking-widest transition-opacity"
              >
                {social}
              </a>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.5} y={10}>
          <p className="text-[10px] sm:text-xs text-[#D7E2EA] opacity-40 uppercase tracking-wider">
            &copy; 2026 Leo -- Shopify Developer. All rights reserved.
          </p>
        </FadeIn>
      </footer>

    </div>
  );
}

export default App;
