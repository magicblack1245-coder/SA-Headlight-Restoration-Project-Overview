import { useEffect, useState, type ChangeEvent, type ComponentType, type FormEvent } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CarFront,
  Check,
  ChevronDown,
  CircleCheck,
  Facebook,
  Gauge,
  Mail,
  MapPin,
  Menu,
  MoveRight,
  Plane,
  ShieldCheck,
  ShipWheel,
  Sparkles,
  SprayCan,
  X,
} from 'lucide-react';

type IconType = ComponentType<{ size?: string | number; strokeWidth?: string | number; className?: string }>;
type Route = '/' | '/about' | '/services' | '/gallery' | '/contact' | '/privacy';
type FormStatus = 'idle' | 'error' | 'ready';

type QuoteForm = {
  fullName: string;
  email: string;
  contactMethod: string;
  equipmentType: string;
  service: string;
  makeModel: string;
  year: string;
  location: string;
  date: string;
  details: string;
};

type FAQItem = { question: string; answer: string };

type Service = {
  title: string;
  shortTitle: string;
  description: string;
  detail: string;
  image: string;
  icon: IconType;
  bullets: string[];
};

const assets = {
  logo: '/image-transparent.png',
  comparisonOne: '/image copy.png',
  comparisonTwo: '/image copy 2.png',
  comparisonThree: '/image copy 3.png',
  restored: '/image copy 4.png',
  workshop: 'https://images.pexels.com/photos/5233268/pexels-photo-5233268.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  heroHeadlightOne: 'https://images.pexels.com/photos/9411653/pexels-photo-9411653.jpeg?auto=compress&cs=tinysrgb&w=2000',
  heroHeadlightTwo: 'https://images.pexels.com/photos/32170359/pexels-photo-32170359.jpeg?auto=compress&cs=tinysrgb&w=2000',
};

const facebookUrl = 'https://www.facebook.com/share/1ADNnmGU4W/';
const emailAddress = 'josephs04152009@gmail.com';

const services: Service[] = [
  {
    title: 'Mobile Headlight Restoration',
    shortTitle: 'Mobile restoration',
    description: 'Convenient restoration for cloudy, dull, and oxidized headlights at your preferred San Antonio location.',
    detail: 'Enjoy the convenience of a focused restoration service without making a trip to a traditional detailing location. We assess the surface, discuss the right approach, and work toward a refreshed finish where appropriate.',
    image: assets.workshop,
    icon: SprayCan,
    bullets: ['Mobile service inquiries', 'Cloudy headlight restoration', 'Oxidation treatment where appropriate', 'Improved surface appearance'],
  },
  {
    title: 'Automotive Headlight Restoration',
    shortTitle: 'Automotive restoration',
    description: 'Refresh the appearance of automotive headlights affected by discoloration, oxidation, and surface haze.',
    detail: 'Restore the front-end appearance of a car, truck, SUV, or motorcycle with a careful approach designed around the condition of its headlight surfaces.',
    image: assets.comparisonTwo,
    icon: CarFront,
    bullets: ['Automotive headlight restoration', 'Cloudiness reduction', 'Surface appearance improvement', 'Headlight finishing'],
  },
  {
    title: 'Aircraft Headlight Restoration',
    shortTitle: 'Aircraft applications',
    description: 'Specialized inquiries for suitable aircraft lighting components, subject to inspection and compatibility.',
    detail: 'Aircraft lighting components require careful evaluation. Contact us with the specific component so suitability, material compatibility, and appropriate procedures can be discussed before work begins.',
    image: assets.comparisonThree,
    icon: Plane,
    bullets: ['Aircraft lighting inquiries', 'Component condition assessment', 'Material compatibility evaluation', 'Specialized consultation'],
  },
  {
    title: 'Boat Headlight Restoration',
    shortTitle: 'Marine applications',
    description: 'Discuss cleaning and restoration options for suitable marine lighting components.',
    detail: 'Marine components vary in material and construction. Share a photo and the component details so we can discuss whether cleaning or polishing is a suitable option.',
    image: assets.restored,
    icon: ShipWheel,
    bullets: ['Marine lighting inquiries', 'Cleaning and polishing consultation', 'Surface condition assessment', 'Suitable component restoration'],
  },
  {
    title: 'Headlight Cleaning',
    shortTitle: 'Headlight cleaning',
    description: 'Remove surface dirt and buildup that can affect the appearance of your vehicle headlights.',
    detail: 'A clean starting surface helps reveal the true condition of a headlight. Cleaning inquiries are a good fit for headlights with visible surface buildup or grime.',
    image: assets.comparisonOne,
    icon: Sparkles,
    bullets: ['Surface cleaning', 'Removal of dirt and buildup', 'Improved visual appearance', 'Headlight surface care'],
  },
  {
    title: 'Headlight Polishing',
    shortTitle: 'Headlight polishing',
    description: 'Improve the appearance of dull and hazy headlight surfaces through suitable polishing techniques.',
    detail: 'Polishing focuses on the outer surface and finish. The right approach depends on the level of haze, oxidation, and material condition present on the component.',
    image: assets.workshop,
    icon: Gauge,
    bullets: ['Surface polishing', 'Haze reduction where appropriate', 'Improved clarity and finish', 'Refreshed headlight appearance'],
  },
];

