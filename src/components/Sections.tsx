import { CHECKS, OTHER_PACKAGES, PACKAGES, WEIGHTS } from "@/lib/content";

export function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="steps">
      {steps.map((s) => (
        <li key={s.title}>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Weights() {
  return (
    <ul className="weights">
      {WEIGHTS.map((w) => (
        <li key={w.label} style={{ flexGrow: w.value }}>
          <b>{w.value}%</b>
          <span>{w.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function Checks() {
  return (
    <ul className="checks">
      {CHECKS.map((c) => (
        <li key={c.name}>
          <h3>{c.name}</h3>
          <p>{c.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Packages() {
  return (
    <section className="section" id="packages">
      <div className="wrap">
        <div className="intro">
          <h2>Packages with the deliverables written down</h2>
          <p>
            Introductory pilot prices. The creators and exact deliverables are confirmed in your
            campaign agreement before work starts.
          </p>
        </div>
        <div className="packages">
          {PACKAGES.map((p) => (
            <article key={p.name} className="package">
              <h3>{p.name}</h3>
              <p className="price">{p.price}</p>
              <p>{p.audience}</p>
              <ul className="ticks">
                {p.includes.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <a className="button" href="#start">
                Ask about {p.name}
              </a>
            </article>
          ))}
          <dl className="other-packages">
            {OTHER_PACKAGES.map((p) => (
              <div key={p.name}>
                <dt>{p.name}</dt>
                <dd className="price">{p.price}</dd>
                <dd>{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function CampaignCard() {
  return (
    <article className="campaign">
      <p className="fine">Example campaign listing</p>
      <h3>New cafe launch, Vijayawada</h3>
      <p className="price">₹6,000</p>
      <dl>
        <div><dt>Niche</dt><dd>Food and lifestyle</dd></div>
        <div><dt>Deliverables</dt><dd>Reels and stories</dd></div>
        <div><dt>Language</dt><dd>Telugu</dd></div>
        <div><dt>Location</dt><dd>Vijayawada</dd></div>
      </dl>
    </article>
  );
}
