"use client";

import { useRef, useState } from "react";
import Mark from "../_work/Mark";
import { catalog, groups, kinds, selectGroups } from "../_work/catalog.mjs";
import s from "./portfolio.module.css";

function Example({ item }) {
  return (
    <details className={s.example}>
      <summary>
        <span className={s.name}>{item.name}</span>
        <span className={s.tag}>{item.kind}</span>
        <span className={s.toggle}><Mark name="down" size={20} /></span>
      </summary>
      <div className={s.explanation}>
        <dl>
          {[["Starting point", item.input], ["How it works", item.action], ["Sample result", item.result]].map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {(item.tour || item.evidenceId || item.source || item.n8n) && (
          <div className={s.references}>
            {item.tour && <a href={"/proof#" + item.tour} className={s.link}>Try the walkthrough <Mark name="right" size={16} /></a>}
            {item.evidenceId && <a href={"/proof#" + item.evidenceId} className={s.link}>View project result <Mark name="right" size={16} /></a>}
            {item.source && <a href={item.source[0]} className={s.link}>{item.source[1]} <Mark name="right" size={16} /></a>}
            {item.n8n && <span>n8n workflow</span>}
          </div>
        )}
      </div>
    </details>
  );
}

export default function Library() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [kind, setKind] = useState("");
  const search = useRef(null);
  const results = selectGroups(query, category, kind);
  const count = results.reduce((total, group) => total + group.entries.length, 0);

  function clear() {
    setQuery("");
    setCategory("");
    setKind("");
    search.current.focus();
  }

  return (
    <>
      <div id="filters" className={s.filters}>
        <noscript><style>{`.${s.controls}{display:none}`}</style></noscript>
        <div role="search" aria-label="Project library" className={s.controls}>
          <label>
            Search examples
            <span className={s.search}>
              <Mark name="search" />
              <input className="ph-no-capture" ref={search} type="search" placeholder="Try approvals, CRM or n8n" autoComplete="off"
                value={query} onChange={(event) => setQuery(event.target.value)} />
            </span>
          </label>
          <label>Task area
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="">All areas</option>
              {groups.map(({ title }) => <option key={title}>{title}</option>)}
            </select>
          </label>
          <label>Type of work
            <select value={kind} onChange={(event) => setKind(event.target.value)}>
              <option value="">All types</option>
              {kinds.map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
        </div>
        <div className={s.info}>
          <p role="status">{count} of {catalog.length} examples</p>
          {(query || category || kind) && <button type="button" className={s.link} onClick={clear}>Clear filters</button>}
        </div>
      </div>
      {count === 0 && <div className={s.empty}><h2>No examples match those filters.</h2><p>Try a shorter search or clear the filters to see all examples.</p></div>}
      {results.map(({ title, entries, id }) => (
        <section key={id} id={id} className={s.group} aria-labelledby={id + "-title"}>
          <div className={s.groupIntro}>
            <h2 id={id + "-title"}>{title}</h2>
            <a href="#filters" className={s.link}>Back to search ↑</a>
          </div>
          {entries.map((item) => <Example key={item.name} item={item} />)}
        </section>
      ))}
    </>
  );
}