const faqs: FAQItem[] = [
  { question: 'Where do you provide service?', answer: 'SA Headlight Restoration is based in San Antonio, Texas, with mobile service inquiries welcomed throughout the local area.' },
  { question: 'What should I include when requesting a quote?', answer: 'Share your name, email, vehicle or equipment type, the service you are considering, your location, and a few photos of the headlights if possible.' },
  { question: 'Can every cloudy headlight be fully restored?', answer: 'Results depend on the condition, material, and type of damage. We review the surface first and discuss what is suitable before work begins.' },
  { question: 'Do you work on aircraft and boats?', answer: 'We accept inquiries for suitable aircraft and marine lighting components. Each component must be evaluated for condition, material compatibility, and appropriate procedures.' },
];

const galleryItems = [
  { image: assets.comparisonOne, category: 'Before & After', label: 'Automotive restoration example', note: 'Demonstration imagery' },
  { image: assets.comparisonTwo, category: 'Before & After', label: 'Cloudy to clear finish', note: 'Demonstration imagery' },
  { image: assets.comparisonThree, category: 'Automotive', label: 'Restored automotive headlight', note: 'Demonstration imagery' },
  { image: assets.restored, category: 'Polishing', label: 'Polished headlight surface', note: 'Demonstration imagery' },
  { image: assets.workshop, category: 'Cleaning', label: 'Headlight polishing process', note: 'Stock reference image' },
  { image: assets.logo, category: 'All', label: 'SA Headlight Restoration', note: 'Brand mark' },
];

function normalizePath(pathname: string): Route {
  const path = pathname.replace(/\/$/, '') || '/';
  return ['/about', '/services', '/gallery', '/contact', '/privacy'].includes(path) ? path as Route : '/';
}

function usePagePath(): [Route, (path: Route) => void] {
  const [path, setPath] = useState<Route>(() => normalizePath(window.location.pathname));
  useEffect(() => {
    const onPopState = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);
  const navigate = (nextPath: Route) => {
    window.history.pushState({}, '', nextPath);
    setPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return [path, navigate];
}

function App() {
  const [path, navigate] = usePagePath();
  const [loading, setLoading] = useState(true);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1900);
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const titles: Record<Route, string> = {
      '/': 'SA Headlight Restoration | San Antonio, TX',
      '/about': 'About SA Headlight Restoration | San Antonio, TX',
      '/services': 'Headlight Restoration Services | SA Headlight Restoration',
      '/gallery': 'Headlight Restoration Gallery | SA Headlight Restoration',
      '/contact': 'Request a Quote | SA Headlight Restoration',
      '/privacy': 'Privacy Policy | SA Headlight Restoration',
    };
    document.title = titles[path];
  }, [path]);

  return (
    <>
      {loading && <Loader />}
      <div className={`app-shell ${loading ? 'app-shell-loading' : ''}`}>
        <Header currentPath={path} onNavigate={navigate} />
        <main className="page-transition" key={path}>
          {path === '/' && <HomePage onNavigate={navigate} />}
          {path === '/about' && <AboutPage onNavigate={navigate} />}
          {path === '/services' && <ServicesPage onNavigate={navigate} />}
          {path === '/gallery' && <GalleryPage onNavigate={navigate} />}
          {path === '/contact' && <ContactPage />}
          {path === '/privacy' && <PrivacyPage />}
        </main>
        <Footer onNavigate={navigate} />
        {showTop && <button className="top-button" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUpRight size={18} /></button>}
      </div>
    </>
  );
}

