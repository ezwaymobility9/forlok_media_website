import type { Metadata } from "next";
import { BriefForm } from "@/components/BriefForm";
import { CampaignCard, Checks, Steps } from "@/components/Sections";
import { CREATOR_STEPS, TIERS } from "@/lib/content";

export const metadata: Metadata = {
  title: "For creators",
  description:
    "Find genuine paid collaborations with local businesses in Andhra Pradesh and Telangana. Small and emerging creators are welcome.",
  alternates: { canonical: "/creators" },
};

export default function Creators() {
  return (
    <>
      <section className="hero hero-page">
        <div className="wrap hero-grid">
          <div>
            <h1>Paid collaborations with businesses near you.</h1>
            <p className="lead">
              Get discovered for your local audience and your content. See the brief, the deliverables
              and the pay before you accept.
            </p>
            <div className="actions">
              <a className="button" href="#start">Join as a creator</a>
            </div>
          </div>
          <CampaignCard />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="intro">
            <h2>From sign-up to payment</h2>
            <p>There is no charge to receive basic paid collaboration opportunities.</p>
          </div>
          <Steps steps={CREATOR_STEPS} />
        </div>
      </section>

      <section className="section navy">
        <div className="wrap split split-top">
          <div className="intro">
            <h2>A thousand followers is enough to start</h2>
            <p>
              Different campaigns need different creators. We look at your recent views and how local
              your audience is before we look at follower count.
            </p>
          </div>
          <dl className="table">
            {TIERS.map((t) => (
              <div key={t.name}>
                <dt>{t.name} <span>{t.range}</span></dt>
                <dd>{t.role}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="intro">
            <h2>What we check</h2>
            <p>
              Each check has its own label on your profile, so businesses know what is confirmed.
              Sponsored content must be clearly disclosed, following ASCI guidelines.
            </p>
          </div>
          <Checks />
        </div>
      </section>

      <BriefForm initialRole="creator" />
    </>
  );
}
