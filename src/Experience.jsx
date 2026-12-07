import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'lenis/dist/lenis.css';
import profile from './data/profile.json';
import { Orbit } from './Orbit';
import { MethodVisual } from './MethodVisual';
import './experience.css';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { id: '01', title: 'Business websites', label: 'An unmistakable first impression', text: 'A clear, considered website that explains what you do and gives the right people an easy way to reach you.', tags: ['Web design', 'Front-end development', 'Responsive layout'] },
  { id: '02', title: 'Online stores', label: 'A better way to browse and buy', text: 'Commerce experiences built around the products and the customer journey, with Shopify or WooCommerce where they fit.', tags: ['Storefront design', 'Shopify', 'WooCommerce'] },
  { id: '03', title: 'Custom interfaces', label: 'Made for the way you work', text: 'Tailored React interfaces and interactive features for ideas that need more than an off-the-shelf template.', tags: ['React', 'Interaction design', 'Accessibility'] },
  { id: '04', title: 'Site improvements', label: 'Make what exists work harder', text: 'Focused redesign, technical SEO and performance work to make an existing site easier to find and use.', tags: ['Technical SEO', 'Performance', 'Redesign'] },
];
const stages = [
  ['Listen', 'Start with your business, your audience and the problem the site needs to solve.'],
  ['Find the form', 'Shape the content, structure and visual direction into a clear scope.'],
  ['Build & refine', 'Develop the site, share a working preview and improve the details together.'],
  ['Launch', 'Review responsive layouts, essential functions and the handover.'],
];

function useMotionPreference() {
  const [prefersReduced, setPrefersReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [motionOn, setMotionOn] = useState(() => { try { return localStorage.getItem('leo-motion') !== 'off'; } catch { return true; } });
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  useEffect(() => { try { localStorage.setItem('leo-motion', motionOn ? 'on' : 'off'); } catch { /* optional storage */ } }, [motionOn]);
  const enabled = motionOn && !prefersReduced;
  useEffect(() => { document.documentElement.dataset.motion = enabled ? 'on' : 'off'; }, [enabled]);
  return { enabled, prefersReduced, setMotionOn };
}

function usePageMotion(enabled, scope) {
  useEffect(() => {
    if (!enabled || !scope.current) return;
    const lenis = new Lenis({ autoRaf: false, anchors: true, duration: 1.08, respectReducedMotion: true });
    const updateScroll = () => ScrollTrigger.update();
    lenis.on('scroll', updateScroll);
    const tick = time => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      gsap.fromTo('.hero-animate', { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 1.05, ease: 'power3.out', stagger: .11 });
      gsap.utils.toArray('.reveal').forEach(element => {
        gsap.fromTo(element, { y: 42, opacity: 0 }, {
          y: 0, opacity: 1, duration: .8, ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });
      gsap.to('.hero-orbit-wrap', {
        yPercent: 10, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .6 },
      });
    }, scope);
    ScrollTrigger.refresh();
    return () => {
      context.revert();
      gsap.ticker.remove(tick);
      lenis.off('scroll', updateScroll);
      lenis.destroy();
    };
  }, [enabled, scope]);
}

function IndexLine({ number, label, light = false }) {
  return <div className={'index-line' + (light ? ' index-light' : '')}><span>{number} / {label}</span><span>WORK WITH LEO</span></div>;
}

