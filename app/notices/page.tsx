import type { Metadata } from "next";
import Link from "next/link";
import { PublishedUnionContent } from "../components/PublishedUnionContent";
import "../connect.css";
import "../premium-type.css";
import "../modern-refresh.css";
import "../published.css";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Notices & announcements", description: "Verified updates published by the MCT Students’ Union." };
export default function Page() { return <main id="main-content" tabIndex={-1} className="connect">
<header className="nav"><div className="wrap navinner"><Link className="union-identity" href="/" aria-label="MCT Students' Union home"><img src="https://mctlawcollege.org/assets/images/branding/logo-new.webp" alt="MCT College of Legal Studies crest" width="49" height="56"/><span><strong>MCT <em>STUDENTS&apos; UNION</em></strong><small>COLLEGE OF LEGAL STUDIES</small></span></Link><Link className="navbtn" href="/">Back to home</Link></div></header>
<section className="innerhero"><div className="wrap"><div className="breadcrumbs"><Link href="/">Home</Link> / OFFICIAL UPDATES</div><div className="eyebrow">OFFICIAL UPDATES</div><h1>Notices & announcements</h1><p>Verified updates published by the MCT Students’ Union.</p></div></section>
<section className="section"><div className="wrap"><PublishedUnionContent kind="notice"/></div></section>
<footer className="footer"><div className="wrap"><div className="logo">MCT <span>STUDENTS&apos; UNION</span></div><p>Learn · Lead · Belong</p><div className="footerlinks"><Link href="/">Home</Link><Link href="/library">Library</Link><Link href="/student-support">Student support</Link><Link href="/faq">FAQs</Link><a href="https://mctlawcollege.org/" target="_blank" rel="noopener noreferrer">Official college website</a></div><div className="footerbottom">Independent student-led platform; not the official college website.</div></div></footer>
</main>; }
