"use client";

import { useMemo, useState } from "react";

type ResourceType = "Bare Acts" | "Judgments" | "Notes" | "Question papers";
type Resource = {
  name: string;
  subject: string;
  type: ResourceType;
  href: string;
  source: string;
  semester: number | null;
  addedAt: string | null;
};

const resources: Resource[] = [
  { name: "Constitution of India", subject: "Constitutional Law", type: "Bare Acts", href: "https://www.indiacode.nic.in/bitstream/123456789/16124/1/the_constitution_of_india.pdf", source: "India Code", semester: null, addedAt: null },
  { name: "Indian Contract Act, 1872", subject: "Law of Contract", type: "Bare Acts", href: "https://www.indiacode.nic.in/bitstream/123456789/2187/2/A187209.pdf", source: "India Code", semester: null, addedAt: null },
  { name: "Bharatiya Nyaya Sanhita, 2023 (BNS)", subject: "Criminal Law", type: "Bare Acts", href: "https://www.mha.gov.in/files/documents/250883_english01042024.pdf", source: "Ministry of Home Affairs", semester: null, addedAt: null },
  { name: "Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)", subject: "Criminal Procedure", type: "Bare Acts", href: "https://www.mha.gov.in/files/documents/250884_2english_01042024.pdf", source: "Ministry of Home Affairs", semester: null, addedAt: null },
  { name: "Bharatiya Sakshya Adhiniyam, 2023 (BSA)", subject: "Law of Evidence", type: "Bare Acts", href: "https://www.mha.gov.in/files/documents/250882_english_01042024_0.pdf", source: "Ministry of Home Affairs", semester: null, addedAt: null },
  { name: "Code of Civil Procedure, 1908", subject: "Civil Procedure", type: "Bare Acts", href: "https://www.indiacode.nic.in/bitstream/123456789/2191/1/aA1908-05.pdf", source: "India Code", semester: null, addedAt: null },
  { name: "Transfer of Property Act, 1882", subject: "Property Law", type: "Bare Acts", href: "https://www.indiacode.nic.in/bitstream/123456789/14648/1/tpa.pdf", source: "India Code", semester: null, addedAt: null },
  { name: "Specific Relief Act, 1963", subject: "Specific Relief", type: "Bare Acts", href: "https://www.indiacode.nic.in/bitstream/123456789/1583/7/A1963-47.pdf", source: "India Code", semester: null, addedAt: null },
  { name: "Study Resources 01 — notes & study materials", subject: "Multiple subjects", type: "Notes", href: "https://drive.google.com/drive/folders/1Cm4hUJZwqSd4bXYS9HGHqbJxnrgSCEUQ", source: "Union shared Google Drive", semester: null, addedAt: null },
  { name: "Study Resources 02 — notes & study materials", subject: "Multiple subjects", type: "Notes", href: "https://drive.google.com/drive/folders/16K7BELHTotsZm7wT0GLx05qLvmnlLAjN", source: "Union shared Google Drive", semester: null, addedAt: null },
  { name: "Study Resources 01 — question papers", subject: "Multiple subjects", type: "Question papers", href: "https://drive.google.com/drive/folders/1Cm4hUJZwqSd4bXYS9HGHqbJxnrgSCEUQ", source: "Union shared Google Drive", semester: null, addedAt: null },
  { name: "Study Resources 02 — question papers", subject: "Multiple subjects", type: "Question papers", href: "https://drive.google.com/drive/folders/16K7BELHTotsZm7wT0GLx05qLvmnlLAjN", source: "Union shared Google Drive", semester: null, addedAt: null },
];

const types = ["All types", "Bare Acts", "Judgments", "Notes", "Question papers"] as const;

export default function ResourceExplorer() {
  const [query, setQuery] = useState("");
  const [semester, setSemester] = useState("All semesters");
  const [type, setType] = useState<(typeof types)[number]>("All types");
  const [sort, setSort] = useState("alphabetical");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = resources.filter((item) => {
      const matchesQuery = !q || [item.name, item.subject, item.type, item.source].some((value) => value.toLowerCase().includes(q));
      const matchesSemester = semester === "All semesters" || item.semester === Number(semester.replace("Semester ", ""));
      const matchesType = type === "All types" || item.type === type;
      return matchesQuery && matchesSemester && matchesType;
    });
    return result.sort((a, b) => {
      if (sort === "recent") {
        const dateDiff = (b.addedAt ? Date.parse(b.addedAt) : 0) - (a.addedAt ? Date.parse(a.addedAt) : 0);
        if (dateDiff) return dateDiff;
      }
      return a.name.localeCompare(b.name);
    });
  }, [query, semester, type, sort]);

  return (
    <section className="resource-explorer" aria-labelledby="resource-explorer-title">
      <div className="resource-explorer-heading">
        <div><span className="eyebrow">FIND WHAT YOU NEED</span><h2 id="resource-explorer-title">Search the library</h2><p>Search by document name, subject or source, then narrow the results.</p></div>
        <span className="resource-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? "resource" : "resources"}</span>
      </div>
      <div className="resource-controls">
        <label className="resource-search"><span>Search resources</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try Contract, Constitution, BNS…" /></label>
        <label><span>Semester</span><select value={semester} onChange={(event) => setSemester(event.target.value)}><option>All semesters</option>{[1,2,3,4,5,6].map((n) => <option key={n}>Semester {n}</option>)}</select></label>
        <label><span>Resource type</span><select value={type} onChange={(event) => setType(event.target.value as (typeof types)[number])}>{types.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span>Sort by</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="alphabetical">Alphabetical (A–Z)</option><option value="recent">Recently added</option></select></label>
      </div>
      <div className="resource-results" aria-live="polite">
        {filtered.length ? filtered.map((item) => <a className="resource-result" href={item.href} key={item.name} target="_blank" rel="noopener noreferrer"><span className="resource-result-icon" aria-hidden="true">{item.type === "Bare Acts" ? "§" : item.type === "Question papers" ? "Q" : item.type === "Judgments" ? "⚖" : "N"}</span><span className="resource-result-copy"><strong>{item.name}</strong><small>{item.subject} · {item.source}</small></span><span className="resource-result-type">{item.type}</span><span className="resource-result-arrow" aria-hidden="true">↗</span></a>) : <div className="resource-empty"><strong>No matching resources yet.</strong><span>Try another search or clear the filters. Semester tags will appear as resources are categorised.</span><button type="button" onClick={() => { setQuery(""); setSemester("All semesters"); setType("All types"); setSort("alphabetical"); }}>Clear filters</button></div>}
      </div>
      <p className="resource-explorer-note">Semester filters show resources only after a semester has been confirmed and tagged. Recently added sorting uses recorded dates; resources without dates remain in alphabetical order.</p>
    </section>
  );
}
