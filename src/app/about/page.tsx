import type { Metadata } from "next";
import Link from "next/link";
import { LaunchMap } from "@/components/LaunchMap";
import { PARENT_NAME, PARENT_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "ForLokMedia is a location-based influencer marketing marketplace from Forlok Technologies, starting in Andhra Pradesh and Telangana.",
  alternates: { canonical: "/about" },
};

const SUMMARY = [
  {
    title: "The opportunity",
    text: "Local businesses need affordable digital promotion, while regional creators need genuine monetization opportunities. Finding and managing these collaborations remains fragmented.",
  },
  {
    title: "Our solution",
    text: "A location-based influencer marketing marketplace that connects businesses with relevant creators using location, niche, audience quality, engagement, average views and budget.",
  },
  {
    title: "Who it is for",
    text: "Local businesses, startups, regional brands and social media influencers, initially across Andhra Pradesh and Telangana.",
  },
  {
    title: "Business model",
    text: "Campaign service fees, marketplace commissions, brand subscriptions, premium discovery and managed marketing services.",
  },
  {
    title: "What sets us apart",
    text: "Hyperlocal discovery, regional creator relationships, transparent campaign pricing, verification and performance reporting.",
  },
  {
    title: "Long-term objective",
    text: "A scalable regional creator economy platform that makes professional influencer collaborations accessible to businesses of all sizes.",
  },
];

export default function About() {
  return (
    <>
      <section className="hero hero-page">
        <div className="wrap">
          <h1>Creator marketing a small business can use again and again.</h1>
          <p className="lead">
            Our mission is to simplify influencer marketing by connecting local businesses with
            relevant, verified creators through affordable, transparent and performance-driven
            collaborations.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <dl className="summary">
            {SUMMARY.map((s) => (
              <div key={s.title}>
                <dt>{s.title}</dt>
                <dd>{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split">
          <div className="intro">
            <h2>Launch strategy</h2>
            <p>
              We start with a service-assisted marketplace in Vijayawada and Guntur, where our team
              works on each campaign directly. Once businesses are coming back for more, we expand to
              Hyderabad and other regional markets.
            </p>
          </div>
          <LaunchMap />
        </div>
      </section>

      <section className="section navy">
        <div className="wrap split split-top">
          <div className="intro">
            <h2>Part of Forlok</h2>
            <p>
              ForLokMedia is a product of <a href={PARENT_URL}>{PARENT_NAME}</a>, the company behind{" "}
              <a href="https://ezway.in">eZway</a>.
            </p>
          </div>
          <div className="intro">
            <h2>Our vision</h2>
            <p>
              To become a trusted regional creator collaboration ecosystem that empowers businesses of
              every size and creates sustainable opportunities for content creators across India.
            </p>
            <Link className="button button-light" href="/#start">Work with us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