function Loader() {
  return (
    <div className="loader" role="status" aria-label="Loading SA Headlight Restoration">
      <div className="loader-emblem">
        <span className="loader-orbit loader-orbit-one" />
        <span className="loader-orbit loader-orbit-two" />
        <span className="loader-beam" />
        <img className="loader-logo" src={assets.logo} alt="SA Headlight Restoration" />
      </div>
      <div className="loader-copy">
        <span className="loader-kicker">MOBILE HEADLIGHT RESTORATION</span>
        <span className="loader-progress"><i /></span>
        <p>RESTORE <b>•</b> PROTECT <b>•</b> DRIVE SAFER</p>
      </div>
    </div>
  );
}

function Header({ currentPath, onNavigate }: { currentPath: Route; onNavigate: (path: Route) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const handleNavigate = (path: Route) => {
    setMenuOpen(false);
    onNavigate(path);
  };
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="/" onClick={(event) => { event.preventDefault(); handleNavigate('/'); }} aria-label="SA Headlight Restoration home">
          <img src={assets.logo} alt="SA Headlight Restoration logo" />
          <span><strong>SA HEADLIGHT</strong><small>RESTORATION</small></span>
        </a>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={`main-nav ${menuOpen ? 'main-nav-open' : ''}`} aria-label="Primary navigation">
          {([['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/gallery', 'Gallery'], ['/contact', 'Contact']] as [Route, string][]).map(([path, label]) => (
            <a key={path} className={currentPath === path ? 'active' : ''} href={path} onClick={(event) => { event.preventDefault(); handleNavigate(path); }}>{label}</a>
          ))}
          <a className="nav-cta" href="/contact" onClick={(event) => { event.preventDefault(); handleNavigate('/contact'); }}>Get a quote <ArrowUpRight size={16} /></a>
        </nav>
      </div>
    </header>
  );
}

function Footer({ onNavigate }: { onNavigate: (path: Route) => void }) {
  const go = (event: React.MouseEvent<HTMLAnchorElement>, path: Route) => { event.preventDefault(); onNavigate(path); };
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src={assets.logo} alt="SA Headlight Restoration logo" />
          <p>Professional mobile headlight restoration services in San Antonio, Texas.</p>
          <a className="footer-email" href={`mailto:${emailAddress}`}><Mail size={15} /> {emailAddress}</a>
        </div>
        <div><h3>Explore</h3><a href="/" onClick={(e) => go(e, '/')}>Home</a><a href="/about" onClick={(e) => go(e, '/about')}>About us</a><a href="/services" onClick={(e) => go(e, '/services')}>Services</a><a href="/gallery" onClick={(e) => go(e, '/gallery')}>Gallery</a><a href="/contact" onClick={(e) => go(e, '/contact')}>Contact</a></div>
        <div><h3>Specialty</h3><a href="/services" onClick={(e) => go(e, '/services')}>Mobile restoration</a><a href="/services" onClick={(e) => go(e, '/services')}>Automotive restoration</a><a href="/services" onClick={(e) => go(e, '/services')}>Aircraft inquiries</a><a href="/services" onClick={(e) => go(e, '/services')}>Marine inquiries</a><a href="/services" onClick={(e) => go(e, '/services')}>Cleaning & polishing</a></div>
        <div><h3>Find us</h3><p className="footer-location"><MapPin size={15} /> San Antonio, TX</p><a href={facebookUrl} target="_blank" rel="noreferrer"><Facebook size={15} /> Facebook <ArrowUpRight size={13} /></a><a href="/privacy" onClick={(e) => go(e, '/privacy')}>Privacy policy</a></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 SA Headlight Restoration. All rights reserved.</span><a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Made By Vizentra Solutions</a></div>
    </footer>
  );
}