function App() {
  const scope = useRef(null);
  const { enabled, prefersReduced, setMotionOn } = useMotionPreference();
  usePageMotion(enabled, scope);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [name, setName] = useState('');
  const [need, setNeed] = useState('Website or redesign');
  const [message, setMessage] = useState('');
  const [channel, setChannel] = useState('Email');
  const [formStatus, setFormStatus] = useState('');
  useEffect(() => {
    if (!menuOpen) return;
    const close = event => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menuOpen]);
  function openDraft(event) {
    event.preventDefault();
    if (!name.trim() || !message.trim()) return;
    const draft = `Hi Leo,\n\nMy name is ${name.trim()}.\nI need: ${need}.\n\n${message.trim()}`;
    if (channel === 'WhatsApp') window.open(`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(draft)}`, '_blank', 'noopener,noreferrer');
    else window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Project enquiry — ' + need)}&body=${encodeURIComponent(draft)}`;
    setFormStatus(`${channel} draft opened. Review and send it there.`);
  }
  const navigation = [['work', 'Work'], ['services', 'Services'], ['method', 'Method'], ['about', 'About']];
  return <div ref={scope}>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="site-header-inner site-wrap">
        <a className="logo" href="#top" aria-label="Work With Leo home">workwithleo<span>✳</span></a>
        <nav className="main-nav" aria-label="Main navigation">{navigation.map(([id, label]) => <a href={'#' + id} key={id}>{label}</a>)}</nav>
        <div className="header-controls">
          <button className="motion-control" type="button" disabled={prefersReduced} aria-pressed={enabled} onClick={() => setMotionOn(value => !value)} aria-label={prefersReduced ? 'Motion disabled by system preference' : `Turn motion ${enabled ? 'off' : 'on'}`}><i className={enabled ? 'lit' : ''}/>{prefersReduced ? 'Reduced motion' : `Motion ${enabled ? 'on' : 'off'}`}</button>
          <a className="header-contact" href="#contact">Let’s talk <ArrowUpRight size={17}/></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={22}/> : <Menu size={22}/>}</button>
        </div>
      </div>
      {menuOpen && <nav className="mobile-navigation" id="mobile-navigation" aria-label="Mobile navigation">{[...navigation, ['contact', 'Contact']].map(([id, label]) => <a href={'#' + id} key={id} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={18}/></a>)}</nav>}
    </header>
    <main id="main">
      <section className="hero" id="top">
        <div className="site-wrap hero-shell">
          <div className="hero-top hero-animate"><span><i/> INDEPENDENT WEB DESIGN & DEVELOPMENT</span><span>DESIGN / COMMERCE / SEARCH</span></div>
          <div className="hero-body">
            <div className="hero-content">
              <p className="overline hero-animate">A DIGITAL PRACTICE BY LEO</p>
              <h1 className="hero-animate">A digital<br/>presence <span>worth</span><br/>remembering<span className="period">.</span></h1>
              <p className="hero-intro hero-animate">I design and build websites, online stores and custom interfaces for businesses that want to leave a distinct impression.</p>
              <div className="hero-links hero-animate"><a className="button button-lime" href="#work">See the work <ArrowUpRight size={19}/></a><a className="quiet-link" href="#contact">Tell me your idea <ArrowRight size={17}/></a></div>
            </div>
            <div className="hero-orbit-wrap"><Orbit enabled={enabled}/><div className="orbit-caption"><span>FIG. 01 / AN IDEA IN MOTION</span><span>A STUDY IN MOTION</span></div></div>
          </div>
          <div className="hero-foot"><span>DIRECT COLLABORATION, FROM BRIEF TO BUILD</span><a href="#work">SCROLL TO EXPLORE <ArrowDown size={15}/></a></div>
        </div>
      </section>

      <section className="work-section" id="work"><div className="site-wrap">
        <IndexLine number="01" label="SELECTED WORK"/>
        <div className="section-opening reveal"><h2>Proof before<br/><span>promises.</span></h2><p>A live website reference and an independent interaction study. The labels tell you exactly what each one is.</p></div>
        <article className="case case-feature reveal"><div className="case-art kav-art"><div className="case-art-top"><span>01 / LIVE WEBSITE REFERENCE</span><span>UDUMALAI, TAMIL NADU</span></div><div className="kav-sun"/><strong>Kaviaalaya</strong><div className="case-art-bottom"><span>SAREES & CHUDIDAR SETS</span><span>LIVE WEBSITE</span></div></div><div className="case-copy"><div><span className="overline">A LIVE WORK SAMPLE</span><h3>Kaviaalaya.in</h3><p>A wholesale fashion website previously shared as a Work With Leo sample. See the live site for the work itself.</p></div><a className="circle-arrow" href="https://kaviaalaya.in/" target="_blank" rel="noopener noreferrer" aria-label="Visit Kaviaalaya.in"><ArrowUpRight size={25}/></a></div></article>
        <article className="case case-study reveal"><div className="case-art aero-art"><div className="case-art-top"><span>02 / INDEPENDENT EXPERIMENT</span><span>INTERACTION STUDY</span></div><div className="aero-rings"><i/><i/><i/></div><strong>AERO<br/>DRIFT</strong><div className="case-art-bottom"><span>COLOURWAY SELECTOR</span><span>DESIGN & DEVELOPMENT</span></div></div><div className="case-copy"><div><span className="overline">INDEPENDENT STUDY, NOT CLIENT WORK</span><h3>Aero Drift</h3><p>An interactive sneaker colourway experiment in this portfolio’s source.</p></div><a className="circle-arrow" href="https://github.com/workwithleo13-del/leo-portfolio/tree/aero-drift" target="_blank" rel="noopener noreferrer" aria-label="View Aero Drift source"><ArrowUpRight size={25}/></a></div></article>
      </div></section>

      <section className="services-section" id="services"><div className="site-wrap"><IndexLine number="02" label="WHAT I CAN BUILD" light/><div className="section-opening reveal"><h2>One person.<br/><span>Many angles.</span></h2><p>Design, development and search are considered together, so the result works as a whole.</p></div><div className="service-layout"><div className="service-list" role="group" aria-label="Choose a service">{services.map((service, index) => <button className={'service-item' + (activeService === index ? ' active' : '')} key={service.id} type="button" aria-pressed={activeService === index} onClick={() => setActiveService(index)}><span>{service.id}</span><strong>{service.title}</strong><ArrowUpRight size={23}/></button>)}</div><div className="service-panel" aria-live="polite"><div className="service-panel-label"><span>IN FOCUS / {services[activeService].id}</span><span>WORK WITH LEO</span></div><div className="service-graphic" aria-hidden="true"><div className="graphic-frame"><span>W/L</span><i/><i/><i/></div><span className="graphic-number">0{activeService + 1}</span></div><div className="service-panel-copy"><span className="overline">{services[activeService].label}</span><p>{services[activeService].text}</p><div className="service-tags">{services[activeService].tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></div></div></div></section>

      <section className="method-section" id="method"><div className="site-wrap"><IndexLine number="03" label="THE METHOD"/><div className="method-layout"><div className="method-intro reveal"><h2>Clarity at<br/>every step<span>.</span></h2><p>A straightforward process from the first conversation to a site you can actually use.</p><MethodVisual/></div><div className="stage-list" role="group" aria-label="Project stages">{stages.map(([title, detail], index) => <button type="button" key={title} onClick={() => setActiveStage(index)} aria-expanded={activeStage === index} className={'stage-item' + (activeStage === index ? ' active' : '')}><span>0{index + 1}</span><strong>{title}</strong><span className="stage-icon">{activeStage === index ? '−' : '+'}</span>{activeStage === index && <p>{detail}</p>}</button>)}</div></div></div></section>

      <section className="about-section" id="about"><div className="site-wrap"><IndexLine number="04" label="THE PERSON BEHIND THE WORK" light/><div className="about-layout"><div className="about-photo reveal"><div className="about-photo-top"><span>FIG. 02 / LEO</span><span>INDEPENDENT PRACTICE</span></div><img src={profile.portrait} width="736" height="935" loading="lazy" alt="Leo wearing a navy suit"/></div><div className="about-text reveal"><span className="overline">HI, I'M LEO.</span><h2>Independent<br/>by design<span>.</span></h2><p className="about-lead">I work directly with businesses on websites, stores and custom web development.</p><p>{profile.bio}</p><p>We can choose the right platform, define a clear scope and make the final experience easy to use and maintain.</p><a className="quiet-link" href="#contact">Let’s discuss your project <ArrowUpRight size={18}/></a></div></div><div className="capabilities"><span>DESIGN</span><span>DEVELOPMENT</span><span>COMMERCE</span><span>SEARCH</span></div></div></section>

      <section className="contact-section" id="contact"><div className="site-wrap"><IndexLine number="05" label="START A CONVERSATION"/><div className="contact-layout"><div className="contact-intro reveal"><h2>Let’s make<br/>something <span>matter.</span></h2><p>Tell me what you want to build or what is holding your current website back. A rough brief is enough.</p><div className="contact-links"><a href={'mailto:' + profile.email}>{profile.email}<ArrowUpRight size={18}/></a><a href={'https://wa.me/' + profile.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp: +91 98949 97063<ArrowUpRight size={18}/></a></div></div><form className="contact-form reveal" onSubmit={openDraft}><span className="overline">A SHORT STARTING POINT</span><label>Your name<input required autoComplete="name" value={name} onChange={event => setName(event.target.value)} placeholder="Name or business name"/></label><label>What do you need?<select value={need} onChange={event => setNeed(event.target.value)}><option>Website or redesign</option><option>Online store</option><option>Custom interface</option><option>SEO or performance</option><option>Agency collaboration</option><option>Not sure yet</option></select></label><label>Tell me about the project<textarea required rows="4" value={message} onChange={event => setMessage(event.target.value)} placeholder="What are you building or looking to improve?"/></label><label>Open draft with<select value={channel} onChange={event => setChannel(event.target.value)}><option>Email</option><option>WhatsApp</option></select></label><button className="button button-dark" type="submit">Open {channel} draft <ArrowUpRight size={18}/></button><p className="form-note">This opens a draft for you to review and send. Nothing is sent from this page.</p><p role="status" className="form-status">{formStatus}</p></form></div></div></section>
    </main>
    <footer className="site-footer"><div className="site-wrap footer-inner"><a className="logo" href="#top">workwithleo<span>✳</span></a><span>INDEPENDENT WEB DESIGN & DEVELOPMENT</span><a href="#top">BACK TO TOP ↑</a></div></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
