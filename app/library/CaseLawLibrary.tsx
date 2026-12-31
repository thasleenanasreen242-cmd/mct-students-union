"use client";

import { useMemo, useState } from "react";

type CaseBrief = {
  name: string;
  citation: string;
  subject: string;
  act: string;
  facts: string;
  issues: string;
  decision: string;
  principles: string[];
};

const cases: CaseBrief[] = [
  {
    name: "Donoghue v Stevenson",
    citation: "[1932] AC 562 (HL)",
    subject: "Law of Torts",
    act: "Indian common-law negligence principles",
    facts: "A consumer alleged that she became ill after drinking ginger beer from an opaque bottle which allegedly contained a decomposed snail. She had not bought the drink herself and had no contract with the manufacturer.",
    issues: "Could a manufacturer owe a duty of care to the ultimate consumer when there was no direct contract between them?",
    decision: "The House of Lords held, by majority, that the pleaded facts could disclose a duty of care owed by the manufacturer to the ultimate consumer.",
    principles: ["The neighbour principle: take reasonable care to avoid acts or omissions likely to injure persons closely and directly affected.", "A duty of care may arise in the absence of a contractual relationship."],
  },
  {
    name: "Mohori Bibee v Dharmodas Ghose",
    citation: "(1903) 30 IA 114 (PC)",
    subject: "Law of Contract",
    act: "Indian Contract Act, 1872 — Section 11",
    facts: "A minor mortgaged property to a moneylender. The lender's agent knew, or had information indicating, that the borrower was a minor. The minor later sought to avoid the mortgage.",
    issues: "Whether an agreement made by a person who is a minor is a valid contract under the Indian Contract Act.",
    decision: "The Privy Council held that the minor's agreement was void from the beginning and could not be enforced as a contract.",
    principles: ["A person must be of the age of majority to be competent to contract under Section 11.", "A minor's agreement is void ab initio."],
  },
  {
    name: "Kesavananda Bharati v State of Kerala",
    citation: "(1973) 4 SCC 225",
    subject: "Constitutional Law",
    act: "Constitution of India — Article 368",
    facts: "The head of a religious mutt challenged land-reform measures and constitutional amendments affecting property and the scope of Parliament's amending power.",
    issues: "Whether Parliament's power to amend the Constitution under Article 368 is unlimited.",
    decision: "The Supreme Court held that Parliament may amend any part of the Constitution, but cannot alter or destroy its basic structure.",
    principles: ["The basic structure doctrine limits the amending power under Article 368.", "Constitutional amendments remain subject to the basic features of the Constitution."],
  },
];

export default function CaseLawLibrary() {
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("All subjects");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [readingDark, setReadingDark] = useState(false);
  const subjects = useMemo(() => ["All subjects", ...Array.from(new Set(cases.map((item) => item.subject)))], []);
  const filtered = cases.filter((item) => {
    const q = query.trim().toLowerCase();
    const matches = !q || [item.name, item.citation, item.subject, item.act, item.facts, item.issues, item.principles.join(" ")].some((v) => v.toLowerCase().includes(q));
    return matches && (subject === "All subjects" || item.subject === subject);
  });
  return (
    <section className={readingDark ? "case-law-library reading-dark" : "case-law-library"} aria-labelledby="case-law-library-title">
      <div className="case-law-heading"><div><span className="eyebrow">READ · UNDERSTAND · APPLY</span><h2 id="case-law-library-title">Case-law reading room</h2><p>Explore structured briefs covering the facts, legal issues, decisions and principles of landmark cases.</p></div><div className="case-law-heading-actions"><button type="button" className="reading-mode-toggle" aria-pressed={readingDark} onClick={() => setReadingDark(!readingDark)}>{readingDark ? "☀ Light reading" : "◐ Dark reading"}</button><span className="case-law-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? "case" : "cases"}</span></div></div>
      <div className="case-law-controls">
        <label><span>Search cases</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search case name, citation or legal principle…" /></label>
        <label><span>Related subject</span><select value={subject} onChange={(event) => setSubject(event.target.value)}>{subjects.map((item) => <option key={item}>{item}</option>)}</select></label>
      </div>
      <div className="case-law-list">
        {filtered.length ? filtered.map((item) => <article className="case-law-card" key={item.name}>
          <div className="case-law-card-top"><span className="case-law-subject">{item.subject}</span><span className="case-law-citation">{item.citation}</span></div>
          <h3>{item.name}</h3>
          <p className="case-law-act"><strong>Related law:</strong> {item.act}</p>
          <button className="case-law-toggle" type="button" aria-expanded={expanded === item.name} onClick={() => setExpanded(expanded === item.name ? null : item.name)}>{expanded === item.name ? "Close case brief" : "Read case brief"} <span aria-hidden="true">{expanded === item.name ? "−" : "+"}</span></button>
          {expanded === item.name && <div className="case-law-detail">
            <section><h4>Facts of the case</h4><p>{item.facts}</p></section>
            <section><h4>Legal issues</h4><p>{item.issues}</p></section>
            <section><h4>Court decision</h4><p>{item.decision}</p></section>
            <section><h4>Legal principles</h4><ul>{item.principles.map((principle) => <li key={principle}>{principle}</li>)}</ul></section>
          </div>}
        </article>) : <div className="case-law-empty"><strong>No matching case found.</strong><span>Try a different case name, citation or subject.</span><button type="button" onClick={() => { setQuery(""); setSubject("All subjects"); }}>Clear search</button></div>}
      </div>
      <p className="case-law-disclaimer">These are concise student-learning summaries, not substitutes for reading the full judgments. Verify the complete judgment and current legal position before citing a case in academic or legal work.</p>
    </section>
  );
}