function HomePage({ onNavigate }: { onNavigate: (path: Route) => void }) {
  return (
    <>
      <section className="hero home-hero">
        <div className="hero-bg" style={{ backgroundImage: `url(${assets.heroHeadlightOne})` }} />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-copy reveal-up">
            <p className="eyebrow"><span /> Mobile headlight restoration <b>/</b> San Antonio, TX</p>
            <h1>Bring back the <em>clarity.</em><br />Restore your headlights.</h1>
            <p className="hero-description">Professional mobile headlight restoration, cleaning, and polishing for vehicles and suitable specialty applications. A sharper look starts at the front.</p>
            <div className="button-row"><ButtonLink to="/contact" onNavigate={onNavigate}>Request a quote <ArrowUpRight size={17} /></ButtonLink><ButtonLink to="/gallery" variant="outline" onNavigate={onNavigate}>See the difference <ArrowRight size={17} /></ButtonLink></div>
            <div className="hero-location"><MapPin size={16} /> Serving San Antonio, Texas <span>•</span> Mobile service inquiries</div>
          </div>
          <div className="hero-previews reveal-scale">
            {services.slice(0, 2).map((service, index) => <a className="hero-preview" href="/services" key={service.title} onClick={(event) => { event.preventDefault(); onNavigate('/services'); }}><img src={index === 0 ? assets.heroHeadlightOne : assets.heroHeadlightTwo} alt={`Photograph of a car headlight for ${service.shortTitle}`} /><span><small>Headlight restoration</small><strong>{service.shortTitle}</strong><ArrowUpRight size={16} /></span></a>)}
          </div>
        </div>
        <a className="hero-scroll" href="#difference" aria-label="Scroll to the difference section"><span /> Explore our work <ArrowDownRight size={16} /></a>
      </section>

      <section className="section section-light home-services">
        <div className="container"><div className="split-heading"><div><SectionTag>01 / What we do</SectionTag><h2>Focused service.<br /><em>Visible results.</em></h2></div><p>From everyday automotive headlights to suitable aircraft and marine inquiries, every service starts with understanding the material and condition in front of us.</p></div><div className="service-grid">{services.slice(0, 6).map((service) => <ServiceCard key={service.title} service={service} onNavigate={onNavigate} />)}</div></div>
      </section>

      <section id="difference" className="section section-dark comparison-section">
        <div className="container split-heading"><div><SectionTag>02 / The difference</SectionTag><h2>Clear headlights change<br /><em>the whole front end.</em></h2></div><p>Cloudy, yellowed surfaces can make a vehicle look older than it is. Explore a side-by-side demonstration of the visual change a focused restoration can create.</p></div>
        <div className="container comparison-wrap"><BeforeAfter /></div>
      </section>

      <section className="section feature-section"><div className="container feature-grid"><div className="feature-image"><img src={assets.comparisonThree} alt="Automotive headlight restoration example" loading="lazy" /><span className="image-stamp">SA / 01</span></div><div className="feature-copy"><SectionTag>03 / Why SA</SectionTag><h2>A sharper look<br /><em>starts with the details.</em></h2><p>We keep the focus where it belongs: on the surface, the process, and the appearance you want to bring back.</p><div className="feature-list"><Feature icon={MapPin} title="Mobile convenience" text="Ask about restoring your headlights at a location that works for you." /><Feature icon={ShieldCheck} title="Specialized focus" text="A dedicated approach to headlight cleaning, polishing, and restoration." /><Feature icon={CircleCheck} title="Multiple applications" text="Automotive, aircraft, and suitable marine component inquiries." /><Feature icon={Sparkles} title="Attention to detail" text="Careful assessment before any service recommendation." /></div></div></div></section>

      <section className="section process-section section-light"><div className="container"><div className="center-heading"><SectionTag>04 / The process</SectionTag><h2>Simple from start<br /><em>to clear.</em></h2></div><div className="process-grid"><ProcessStep number="01" title="Contact us" text="Tell us about your headlights and what you would like to improve." /><ProcessStep number="02" title="Share the details" text="Send your vehicle information and photos if possible so we can understand the surface." /><ProcessStep number="03" title="Request your service" text="Discuss the right option and arrange availability in San Antonio." /></div></div></section>
      <FAQSection items={faqs.slice(0, 4)} />
      <CTA onNavigate={onNavigate} />
    </>
  );
}

