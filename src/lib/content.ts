export type Package = {
  name: string;
  price: string;
  from?: boolean;
  audience: string;
  includes: string[];
};

export const PACKAGES: Package[] = [
  {
    name: "Local Visibility",
    price: "₹2,999",
    audience: "For small businesses trying creator marketing for the first time.",
    includes: [
      "2 Instagram Reel collaborations",
      "3 Instagram story placements",
      "1–2 local creators",
      "Suggested creator shortlist",
      "Campaign coordination in one location",
      "Basic performance report",
    ],
  },
  {
    name: "Local Growth",
    price: "₹5,999",
    audience: "For businesses that want wider local exposure.",
    includes: [
      "3 Instagram Reel collaborations",
      "6 Instagram story placements",
      "2–3 local creators",
      "Curated creator shortlist",
      "Campaign coordination in one location",
      "Publishing checks and performance report",
    ],
  },
];

export const OTHER_PACKAGES = [
  { name: "Trial campaign", price: "₹999", text: "One creator Reel or one UGC video, for very small businesses." },
  { name: "Regional campaign", price: "From ₹14,999", text: "Several creators across more than one city." },
  { name: "Custom campaign", price: "Quotation", text: "Scoped with you, for larger companies." },
];

/** Starting weights for matching. They add up to 100. */
export const WEIGHTS = [
  { label: "Location and audience relevance", value: 25 },
  { label: "Content niche", value: 20 },
  { label: "Average views and reach", value: 20 },
  { label: "Engagement quality", value: 15 },
  { label: "Budget fit", value: 10 },
  { label: "Demographics and language", value: 10 },
];

export const CHECKS = [
  { name: "Identity verified", text: "We confirm who the creator is, with their consent." },
  { name: "Account ownership verified", text: "We confirm the creator controls the social account they list." },
  { name: "Insights verified", text: "We review recent account insights and look for suspicious engagement." },
  { name: "Campaign history verified", text: "We confirm past collaborations before showing them on a profile." },
];

export const BRAND_STEPS = [
  { title: "Send your brief", text: "Your city, audience, niche, budget, content format and dates." },
  { title: "Get a shortlist", text: "We filter and score creators, then recommend the ones that suit the brief." },
  { title: "Choose and confirm", text: "Compare profiles, deliverables and rates. Both sides agree the terms in writing." },
  { title: "Approve the content", text: "You see the content before it is published." },
  { title: "Go live", text: "Creators publish, and we check each deliverable against the agreement." },
  { title: "Read the report", text: "Content links, views, reach and engagement in one place." },
];

export const CREATOR_STEPS = [
  { title: "Register", text: "Share your social profiles, niche, languages and city." },
  { title: "Get verified", text: "Confirm your identity and that the account is yours." },
  { title: "Add your numbers", text: "Submit recent insights, your rates and your availability." },
  { title: "Receive campaigns", text: "See the full brief, deliverables and pay before you say yes." },
  { title: "Create and publish", text: "Publish the approved content by the agreed date." },
  { title: "Get paid", text: "Payment follows the agreed terms once your deliverables are checked." },
];

export const TIERS = [
  { name: "Nano", range: "1K–10K", role: "Hyperlocal recommendations" },
  { name: "Micro", range: "10K–50K", role: "Local community influence" },
  { name: "Mid-tier", range: "50K–100K", role: "Regional reach" },
  { name: "Macro", range: "100K–500K", role: "Large regional campaigns" },
  { name: "Large", range: "500K+", role: "Wider brand awareness" },
];

export const REPORT = [
  { metric: "Reach", text: "Unique accounts reached, where available" },
  { metric: "Impressions", text: "Total times the content was displayed" },
  { metric: "Video views", text: "How much the Reels were watched" },
  { metric: "Engagement", text: "Likes, comments, shares and saves" },
  { metric: "Link clicks", text: "Traffic the campaign sent you" },
  { metric: "Coupon redemptions", text: "Customers who used your campaign code" },
  { metric: "Cost per result", text: "Spend divided by the outcome you defined" },
];

export const CATEGORIES = [
  { name: "Restaurants and cafes", text: "Openings, food reviews and offers" },
  { name: "Fashion and retail", text: "Collections, store visits and launches" },
  { name: "Beauty and salons", text: "Services, offers and customer experiences" },
  { name: "Fitness and wellness", text: "Memberships and fitness products" },
  { name: "Real estate", text: "Property awareness and project launches" },
  { name: "Education", text: "Admissions and course awareness" },
];
