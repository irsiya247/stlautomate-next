import { socialImages, withSocialPreview } from "../../social-preview.mjs";
import Results from "../_work/Results";
import Mark from "../_work/Mark";
import { catalog, groups } from "../_work/catalog.mjs";
import { stories } from "../_work/stories.mjs";
import Walkthrough from "./Walkthrough";
import s from "./proof.module.css";

export const metadata = withSocialPreview({
  title: "What We’ve Built | Automation Projects | STL Automate",
  description: "See a client’s review, one internal validation and three intake checks. Explore four interactive automation walkthroughs with fictional records.",
  alternates: { canonical: "https://www.stlautomate.com/proof" },
}, socialImages.customAutomation);

export default function ProofPage() {
  return (
    <main className={s.page}>
      <div className={s.wrap}>
        <header className={s.intro}>
          <div>
            <p className={s.eyebrow}>Project walkthroughs</p>
            <h1>What we’ve <span>built.</span></h1>
            <p className={s.lead}>Follow a call into a customer record or decide whether to approve a change. Try each walkthrough with fictional data.</p>
          </div>
          <div className={s.shortcuts}>
            <a className={s.link} href="#results">View project results <Mark name="down" size={17} /></a>
            <a className={s.outline} href="/portfolio"><Mark name="list" />Browse {catalog.length} examples <Mark name="right" size={17} /></a>
          </div>
        </header>

        <div className={s.interactive}>
          <noscript><style>{`.${s.theater}{display:none}`}</style></noscript>
          {/* Each link lands on the interactive panel or its matching static story. */}
          {stories.map((story) => (
            <div className={s.target} id={story.id} key={story.id}>
              <noscript>
                <article className={s.staticStory}>
                  <p className={s.eyebrow}>{story.type} · {story.product}</p>
                  <h2>{story.title}</h2>
                  <p>{story.description}</p>
                  <ol>{story.steps.map((step) => <li key={step.label}><strong>{step.heading}. </strong>{step.note}</li>)}</ol>
                  {story.refused && <p>{story.refused.note}</p>}
                  <a className={s.link} href={story.link[0]}>{story.link[1]}</a>
                </article>
              </noscript>
            </div>
          ))}
          <Walkthrough />
        </div>

        <Results />

        <section className={s.library} aria-labelledby="more-work">
          <div>
            <p className={s.eyebrow}>Project library</p>
            <h2 id="more-work">Find work like yours.</h2>
            <p className={s.body}>Explore {catalog.length} examples across {groups.length} areas. Each one shows what comes in, how the system handles it and what the team sees next.</p>
            <a className={s.primary} href="/portfolio">Browse all examples <Mark name="right" size={17} /></a>
          </div>
          <div className={s.categories}>
            {groups.map(({ title, id }) => (
              <a key={title} href={"/portfolio#" + id}>{title}<Mark name="right" size={17} /></a>
            ))}
          </div>
        </section>
        <section className={s.end}>
          <h2>Have a workflow that needs attention?</h2>
          <p>See what a focused repair includes, from finding the failure to checking the final handoff.</p>
          <a className={s.link} href="/services/automation-repair">See the Automation Fix Sprint <Mark name="right" size={17} /></a>
        </section>
      </div>
    </main>
  );
}