function AboutPage({ onNavigate }: { onNavigate: (path: Route) => void }) {
  return <><PageHero kicker="About the business" title={<>Focused on bringing<br /><em>headlights back to life.</em></>} description="SA Headlight Restoration provides headlight cleaning, polishing, and restoration services in San Antonio, Texas, with a focus on improving the appearance of cloudy and dull lighting surfaces." image={assets.heroHeadlightOne} onNavigate={onNavigate} />
    <section className="section section-light"><div className="container about-intro"><div><SectionTag>01 / Our focus</SectionTag><h2>Specialized headlight<br /><em>restoration services.</em></h2></div><div><p className="lead">Headlights play an important role in your vehicle's appearance and visibility. Over time, headlight surfaces can become cloudy, dull, or discolored.</p><p>SA Headlight Restoration focuses on cleaning and restoration solutions designed to refresh the appearance of automotive headlights and suitable lighting applications. With mobile service offerings, customers can inquire about convenient restoration options in San Antonio, Texas.</p><ButtonLink to="/services" onNavigate={onNavigate}>Explore services <ArrowUpRight size={17} /></ButtonLink></div></div></section>
    <section className="section section-dark"><div className="container"><div className="center-heading"><SectionTag>02 / Applications</SectionTag><h2>One specialty.<br /><em>Several applications.</em></h2></div><div className="application-grid"><ApplicationCard icon={CarFront} title="Automotive restoration" text="Headlight cleaning, polishing, and restoration inquiries for cars, trucks, SUVs, and motorcycles." image={assets.comparisonThree} /><ApplicationCard icon={Plane} title="Aircraft applications" text="Inquiries for suitable aircraft lighting components, subject to condition and compatibility review." image={assets.comparisonTwo} /><ApplicationCard icon={ShipWheel} title="Marine applications" text="Cleaning and restoration discussions for compatible boat lighting components." image={assets.restored} /></div></div></section>
    <section className="section approach-section"><div className="container about-intro"><div><SectionTag>03 / Our approach</SectionTag><h2>Every restoration<br /><em>starts with the details.</em></h2></div><div className="approach-steps"><ProcessStep number="01" title="Assess" text="Understand the condition of the headlight and the surface in front of us." /><ProcessStep number="02" title="Recommend" text="Discuss suitable cleaning or restoration options based on the component." /><ProcessStep number="03" title="Restore" text="Perform the agreed service using an appropriate, surface-focused process." /></div></div></section>
    <section className="map-section"><div className="container map-card"><div><SectionTag>04 / Local service</SectionTag><h2>San Antonio,<br /><em>Texas.</em></h2><p>Serving the San Antonio area with mobile headlight restoration inquiries.</p><ButtonLink to="/contact" onNavigate={onNavigate}>Contact SA Headlight Restoration <ArrowUpRight size={17} /></ButtonLink></div><iframe title="Map of San Antonio, Texas" loading="lazy" src="https://www.google.com/maps?q=San+Antonio,+TX&output=embed" /></div></section><FAQSection items={faqs.slice(0, 3)} /></>;
}

function ServicesPage({ onNavigate }: { onNavigate: (path: Route) => void }) {
  return <><PageHero kicker="What we offer" title={<>Professional headlight<br /><em>restoration & cleaning.</em></>} description="Explore mobile headlight restoration solutions for automotive, aircraft, and suitable marine applications." image={assets.heroHeadlightTwo} onNavigate={onNavigate} />
    <section className="section section-light service-detail-section"><div className="container"><div className="split-heading"><div><SectionTag>01 / Our services</SectionTag><h2>Built around<br /><em>the surface.</em></h2></div><p>Tell us what you are working with. We will discuss the component, condition, and a suitable next step without overpromising what the material can support.</p></div><div className="service-detail-list">{services.map((service, index) => <ServiceDetail key={service.title} service={service} index={index} onNavigate={onNavigate} />)}</div></div></section><FAQSection items={faqs} /><CTA onNavigate={onNavigate} /></>;
}

