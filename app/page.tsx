import "./connect.css";
import "./hero-bevel.css";
import "./hero-icon.css";
import "./instagram-3d.css";
import "./premium-type.css";
import "./modern-refresh.css";
import Link from "next/link";
import CourtIcon, { type CourtIconName } from "./components/CourtIcon";
import ActionArrow from "./components/ActionArrow";
import MobileNavigation from "./components/MobileNavigation";
import "./home-navigation.css";
import WeekAhead from "./components/WeekAhead";
import TransparencyFigures from "./components/TransparencyFigures";
import { PublishedUnionContent } from "./components/PublishedUnionContent";
import "./published.css";
import styles from "./footer-credit.module.css";

const navigation = [
  { href: "#college", label: "Our College", icon: "landmark" },
  { href: "#quick-access", label: "Quick access", icon: "scales" },
  { href: "/library", label: "Library", icon: "book" },
  { href: "/transparency", label: "Transparency", icon: "scroll" },
  { href: "#activities", label: "Activities", icon: "laurel" },
  { href: "/faq", label: "FAQs", icon: "quill" },
] satisfies { href: string; label: string; icon: CourtIconName }[];

const suggestionWhatsApp = "https://wa.me/919496744513?text=Hello%2C%20I%20would%20like%20to%20share%20an%20idea%20with%20the%20MCT%20Students%E2%80%99%20Union.";

