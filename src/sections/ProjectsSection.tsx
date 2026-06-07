import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LiveProjectButton } from '../components/LiveProjectButton';
import { FadeIn } from '../components/FadeIn';

interface ProjectItem {
  num: string;
  category: string;
  name: string;
  img1: string;
  img2: string;
  img3: string;
}

const projectsData: ProjectItem[] = [
  {
    num: "01",
    category: "Shopify Store",
    name: "Coming Soon",
    img1: "https://placehold.co/600x230/111111/BBCCD7?text=Project+01+A",
    img2: "https://placehold.co/600x340/0a0a0a/BBCCD7?text=Project+01+B",
    img3: "https://placehold.co/800x600/111111/BBCCD7?text=Project+01+C"
  },
  {
    num: "02",
    category: "Shopify Store",
    name: "Coming Soon",
    img1: "https://placehold.co/600x230/111111/BBCCD7?text=Project+02+A",
    img2: "https://placehold.co/600x340/0a0a0a/BBCCD7?text=Project+02+B",
    img3: "https://placehold.co/800x600/111111/BBCCD7?text=Project+02+C"
  },
  {
    num: "03",
    category: "Shopify Store",
    name: "Coming Soon",
    img1: "https://placehold.co/600x230/111111/BBCCD7?text=Project+03+A",
    img2: "https://placehold.co/600x340/0a0a0a/BBCCD7?text=Project+03+B",
    img3: "https://placehold.co/800x600/111111/BBCCD7?text=Project+03+C"
  }
];

interface ProjectCardProps extends ProjectItem {
  index: number;
  totalCards: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  index,
  totalCards,
  num,
  category,
  name,
  img1,
  img2,
  img3,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Scale down older cards as new ones stack on top
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-[85vh] flex justify-center items-start pt-10"
      style={{
        position: 'sticky',
        top: `${96 + index * 28}px`, // Sticky header offset
      }}
    >
      <motion.div
        style={{ scale }}
        className="w-full max-w-5xl rounded-[30px] sm:rounded-[40px] md:rounded-[50px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col gap-6 shadow-[0_-20px_50px_rgba(0,0,0,0.7)] origin-top"
      >
        {/* Top row details */}
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-10">
            {/* Number */}
            <span 
              className="font-black text-[#D7E2EA] leading-none select-none"
              style={{ fontSize: 'clamp(2rem, 6vw, 80px)' }}
            >
              {num}
            </span>
            {/* Labels */}
            <div className="flex flex-col text-left">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA] opacity-65">
                {category}
              </span>
              <h3 className="font-bold uppercase text-[#D7E2EA] text-lg sm:text-xl md:text-2xl lg:text-3xl">
                {name}
              </h3>
            </div>
          </div>
          {/* Button */}
          <LiveProjectButton />
        </div>

        {/* Bottom row: Image grid (Left 40% vs Right 60%) */}
        <div className="grid grid-cols-12 gap-3 sm:gap-4 md:gap-6 w-full items-stretch">
          {/* Left Column (Colspan 5) */}
          <div className="col-span-5 flex flex-col gap-3 sm:gap-4 md:gap-6 justify-between">
            <img 
              src={img1} 
              alt={`${name} preview A`} 
              className="w-full object-cover rounded-[20px] sm:rounded-[30px] md:rounded-[40px] border border-[#1a1a1a]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
              loading="lazy"
            />
            <img 
              src={img2} 
              alt={`${name} preview B`} 
              className="w-full object-cover rounded-[20px] sm:rounded-[30px] md:rounded-[40px] border border-[#1a1a1a]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
              loading="lazy"
            />
          </div>
          
          {/* Right Column (Colspan 7) */}
          <div className="col-span-7">
            <img 
              src={img3} 
              alt={`${name} preview C`} 
              className="w-full h-full min-h-[300px] object-cover rounded-[20px] sm:rounded-[30px] md:rounded-[40px] border border-[#1a1a1a]"
              loading="lazy"
            />
          </div>
        </div>

      </motion.div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  return (
    <section 
      id="projects" 
      className="bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 pt-20 pb-28 relative z-30 px-5 sm:px-8 md:px-10 select-none overflow-hidden"
    >
      <div className="max-w-5xl mx-auto w-full">
        
        {/* HEADING */}
        <div className="mb-10 text-center overflow-hidden">
          <FadeIn delay={0} y={40}>
            <h2 
              className="hero-heading font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              Projects
            </h2>
          </FadeIn>
        </div>

        {/* STICKY CARDS */}
        <div className="flex flex-col">
          {projectsData.map((project, index) => (
            <ProjectCard 
              key={project.num}
              index={index}
              totalCards={projectsData.length}
              {...project}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