function GalleryPage({ onNavigate }: { onNavigate: (path: Route) => void }) {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState<string | null>(null);
  const categories = ['All', 'Before & After', 'Automotive', 'Cleaning', 'Polishing'];
  const visible = galleryItems.filter((item) => filter === 'All' || item.category === filter || item.category === 'All');
  return <><PageHero kicker="The work" title={<>From cloudy<br /><em>to clear.</em></>} description="Explore headlight restoration, cleaning, and polishing visuals. Supplied customer images are presented as examples, and stock references are labeled." image={assets.heroHeadlightOne} onNavigate={onNavigate} />
    <section className="section section-light gallery-section"><div className="container"><div className="gallery-toolbar"><div><SectionTag>01 / Visual portfolio</SectionTag><h2>See the <em>difference.</em></h2></div><div className="filter-tabs" role="tablist" aria-label="Gallery filters">{categories.map((category) => <button key={category} type="button" className={filter === category ? 'selected' : ''} onClick={() => setFilter(category)}>{category}</button>)}</div></div><div className="gallery-grid">{visible.map((item) => <button type="button" className="gallery-item" key={`${item.image}-${item.category}`} onClick={() => setLightbox(item.image)}><img src={item.image} alt={item.label} loading="lazy" /><span className="gallery-shade" /><span className="gallery-caption"><small>{item.note}</small><strong>{item.label}</strong><ArrowUpRight size={19} /></span></button>)}</div></div></section><section className="section section-dark"><div className="container gallery-callout"><div><SectionTag>02 / Compare</SectionTag><h2>See the difference<br /><em>clear headlights make.</em></h2></div><BeforeAfter /></div></section><FAQSection items={faqs.slice(0, 3)} /><CTA onNavigate={onNavigate} />{lightbox && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}><button type="button" className="lightbox-close" aria-label="Close image" onClick={() => setLightbox(null)}><X size={24} /></button><img src={lightbox} alt="Expanded headlight restoration example" onClick={(event) => event.stopPropagation()} /></div>}</>;
}

