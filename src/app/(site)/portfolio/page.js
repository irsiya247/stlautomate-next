import { socialImages, withSocialPreview } from "../../social-preview.mjs";
import Mark from "../_work/Mark";
import Library from "./Library";
import s from "./portfolio.module.css";

export const metadata = withSocialPreview({
  title: "Project Library | Workflow Examples | STL Automate",
  description: "Explore automation projects by task, from scheduling and lead intake to approvals and recovery. See how each example works and what the team receives.",
  alternates: { canonical: "https://www.stlautomate.com/portfolio" },
}, socialImages.customAutomation);

export default function Portfolio() {
  return (
    <main className={s.page}>
      <div className={s.wrap}>
        <header className={s.intro}>
          <a href="/proof" className={s.link}><Mark name="back" size={17} /> Project walkthroughs</a>
          <h1>Project <span>library.</span></h1>
          <p>Open any example to see the request, the steps we built or designed and a sample result. We use fictional records throughout.</p>
        </header>
        <Library />
        <section className={s.context}>
          <h2>How we count the work</h2>
          <p>Our December 2026 inventory listed 53 project workspaces and 88 n8n workflow records. The workspaces include research, planning and archives. The workflow records include drafts, tests and inactive versions.</p>
          <p>One project can use several workflows. We group related work into examples and leave private material out. Only examples marked “Client project” describe client work.</p>
          <p>STL Automate uses self-hosted n8n for its internal production automation.</p>
          <a href="/tech" className={s.link}>See how we use the technology <Mark name="right" size={17} /></a>
        </section>
        <div className={s.end}>
          <a href="/proof" className={s.link}><Mark name="back" size={17} /> Back to walkthroughs</a>
          <a href="/start-project" className={s.primary}>Start a project <Mark name="right" size={17} /></a>
        </div>
      </div>
    </main>
  );
}
