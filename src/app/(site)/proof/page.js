import { socialImages, withSocialPreview } from "../../social-preview.mjs";
import Mark from "../_work/Mark";
import { catalog, groups } from "../_work/catalog.mjs";
import { stories } from "../_work/stories.mjs";
import Walkthrough from "./Walkthrough";
import s from "./proof.module.css";

export const metadata = withSocialPreview({
  title: "What We’ve Built | Automation Projects | STL Automate",
  description: "Walk through a real client project, an approval prototype, a change review and a workflow monitor using fictional records. Explore more automation examples.",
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
          <a className={s.outline} href="/portfolio"><Mark name="list" />Browse {catalog.length} examples <Mark name="right" size={17} /></a>
        </header>

        <div className={s.interactive}><Walkthrough /></div>
        <noscript>
          <style>{`.${s.interactive}{display:none}`}</style>
          {stories.map((story) => (
            <article className={s.staticStory} key={story.id}>
              <p className={s.eyebrow}>{story.type} · {story.product}</p>
              <h2>{story.title}</h2>
              <p>{story.description}</p>
              <ol>{story.steps.map((step) => <li key={step.label}><strong>{step.heading}. </strong>{step.note}</li>)}</ol>
              {story.refused && <p>{story.refused.note}</p>}
              <a className={s.link} href={story.link[0]}>{story.link[1]}</a>
            </article>
          ))}
        </noscript>
        <section className={s.review} id="client-review" aria-labelledby="client-title">
          <div>
            <p className={s.eyebrow}>Verified Upwork review</p>
            <h2 id="client-title">The client’s perspective</h2>
            <p className={s.body}>The client describes how we stabilized their Phone Receptionist and added call details directly to their customer records.</p>
          </div>
          <figure>
            <blockquote>“Matthew is an absolute professional and an exceptional senior-level engineer.”</blockquote>
            <figcaption>Taiquann D. <span>· TDorsey Solutions</span></figcaption>
            <a className={s.link} href="/automation-fix-sprint#upwork-review">Read the full review <Mark name="right" size={16} /></a>
          </figure>
        </section>

        <section className={s.validation} aria-labelledby="validation-title">
          <div>
            <p className={s.eyebrow}>Internal validation</p>
            <h2 id="validation-title">What we tested in Agent Floor</h2>
          </div>
          <div>
            <p className={s.body}>Agent Floor Customer Zero V2 completed one governed HubSpot write with durable evidence.</p>
            <p className={s.body}>We tested one approved update in our own system. The sales example above illustrates the review process with a fictional deal.</p>
            <a className={s.link} href="/products">Read the product notes <Mark name="right" size={16} /></a>
          </div>
        </section>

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