function ContactPage() {
  const initialForm: QuoteForm = { fullName: '', email: '', contactMethod: 'Email', equipmentType: 'Car', service: 'Not Sure', makeModel: '', year: '', location: '', date: '', details: '' };
  const [form, setForm] = useState<QuoteForm>(initialForm);
  const [status, setStatus] = useState<FormStatus>('idle');
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.details.trim()) { setStatus('error'); return; }
    const body = [`Name: ${form.fullName}`, `Email: ${form.email}`, `Preferred contact: ${form.contactMethod}`, `Equipment: ${form.equipmentType}`, `Service: ${form.service}`, `Make / model: ${form.makeModel || 'Not provided'}`, `Year: ${form.year || 'Not provided'}`, `Location: ${form.location || 'Not provided'}`, `Preferred date: ${form.date || 'Flexible'}`, '', 'Project details:', form.details].join('\n');
    window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(`Quote request from ${form.fullName}`)}&body=${encodeURIComponent(body)}`;
    setStatus('ready');
  };
  return <><PageHero kicker="Start a conversation" title={<>Let's restore<br /><em>your headlights.</em></>} description="Have cloudy, dull, or discolored headlights? Contact SA Headlight Restoration to discuss mobile restoration and cleaning services in San Antonio." image={assets.heroHeadlightTwo} /><section className="section section-light contact-section"><div className="container contact-layout"><div className="contact-info"><SectionTag>01 / Contact details</SectionTag><h2>A clearer first<br /><em>impression.</em></h2><p>Tell us what you are looking to restore. Email is the best way to share details and photos of your headlights.</p><div className="contact-cards"><a href={`mailto:${emailAddress}`} className="contact-card"><span className="icon-box"><Mail size={20} /></span><span><small>Email</small><strong>{emailAddress}</strong></span><ArrowUpRight size={18} /></a><div className="contact-card"><span className="icon-box"><MapPin size={20} /></span><span><small>Location</small><strong>San Antonio, Texas, USA</strong></span></div><a href={facebookUrl} className="contact-card" target="_blank" rel="noreferrer"><span className="icon-box"><Facebook size={20} /></span><span><small>Social</small><strong>Connect on Facebook</strong></span><ArrowUpRight size={18} /></a></div></div><form className="quote-form" onSubmit={handleSubmit}><div className="form-heading"><SectionTag>02 / Request a quote</SectionTag><h3>Tell us about the project.</h3><p>Required fields are marked with an asterisk.</p></div><div className="form-grid"><label>Full name *<input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Your name" /></label><label>Email address *<input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" /></label><label>Preferred contact method<select name="contactMethod" value={form.contactMethod} onChange={handleChange}><option>Email</option><option>Facebook</option></select></label><label>Vehicle / equipment type<select name="equipmentType" value={form.equipmentType} onChange={handleChange}>{['Car', 'Truck', 'SUV', 'Motorcycle', 'Aircraft', 'Boat', 'Other'].map((option) => <option key={option}>{option}</option>)}</select></label><label>Service needed<select name="service" value={form.service} onChange={handleChange}>{['Mobile Headlight Restoration', 'Automotive Headlight Restoration', 'Aircraft Headlight Restoration', 'Boat Headlight Restoration', 'Headlight Cleaning', 'Headlight Polishing', 'Not Sure'].map((option) => <option key={option}>{option}</option>)}</select></label><label>Make and model<input name="makeModel" value={form.makeModel} onChange={handleChange} placeholder="Example: 2016 Hyundai Elantra" /></label><label>Year (optional)<input name="year" value={form.year} onChange={handleChange} placeholder="2020" /></label><label>Service location<input name="location" value={form.location} onChange={handleChange} placeholder="San Antonio area" /></label><label>Preferred service date<input name="date" type="date" value={form.date} onChange={handleChange} /></label></div><label>Additional project details *<textarea name="details" value={form.details} onChange={handleChange} rows={5} placeholder="Tell us what you are seeing and what you would like to improve." /></label><label className="file-field">Optional photos<input type="file" accept="image/*" multiple /><small>After the email draft opens, attach your headlight photos before sending.</small></label>{status === 'error' && <p className="form-message form-error">Please add your name, email, and project details before continuing.</p>}{status === 'ready' && <p className="form-message form-ready">Your email draft is ready. Add any photos in your email app, then send it to complete your request.</p>}<button className="button button-primary form-submit" type="submit">Send my quote request <ArrowUpRight size={17} /></button></form></div></section><section className="map-section contact-map"><div className="container map-card"><div><SectionTag>03 / Service area</SectionTag><h2>Mobile service<br /><em>in San Antonio.</em></h2><p>Use the map to explore the San Antonio area. Exact service availability is discussed when you inquire.</p></div><iframe title="San Antonio service area map" loading="lazy" src="https://www.google.com/maps?q=San+Antonio,+TX&output=embed" /></div></section></>;
}

function PrivacyPage() {
  return <><PageHero kicker="Privacy" title={<>Your information,<br /><em>handled with care.</em></>} description="Learn how SA Headlight Restoration handles information shared through your inquiries." image={assets.heroHeadlightOne} /><section className="section section-light legal-page"><div className="container narrow-content"><SectionTag>Privacy</SectionTag><h1>Privacy policy</h1><p className="lead">SA Headlight Restoration respects your privacy.</p><h2>Information you choose to share</h2><p>When you contact us by email or through the quote request form, you may choose to share your name, contact details, vehicle information, project details, and photos. This information is used to respond to your inquiry and discuss requested services.</p><h2>Photos and attachments</h2><p>Photos are only shared when you choose to attach them to your email or inquiry. Please avoid sending sensitive personal information that is not needed for your request.</p><h2>External links</h2><p>This website links to Facebook, Google Maps, and the Vizentra Solutions website. Those websites have their own privacy practices.</p><h2>Questions</h2><p>For privacy questions, contact <a href={`mailto:${emailAddress}`}>{emailAddress}</a>.</p></div></section></>;
}

function ButtonLink({ to, children, onNavigate, variant = 'primary' }: { to: Route; children: React.ReactNode; onNavigate: (path: Route) => void; variant?: 'primary' | 'outline' }) {
  return <a className={`button button-${variant}`} href={to} onClick={(event) => { event.preventDefault(); onNavigate(to); }}>{children}</a>;
}

function SectionTag({ children }: { children: React.ReactNode }) { return <p className="section-tag"><span />{children}</p>; }

function PageHero({ kicker, title, description, image, onNavigate }: { kicker: string; title: React.ReactNode; description: string; image: string; onNavigate?: (path: Route) => void }) {
  return <section className="page-hero"><div className="page-hero-image" style={{ backgroundImage: `url(${image})` }} /><div className="page-hero-overlay" /><div className="container page-hero-content"><SectionTag>{kicker}</SectionTag><h1>{title}</h1><p>{description}</p>{onNavigate && <ButtonLink to="/contact" onNavigate={onNavigate}>Request a quote <ArrowUpRight size={17} /></ButtonLink>}</div></section>;
}

function BeforeAfter() {
  const [value, setValue] = useState(50);
  return <div className="comparison" style={{ '--comparison-position': `${value}%` } as React.CSSProperties}><img className="comparison-base" src={assets.comparisonOne} alt="Headlight restoration before and after demonstration" /><div className="comparison-after"><img src={assets.restored} alt="Clear restored headlight finish" /></div><span className="comparison-label comparison-label-before">Before</span><span className="comparison-label comparison-label-after">After</span><div className="comparison-handle"><span /></div><input className="comparison-range" type="range" min="5" max="95" value={value} onChange={(event) => setValue(Number(event.target.value))} aria-label="Drag to compare before and after" /></div>;
}

function ServiceCard({ service, onNavigate }: { service: Service; onNavigate: (path: Route) => void }) {
  const Icon = service.icon;
  return <article className="service-card"><div className="card-image"><img src={service.image} alt={`${service.title} visual`} loading="lazy" /><span className="card-icon"><Icon size={19} /></span></div><div className="card-content"><p className="card-number">0{services.indexOf(service) + 1}</p><h3>{service.title}</h3><p>{service.description}</p><ButtonLink to="/services" variant="outline" onNavigate={onNavigate}>Learn more <ArrowRight size={16} /></ButtonLink></div></article>;
}

function Feature({ icon: Icon, title, text }: { icon: IconType; title: string; text: string }) { return <div className="feature-item"><span className="feature-icon"><Icon size={18} /></span><div><h3>{title}</h3><p>{text}</p></div></div>; }
function ProcessStep({ number, title, text }: { number: string; title: string; text: string }) { return <div className="process-step"><span className="process-number">{number}</span><div><h3>{title}</h3><p>{text}</p></div><MoveRight size={20} /></div>; }
function ApplicationCard({ icon: Icon, title, text, image }: { icon: IconType; title: string; text: string; image: string }) { return <article className="application-card"><img src={image} alt={`${title} headlight application`} loading="lazy" /><div className="application-overlay" /><div className="application-content"><span className="icon-box"><Icon size={20} /></span><h3>{title}</h3><p>{text}</p></div></article>; }
function ServiceDetail({ service, index, onNavigate }: { service: Service; index: number; onNavigate: (path: Route) => void }) { const Icon = service.icon; return <article className="service-detail"><div className="service-detail-image"><img src={service.image} alt={`${service.title} service`} loading="lazy" /><span>0{index + 1}</span></div><div className="service-detail-copy"><div className="service-title-row"><span className="icon-box"><Icon size={20} /></span><div><SectionTag>{service.shortTitle}</SectionTag><h3>{service.title}</h3></div></div><p>{service.detail}</p><ul>{service.bullets.map((bullet) => <li key={bullet}><Check size={15} />{bullet}</li>)}</ul><ButtonLink to="/contact" onNavigate={onNavigate}>Request this service <ArrowUpRight size={17} /></ButtonLink></div></article>; }

function FAQSection({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return <section className="section faq-section"><div className="container faq-layout"><div><SectionTag>Questions, answered</SectionTag><h2>Good to know<br /><em>before you start.</em></h2></div><div className="faq-list">{items.map((item, index) => <div className={`faq-item ${open === index ? 'open' : ''}`} key={item.question}><button type="button" onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>{item.question}</span><ChevronDown size={19} /></button><div className="faq-answer"><p>{item.answer}</p></div></div>)}</div></div></section>;
}

function CTA({ onNavigate }: { onNavigate: (path: Route) => void }) { return <section className="cta-section"><div className="container cta-inner"><div><SectionTag>Ready when you are</SectionTag><h2>Don't let cloudy headlights<br /><em>dull your vehicle.</em></h2></div><div><p>Get in touch with SA Headlight Restoration and ask about mobile restoration services in San Antonio.</p><ButtonLink to="/contact" onNavigate={onNavigate}>Request a quote <ArrowUpRight size={17} /></ButtonLink></div></div></section>; }

export default App;
