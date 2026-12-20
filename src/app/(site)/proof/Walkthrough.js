"use client";

import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { findStory, stories } from "../_work/stories.mjs";
import Mark from "../_work/Mark";
import s from "./proof.module.css";

function listen(notify) {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
}
const currentStory = () => findStory(window.location.hash);
const defaultStory = () => stories[0];

// A drawing for a sample call. No audio, playback or remote recording.
function Waveform() {
  return (
    <svg viewBox="0 0 363 38" className={s.wave} aria-hidden="true" focusable="false">
      {[4, 7, 4, 10, 17, 31, 18, 24, 13, 7, 9, 17, 26, 31, 24, 9, 4, 12, 17, 8,
        5, 4, 6, 7, 18, 25, 19, 10, 12, 26, 36, 21, 17, 9, 6, 7, 9, 4, 6, 12, 14,
        23, 30, 21, 15, 8, 7, 14, 21, 16, 9, 6, 4, 7, 12, 18, 9, 6, 4, 7, 4]
        .map((height, i) => <rect key={i} x={i * 6} y={(38 - height) / 2} width="3" height={height} rx="1.5" />)}
    </svg>
  );
}

function Example({ story }) {
  const [index, setIndex] = useState(0);
  const [refused, setRefused] = useState(false);
  const card = useRef(null);
  const heading = useRef(null);
  const moving = useRef(false);
  const last = story.steps.length - 1;
  const nextStory = stories[stories.indexOf(story) + 1];
  const step = index === last && refused ? story.refused : story.steps[index];

  function move(to, refuse = false) {
    moving.current = true;
    setIndex(to);
    setRefused(refuse);
  }

  // Measure the incoming record, including its new height, before choosing a scroll position.
  useLayoutEffect(() => {
    if (!moving.current) return;
    moving.current = false;
    heading.current.focus({ preventScroll: true });
    const box = card.current.getBoundingClientRect();
    if (box.top < 72 || box.bottom > window.innerHeight) {
      card.current.scrollIntoView({ block: "start" });
    }
  }, [index, refused]);

  return (
    <div className={s.scene}>
      <div className={s.narrative}>
        <p className={s.kind}><span />{story.type}</p>
        <h2>{story.title}</h2>
        <p className={s.body}>{story.description}</p>
        <a className={s.link} href={story.link[0]}>{story.link[1]} <Mark name="right" size={16} /></a>
        <ol aria-label="Walkthrough progress" className={s.sequence}>
          {story.steps.map(({ label }, i) => (
            <li key={label} aria-current={i === index ? "step" : undefined} data-done={i < index}>
              <span>{i < index ? <Mark name="check" size={14} /> : i + 1}</span>{label}
            </li>
          ))}
        </ol>
      </div>
      <div className={s.sheet} ref={card}>
        <div className={s.bar}>
          <span><Mark name={story.icon} size={16} />{story.product}</span>
          <span>Fictional data</span>
        </div>
        <div className={s.paper}>
          <div className={s.paperTop}>
            <p>Step {index + 1} of {story.steps.length}</p>
            <p>{step.ref}</p>
          </div>
          <h3 tabIndex={-1} ref={heading} aria-describedby="record-note">{step.heading}</h3>
          {step.quote && <><Waveform /><p className={s.quote}>“{step.quote}”</p></>}
          {step.status && (
            <p className={step.caution ? s.caution : s.positive}>
              <Mark name={step.caution ? "flag" : "check"} size={15} />{step.status}
            </p>
          )}
          <dl className={s.fields}>
            {step.rows.map(([name, value]) => (
              <div key={name}><dt>{name}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <p id="record-note" className={s.note}>{step.note}</p>
        </div>
        <div className={s.actions}>
          {index > 0 && <button type="button" className={s.previous} aria-label="Previous step" onClick={() => move(index - 1)}><Mark name="back" size={18} /></button>}
          {step.alternative && <button type="button" className={s.refuse} onClick={() => move(last, true)}>{step.alternative}</button>}
          <button type="button" className={s.forward} onClick={() => move(index === last ? 0 : index + 1)}>
            {step.next ?? "Start again"} <Mark name={index === last ? "again" : "right"} size={17} />
          </button>
        </div>
        {index === last && (
          <a href={nextStory ? "#" + nextStory.id : "/portfolio"} className={s.continueLink}>
            {nextStory ? "Next walkthrough · " + nextStory.label : "Browse the project library"} <Mark name="right" size={16} />
          </a>
        )}
      </div>
    </div>
  );
}

export default function Walkthrough() {
  const story = useSyncExternalStore(listen, currentStory, defaultStory);
  return (
    <section aria-label="Interactive walkthroughs" className={s.theater}>
      {stories.map(({ id }) => <span key={id} className={s.target} id={id} />)}
      <nav aria-label="Choose a walkthrough" className={s.choices}>
        {stories.map(({ id, icon, label }) => (
          <a key={id} href={"#" + id} aria-current={story.id === id ? "location" : undefined}>
            <Mark name={icon} />{label}
          </a>
        ))}
      </nav>
      <Example story={story} key={story.id} />
    </section>
  );
}
