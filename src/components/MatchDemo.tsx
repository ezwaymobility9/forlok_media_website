"use client";

import { useState } from "react";
import { flushSync } from "react-dom";

/** Illustrative profiles, not real creators. */
const CREATORS = [
  { id: "a", name: "Creator A", followers: 8, views: 5, score: 92 },
  { id: "b", name: "Creator B", followers: 25, views: 7, score: 84 },
  { id: "c", name: "Creator C", followers: 75, views: 3, score: 67 },
];

type Sort = "score" | "followers";

const NOTES: Record<Sort, string> = {
  score: "Creator A has the fewest followers and the best fit for a Vijayawada restaurant.",
  followers: "Creator C has the most followers, but averages the fewest views per Reel.",
};

export function MatchDemo() {
  const [sort, setSort] = useState<Sort>("score");
  const rows = [...CREATORS].sort((x, y) => y[sort] - x[sort]);

  function change(next: Sort) {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !document.startViewTransition) return setSort(next);
    document.startViewTransition(() => flushSync(() => setSort(next)));
  }

  return (
    <section className="match" aria-label="Example of creator matching">
      <dl className="match-brief">
        <div><dt>Campaign</dt><dd>New restaurant branch</dd></div>
        <div><dt>City</dt><dd>Vijayawada</dd></div>
        <div><dt>Language</dt><dd>Telugu</dd></div>
        <div><dt>Budget</dt><dd>₹10,000</dd></div>
      </dl>
      <div className="segmented" role="group" aria-label="Rank creators by">
        <button type="button" aria-pressed={sort === "score"} onClick={() => change("score")}>
          Rank by local fit
        </button>
        <button type="button" aria-pressed={sort === "followers"} onClick={() => change("followers")}>
          Rank by followers
        </button>
      </div>
      <ol className="match-list">
        {rows.map((c, i) => (
          <li key={c.id} data-top={i === 0} style={{ viewTransitionName: `creator-${c.id}` }}>
            <span className="match-name">{c.name}</span>
            <span className="match-stats">
              {c.followers}K followers, {c.views}K average Reel views
            </span>
            <span className="match-score">
              <b>{c.score}</b>/100
            </span>
            <span className="match-bar" aria-hidden="true">
              <span style={{ width: `${c.score}%` }} />
            </span>
          </li>
        ))}
      </ol>
      <p className="match-note" aria-live="polite">{NOTES[sort]}</p>
      <p className="fine">Illustrative profiles and scores.</p>
    </section>
  );
}