const quick = [
{title:"Raise a concern",detail:"Opens WhatsApp · phone number visible",href:"https://wa.me/919496744513?text=Hello%2C%20I%20would%20like%20to%20raise%20a%20student%20concern.",icon:"01",symbol:"shield"},
{title:"Digital library",detail:"Law study resources and papers",href:"/library",icon:"02",symbol:"book"},
{title:"Union transparency",detail:"Follow verified outcomes",href:"/transparency",icon:"03",symbol:"landmark"},
{title:"Share an idea",detail:"Suggest a campus improvement on WhatsApp",href:suggestionWhatsApp,icon:"04",symbol:"quill"},
{title:"Announcements",detail:"Important campus updates",href:"#announcements",icon:"05",symbol:"scroll"}
];
function Heading({eyebrow,title,description,icon}:{eyebrow:string,title:string,description:string,icon:CourtIconName}){return <div className="sectionhead"><div><div className="section-label-row"><span className="section-symbol"><CourtIcon name={icon}/></span><div className="eyebrow">{eyebrow}</div></div><h2>{title}</h2></div><p>{description}</p></div>}
export const dynamic = "force-dynamic";
export default function Home(){
 return <main className="connect" id="main-content" tabIndex={-1}>
 <span id="top" aria-hidden="true" />
 
 <header className="nav home-nav"><div className="wrap"><div className="navinner"><Link className="union-identity" href="#top" aria-label="MCT Students' Union home"><img src="https://mctlawcollege.org/assets/images/branding/logo-new.webp" alt="MCT College of Legal Studies crest" width="49" height="56"/><span><strong>MCT <em>STUDENTS&apos; UNION</em></strong><small>COLLEGE OF LEGAL STUDIES</small></span></Link><nav className="navlinks" aria-label="Primary navigation">{navigation.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}</nav><Link className="navbtn" href="/student-support">Student support <ActionArrow /></Link><MobileNavigation links={navigation} /></div></div></header>
 <section data-reveal className="hero">
  <video className="hero-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
    <source src="/images/mct-hero-loop.mp4" type="video/mp4" />
  </video>
  <div className="wrap hero-grid"><div className="hero-copy"><div className="eyebrow hero-eyebrow"><CourtIcon name="scales"/> LEARN · LEAD · BELONG</div><h1>Your campus.<br/>Your voice.<br/>One connected space.</h1><p>The MCT Students’ Union digital hub brings student welfare, law resources, union accountability and campus life into one permanent digital home.</p><div className="hero-actions"><Link className="btn hero-explore-btn" href="#quick-access">Explore the student hub <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></Link><Link className="textlink" href={suggestionWhatsApp}>Share your ideas on WhatsApp <ActionArrow direction="right" /></Link></div></div></div></section>
 <section data-reveal className="section college-section" id="college"><div className="wrap college-brief"><div><div className="eyebrow">01 / ABOUT OUR COLLEGE</div><h2>MCT College of Legal Studies</h2><p>Established in 2015 at Melmuri, Malappuram, MCT College of Legal Studies is a self-financing law college affiliated with the University of Calicut and approved by the Bar Council of India. The college is committed to accessible, quality legal education and developing skilled, socially responsible legal professionals.</p><a className="textlink college-website-link" href="https://mctlawcollege.org/" target="_blank" rel="noopener noreferrer">Explore the official college website <span className="college-link-arrow" aria-hidden="true"><ActionArrow /></span></a></div></div></section>
 <section data-reveal className="section alt union-section" id="union"><div className="wrap"><Heading icon="scales" eyebrow="02 / STUDENTS’ UNION" title="A collective voice for every student." description="Student-led representation, responsible leadership and a more connected campus community."/><div className="union-layout"><article className="union-introduction"><span className="num">INTRODUCTION</span><h3>Built by students, for students.</h3><p>The MCT Students’ Union is a platform for student representation, participation and collective growth at MCT College of Legal Studies. It brings students together to share ideas, address concerns and contribute to a supportive, inclusive campus environment.</p><p>Through academic initiatives, welfare activities, cultural and sporting programmes, and constructive dialogue with the college community, the Union seeks to encourage leadership, cooperation and a sense of responsibility among students.</p><p>This digital hub provides a shared space for information, student support, suggestions and transparent updates on Union initiatives.</p></article><article className="union-objectives"><span className="num">OUR OBJECTIVES</span><h3>What we work towards.</h3><ol><li><strong>Student representation</strong><span>Give students a constructive voice in matters affecting campus life.</span></li><li><strong>Academic growth</strong><span>Encourage learning, legal awareness, peer support and skill development.</span></li><li><strong>Welfare and inclusion</strong><span>Promote student well-being, equal participation and a respectful environment.</span></li><li><strong>Leadership and teamwork</strong><span>Build opportunities for students to organise, collaborate and take initiative.</span></li><li><strong>Campus engagement</strong><span>Support cultural, sports, social-service and professional activities.</span></li><li><strong>Transparency and accountability</strong><span>Communicate Union plans, activities and verified progress responsibly.</span></li></ol></article></div></div></section>
 <section data-reveal className="section chairman-section" id="chairman"><div className="wrap"><div className="chairman-card"><div className="chairman-profile"><div className="chairman-avatar"><img src="/images/juman-bin-jafar.jpeg" alt="Juman Bin Jafar, Students’ Union Chairman" width="800" height="800"/></div><span className="num">STUDENTS’ UNION CHAIRMAN</span><h3>Juman Bin Jafar</h3><a href="https://www.instagram.com/jumanbinjafar/" target="_blank" rel="noopener noreferrer">View Instagram profile <ActionArrow /></a></div><div className="chairman-copy"><div className="eyebrow">03 / CHAIRMAN’S MESSAGE</div><h2>Together, we can make student voices count.</h2><p>Our Students’ Union is built on the belief that every student deserves to be heard, supported and encouraged to take part in campus life. We aim to create a welcoming space for ideas, constructive discussions and opportunities that help us grow beyond the classroom.</p><p>Through collaboration, accountability and active participation, we hope to strengthen our campus community and make a meaningful difference in the student experience.</p></div></div></div></section>
 <section data-reveal className="section" id="quick-access"><div className="wrap"><Heading icon="scales" eyebrow="04 / QUICK ACCESS" title="What would you like to do?" description="Start with what matters to you. Each service has its own dedicated page."/><div className="cards">{quick.map(x=><Link className="card" key={x.title} href={x.href}><div className="card-topline"><span className="num">{x.icon} / STUDENT HUB</span><span className="card-symbol"><CourtIcon name={x.symbol as CourtIconName}/></span></div><h3>{x.title}</h3><p>{x.detail}</p><span className="arrow">EXPLORE <ActionArrow /></span></Link>)}</div></div></section>
 <section data-reveal className="section alt" id="announcements"><div className="wrap"><Heading icon="scroll" eyebrow="03 / NOTICEBOARD" title="Important announcements" description="Academic notices and verified Students’ Union updates will appear here."/><PublishedUnionContent kind="notice" limit={3}/><div className="notice-grid">
 <article className="notice-card"><div className="notice-card-top"><span className="notice-category"><CourtIcon name="landmark"/> Union update</span><span className="notice-date"><CourtIcon name="calendar"/> Date to be confirmed</span></div><h3>MCT Students’ Union digital campus</h3><p>Information about the student hub and its services will be published here.</p><span className="notice-status">Platform information</span></article>
 <article className="notice-card"><div className="notice-card-top"><span className="notice-category"><CourtIcon name="book"/> Academics</span><span className="notice-date"><CourtIcon name="calendar"/> Date to be confirmed</span></div><h3>Law students’ digital library</h3><p>Library updates, resource availability and academic material announcements.</p><span className="notice-status">Resources being prepared</span></article>
 <article className="notice-card"><div className="notice-card-top"><span className="notice-category"><CourtIcon name="shield"/> Student welfare</span><span className="notice-date"><CourtIcon name="calendar"/> Date to be confirmed</span></div><h3>Student support and welfare updates</h3><p>Verified welfare information and Union announcements will be shared here.</p><span className="notice-status">Awaiting official update</span></article>
 </div><p className="noticeboard-footnote"><Link href="/notices">View published notices →</Link></p></div></section>
 <section data-reveal className="section" id="grievance"><div className="wrap feature"><div><div className="eyebrow feature-eyebrow"><CourtIcon name="shield"/> 04 / STUDENT GRIEVANCE PORTAL</div><h2>Every concern deserves to be heard.</h2><p>Raise concerns about classrooms, examinations, hostels, infrastructure or student welfare. Open WhatsApp to send your concern directly to the designated contact number.</p>
 <Link className="grievance-whatsapp" href="https://wa.me/919496744513?text=Hello%2C%20I%20would%20like%20to%20raise%20a%20student%20concern.">
   <span className="grievance-whatsapp-icon"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.4 11.6a8.4 8.4 0 0 1-12.1 7.5L3 20.5l1.5-5.1a8.4 8.4 0 1 1 15.9-3.8Z"/><path d="M8.6 8.3c-.5.2-.9.8-.9 1.5 0 2.5 3.2 5.7 5.8 6.1.7.1 1.5-.4 1.8-1l-2-1.2-1.1 1c-1.3-.5-2.3-1.5-2.9-2.9l.9-1.1-1.6-2.4Z"/></svg></span>
   <span className="grievance-whatsapp-copy">
     <strong>Send a grievance</strong>
     <span>Opens WhatsApp</span>
   </span>
   <span className="grievance-whatsapp-arrow"><ActionArrow /></span>
 </Link>
 </div><div className="featurebox"><div className="service-art"><CourtIcon name="shield"/></div><span className="status">WHATSAPP CONTACT</span><h3>Speak to your Union.</h3><p>01 — Choose a complaint category<br/>02 — Describe your concern<br/>03 — Review and send in WhatsApp</p></div></div></section>
 <section data-reveal className="section" id="transparency"><div className="wrap"><Heading icon="landmark" eyebrow="UNION TRANSPARENCY" title="Accountability, made visible." description="Verified totals for issues raised by students and the Union’s progress in addressing them."/><TransparencyFigures /></div></section>
 <section data-reveal className="section alt" id="suggestions"><div className="wrap feature"><div><div className="eyebrow feature-eyebrow"><CourtIcon name="quill"/> 07 / STUDENT SUGGESTIONS</div><h2>Good ideas deserve a hearing.</h2><p>Suggest improvements to infrastructure, academics, hostels, sports, culture and student welfare. Send your idea directly to the Union on WhatsApp.</p><Link className="btn" href={suggestionWhatsApp}>Share an idea on WhatsApp <ActionArrow /></Link></div><div className="featurebox"><div className="service-art"><CourtIcon name="quill"/></div><span className="status">PARTICIPATION</span><h3>Have an idea for MCT?</h3><p>Your perspective can inform the next programme, practical improvement or welfare initiative.</p></div></div></section>
 <section data-reveal className="section" id="initiatives"><div className="wrap"><Heading icon="gavel" eyebrow="08 / OUR INITIATIVES & PROGRESS" title="From idea to impact." description="Follow student-led initiatives through proposal, planning, approval, implementation and completion."/><div className="cards">{["Sports assistance","Menstrual health awareness","Law fests & moot courts"].map((x,i)=><Link className="card" href="/initiatives" key={x}><span className="num">INITIATIVE 0{i+1}</span><h3>{x}</h3><p>Programme details, confirmed progress and photographs will be published when available.</p><span className="arrow">FOLLOW PROGRESS <ActionArrow /></span></Link>)}</div></div></section>
 <section data-reveal className="section alt" id="activities"><div className="wrap"><Heading icon="laurel" eyebrow="09 / LATEST UNION ACTIVITIES" title="Campus life, documented." description="Recent activities, photographs and outcome summaries will be listed after publication by the union."/><PublishedUnionContent kind="activity" limit={3}/><p><Link href="/activities" className="textlink">Explore Union activities →</Link></p></div></section>
 <section data-reveal className="section" id="this-week"><div className="wrap"><Heading icon="calendar" eyebrow="10 / THIS WEEK AT MCT" title="The week ahead." description="Confirmed campus events, academic dates and deadlines."/><WeekAhead /></div></section>
 <section data-reveal className="instagram-strip" aria-label="Students Union Instagram"><div className="wrap instagram-inner"><div className="instagram-copy"><span className="instagram-mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg></span><div><span className="eyebrow">FOLLOW THE UNION</span><h2>Campus moments. Real connections.</h2><p>Follow student life, union activities and campus highlights on Instagram.</p></div></div><a className="instagram-cta" href="https://www.instagram.com/studentsunionmctlawcollege/" target="_blank" rel="noopener noreferrer">Follow on Instagram <span aria-hidden="true"><ActionArrow /></span></a></div></section><footer className="footer">
    <div className="wrap footer-layout">
      <div className="footer-brand">
        <Link className="footer-brandmark" href="#top" aria-label="MCT Students’ Union home">
          <img className="footer-brand-logo" src="https://mctlawcollege.org/assets/images/branding/logo-new.webp" alt="MCT College of Legal Studies crest" width="58" height="66"/>
          <span className="footer-brand-name">STUDENTS’ UNION<small>COLLEGE OF LEGAL STUDIES</small></span>
        </Link>
        <p>A permanent student-led digital campus platform for MCT College of Legal Studies — connecting student voices, resources and campus life.</p>
        <a className="footer-social" href="https://www.instagram.com/studentsunionmctlawcollege/" target="_blank" rel="noopener noreferrer" aria-label="Follow MCT Students’ Union on Instagram">Instagram <ActionArrow /></a>
      </div>
      <nav className="footer-group" aria-label="Explore">
        <h2>EXPLORE <span>01</span></h2>
        <Link href="#quick-access">Student hub</Link><Link href="/library">Digital library</Link><Link href="/notices">Notices</Link><Link href="/activities">Union activities</Link><Link href="/initiatives">Initiatives</Link>
      </nav>
      <nav className="footer-group" aria-label="The Union">
        <h2>THE UNION <span>02</span></h2>
        <Link href="#union">About the Union</Link><Link href="/office-bearers">Office bearers</Link><Link href="/transparency">Transparency</Link><Link href="/faq">FAQs</Link>
      </nav>
      <nav className="footer-group" aria-label="Support and links">
        <h2>SUPPORT <span>03</span></h2>
        <Link href="https://wa.me/919496744513?text=Hello%2C%20I%20would%20like%20to%20raise%20a%20student%20concern.">Grievances</Link><Link href={suggestionWhatsApp}>Share a suggestion</Link><Link href="/student-support">Student support</Link><Link href="/admin">Administration</Link><a href="https://mctlawcollege.org/" target="_blank" rel="noopener noreferrer">Official college website <ActionArrow /></a>
      </nav>
      <div className="footerbottom"><span>© {new Date().getFullYear()} MCT Students’ Union</span><span>Independent student-led platform · Not the official college website.</span></div>
   <div className={styles.credit}>
     <span>Designed &amp; developed by</span>
     <a className={styles.website} href="https://brandpilotcloud.com" target="_blank" rel="noopener noreferrer">
       BrandPilot <ActionArrow />
     </a>
     <a className={styles.instagram} href="https://www.instagram.com/brandpilotcloud/" target="_blank" rel="noopener noreferrer">
       Follow BrandPilot <ActionArrow />
     </a>
   </div>
 </div></footer>
 </main>
}
