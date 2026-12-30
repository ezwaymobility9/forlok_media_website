import type { Metadata } from "next";
import Link from "next/link";
import { BriefForm } from "@/components/BriefForm";
import { LaunchMap } from "@/components/LaunchMap";
import { MatchDemo } from "@/components/MatchDemo";
import { CampaignCard, Checks, Packages, Steps, Weights } from "@/components/Sections";
import { BRAND_STEPS } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Connecting local influence with local business.</h1>
            <p className="lead">
              Tell us your city, what you sell and your budget. ForLokMedia shortlists suitable local
              creators and helps you run the campaign, from brief to report.
            </p>
            <div className="actions">
              <a className="button" href="#start">Plan a campaign</a>
              <Link className="button button-line" href="/creators">Join as a creator</Link>
            </div>
            <p className="hero-place">Starting in Vijayawada and Guntur</p>
          </div>
          <MatchDemo />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="telugu" lang="te">మన ఊరి క్రియేటర్లు. మన ఊరి వ్యాపారాలు.</p>
          <div className="two-sides">
            <div>
              <h2>Businesses need affordable local promotion</h2>
              <p>
                Finding the right creator means hours of Instagram searches, separate messages and
                quotes that are hard to compare. Then comes the wait to see if the post goes up.
              </p>
              <Link href="/brands">How it works for businesses</Link>
            </div>
            <div>
              <h2>Creators need genuine paid work</h2>
              <p>
                Regional creators have real local audiences, but little direct access to local
                businesses, unclear requirements and payments that arrive late.
              </p>
              <Link href="/creators">How it works for creators</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section navy">
        <div className="wrap">
          <div className="intro">
            <h2>We rank creators by fit, not follower count</h2>
            <p>
              A creator with 5,000 engaged followers in Vijayawada can suit a Vijayawada restaurant
              better than one with 100,000 followers spread across India. These are our starting
              weights, and we adjust them as campaigns finish.
            </p>
          </div>
          <Weights />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="intro">
            <h2>One campaign, six steps</h2>
            <p>Our team coordinates each one with you.</p>
          </div>
          <Steps steps={BRAND_STEPS} />
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <div className="intro">
            <h2>Four checks, four separate labels</h2>
            <p>One badge can hide a lot. A creator&apos;s profile shows exactly which checks are done.</p>
          </div>
          <Checks />
        </div>
      </section>

      <Packages />

      <section className="section tint">
        <div className="wrap split">
          <div className="intro">
            <h2>Creators can find the campaign too</h2>
            <p>
              Businesses describe the campaign once. Suitable creators see the budget, deliverables
              and language up front, and decide whether to take part.
            </p>
            <Link href="/creators">See what creators get</Link>
          </div>
          <CampaignCard />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="intro">
            <h2>First Vijayawada and Guntur, then the region</h2>
            <p>
              We are starting where we can meet businesses and creators in person. Hyderabad,
              Visakhapatnam, Tirupati and Narasaraopet are planned next.
            </p>
            <p>In another city? Send your brief anyway, so we know where to go.</p>
          </div>
          <LaunchMap />
        </div>
      </section>

      <BriefForm />
    </>
  );
}
