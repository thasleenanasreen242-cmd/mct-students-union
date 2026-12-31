"use client";

import { useMemo, useState } from "react";

type Resource = {
  name: string;
  href: string;
  type: "bare-acts" | "notes" | "question-papers";
  semester: number | null;
  detail: string;
  external?: boolean;
};

type BareAct = { name: string; href: string };

export default function LibraryResourceExplorer({ bareActs, studyFolders }: { bareActs: BareAct[]; studyFolders: { name: string; href: string }[] }) {
  const [query, setQuery] = useState("");
  const [semester, setSemester] = useState("all");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("alphabetical");

  const resources = useMemo<Resource[]>(() => [
    ...bareActs.map((act) => ({ name: act.name, href: act.href, type: "bare-acts" as const, semester: null, detail: "Official legislation · India Code / Government of India", external: true })),
    ...studyFolders.flatMap((folder) => ([
      { name: folder.name + " — Notes & study materials", href: folder.href, type: "notes" as const, semester: null, detail: "Shared Google Drive collection · contents depend on folder permissions", external: true },
      { name: folder.name + " — Previous question papers", href: folder.href, type: "question-papers" as const, semester: null, detail: "Shared Google Drive collection · contents depend on folder permissions", external: true },
    ])),
  ], [bareActs, studyFolders]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    const result = resources.filter((item) => {
      const matchesText = !term || (item.name + " " + item.detail).toLowerCase().includes(term);
      const matchesSemester = semester === "all" || String(item.semester) === semester;
      const matchesType = type === "all" || item.type === type;
      return matchesText && matchesSemester && matchesType;
    });
    return result.sort((a, b) => sort === "recent" ? 0 : a.name.localeCompare(b.name));
  }, [resources, query, semester, type, sort]);

  const typeLabel = (value: Resource["type"]) => value === "bare-acts" ? "Bare Act" : value === "notes" ? "Notes" : "Question papers";

  return (
    <section className="resource-explorer" aria-label="Search and filter library resources">
      <div className="resource-explorer-heading">
        <div><span className="eyebrow">FIND WHAT YOU NEED</span><h2>Explore resources</h2><p>Search by subject or document name, then narrow the collection.</p></div>
        <span className="resource-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? "resource" : "resources"}</span>
      </div>
      <div className="resource-controls">
        <label className="resource-search"><span>Search resources</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try “Contract”, “Constitution”…" type="search" /></label>
        <label><span>Semester</span><select value={semester} onChange={(event) => setSemester(event.target.value)}><option value="all">All semesters</option>{[1,2,3,4,5,6].map((n) => <option key={n} value={String(n)}>Semester {n}</option>)}</select></label>
        <label><span>Resource type</span><select value={type} onChange={(event) => setType(event.target.value)}><option value="all">All resource types</option><option value="bare-acts">Bare Acts</option><option value="judgments">Judgments</option><option value="notes">Notes</option><option value="question-papers">Question papers</option></select></label>
        <label><span>Sort by</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="alphabetical">A–Z</option><option value="recent">Recently added</option></select></label>
      </div>
      <p className="resource-filter-note">Semester tags and upload dates will appear as resources are catalogued. Existing resources without verified semester or date information are shown under “All semesters”; “Recently added” keeps the current collection order until dates are recorded.</p>
      {filtered.length ? <div className="resource-results">
        {filtered.map((item) => <a className="resource-result" href={item.href} key={item.type + item.name} target="_blank" rel="noopener noreferrer">
          <span className="resource-result-icon" aria-hidden="true">{item.type === "bare-acts" ? "§" : item.type === "notes" ? "N" : "QP"}</span>
          <span className="resource-result-copy"><strong>{item.name}</strong><small>{item.detail}</small></span>
          <span className="resource-result-meta">{typeLabel(item.type)} <span aria-hidden="true">↗</span></span>
        </a>)}
      </div> : <div className="resource-empty"><strong>No matching resources found.</strong><span>Try another keyword or clear one of the filters. Semester-specific listings will appear as verified tags are added.</span><button type="button" onClick={() => { setQuery(""); setSemester("all"); setType("all"); }}>Clear filters</button></div>}
    </section>
  );
}
