import Mark from "./Mark";
import { featured, results } from "./results.mjs";
import s from "./results.module.css";

function Rating({ review }) {
  return (
    <p className={s.rating}>
      <span aria-hidden="true">{"★".repeat(review.score)}</span>
      <strong>{review.score}/5</strong> on {review.platform} · {review.period}
    </p>
  );
}

export function FeaturedResult() {
  return (
    <section className={s.featured} aria-labelledby="featured-result">
      <div className={s.featureBody}>
        <div>
          <p className={s.label}>{featured.type} · {featured.name}</p>
          <h2 id="featured-result">{featured.title}</h2>
          <p className={s.summary}>{featured.summary}</p>
          <ul className={s.fields}>
            {featured.fields.map((field) => <li key={field}><Mark name="check" size={16} />{field}</li>)}
          </ul>
        </div>
        <div className={s.featureLinks}>
          <Rating review={featured.review} />
          <a className={s.link} href="/proof#results">See project results and sources <Mark name="right" size={17} /></a>
        </div>
      </div>
    </section>
  );
}

function Record({ entry }) {
  const { id, type, name, title, outcome, review, fields, checks, source, finding, tour, period } = entry;
  return (
    <article id={id} aria-labelledby={id + "-title"} className={review ? s.client : s.record}>
      <div>
        <p className={s.label}>{type} · {name}</p>
        <h3 id={id + "-title"}>{title}</h3>
        <p className={s.summary}>{outcome}</p>
        {fields && (
          <ul className={s.fields}>
            {fields.map((field) => <li key={field}><Mark name="check" size={16} />{field}</li>)}
          </ul>
        )}
        {finding && <p className={s.finding}>{finding}</p>}
        {checks && (
          <details className={s.checks}>
            <summary>View {checks.length} checks · {period}<Mark name="down" size={17} /></summary>
            <dl>
              {checks.map(({ input, observed }) => (
                <div key={input}>
                  <dt><Mark name="check" size={16} />{input}</dt>
                  <dd>{observed}</dd>
                </div>
              ))}
            </dl>
          </details>
        )}
      </div>
      {review && (
        <figure className={s.quote}>
          <Rating review={review} />
          <blockquote>“{review.quote}”</blockquote>
          <figcaption>{review.author} <span>· {review.organization}</span></figcaption>
        </figure>
      )}
      <div className={s.actions}>
        <a href={source.href} className={s.link}>{source.label}<Mark name="right" size={16} /></a>
        {tour && <a className={s.secondary} href={"#" + tour}>Try the example</a>}
      </div>
    </article>
  );
}

export default function Results() {
  return (
    <section id="results" className={s.results} aria-labelledby="results-title">
      <h2 id="results-title">Project results</h2>
      <p className={s.intro}>See what a client confirmed, what we verified in our own system and what we tested with sample data.</p>
      <div className={s.grid}>
        {results.map((entry) => <Record entry={entry} key={entry.id} />)}
      </div>
    </section>
  );
}
