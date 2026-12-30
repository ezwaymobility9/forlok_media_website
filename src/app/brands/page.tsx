import type { Metadata } from "next";
import { BriefForm } from "@/components/BriefForm";
import { Packages, Steps } from "@/components/Sections";
import { BRAND_STEPS, CATEGORIES, REPORT } from "@/lib/content";

export const metadata: Metadata = {
  title: "For businesses",
  description:
    "Run an Instagram creator campaign in your own city. Shortlisted local creators, clear deliverables, and a report at the end.",
  alternates: { canonical: "/brands" },
};

export default function Brands() {
  return (
    <>
      <section className="hero hero-page">
        <div className="wrap">
          <h1>Promote your business with creators from your own city.</h1>
          <p className="lead">
            You don&apos;t need to search Instagram. Tell us your location, category and budget, and we
            shortlist suitable creators and help you manage the campaign.
          </p>
          <div className="actions">
            <a className="button" href="#start">Send a brief</a>
            <a className="button button-line" href="#packages">See packages</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="intro">
            <h2>From brief to report</h2>
          </div>
          <Steps steps={BRAND_STEPS} />
        </div>
      </section>

      <Packages />

      <section className="section navy">
        <div className="wrap split split-top">
          <div className="intro">
            <h2>See what you spent and what you received</h2>
            <p>
              Your report covers what the creator and platform make available. Reach, views and
              engagement tell you about exposure. They are not the same as sales, so we agree on the
              outcome you want to track before the campaign starts.
            </p>
          </div>
          <dl className="table">
            {REPORT.map((r) => (
              <div key={r.metric}>
                <dt>{r.metric}</dt>
                <dd>{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split-top">
          <div className="intro">
            <h2>Good for places people visit</h2>
            <p>
              Local, visual businesses are the easiest to show in a Reel. Startups, new apps and
              regional brands are welcome too.
            </p>
          </div>
          <dl className="table">
            {CATEGORIES.map((c) => (
              <div key={c.name}>
                <dt>{c.name}</dt>
                <dd>{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <BriefForm />
    </>
  );
}
