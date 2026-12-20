// Public statements only. For additions, follow docs/marketing/content-review-checklist.md.
export const results = [
  {
    id: "client-review",
    type: "Client project",
    name: "Phone Receptionist",
    title: "Four call details logged automatically",
    summary: "The client confirmed that their team could see these details in the customer record after a call.",
    outcome: "The client needed call details in the system their team already used. We repaired the connection and added automatic logging. The client confirmed the rollout and all four fields in their customer records.",
    fields: ["Call duration", "Sentiment", "Call summary", "Recording link"],
    review: {
      platform: "Upwork",
      period: "June 2026",
      score: 5,
      author: "Taiquann D.",
      organization: "TDorsey Solutions",
      quote: "Matthew is an absolute professional and an exceptional senior-level engineer.",
    },
    source: { label: "Read the full review", href: "/automation-fix-sprint#upwork-review" },
    tour: "call-records",
  },
  {
    id: "agent-floor-result",
    type: "Internal validation",
    name: "Agent Floor",
    title: "One approved update",
    outcome: "We tested a single change in our own customer system. A person approved the update and the system kept a record of it.",
    finding: "Agent Floor Customer Zero V2 completed one governed HubSpot write with durable evidence.",
    source: { label: "Read the product notes", href: "/products" },
    tour: "approvals",
  },
  {
    id: "intake-tests",
    type: "Automated test",
    name: "Website inquiry routing",
    title: "Three intake checks passed",
    outcome: "We tested our website with fictional requests and a simulated destination. No customer records were created.",
    period: "December 20, 2026",
    checks: [
      { input: "Complete project brief", observed: "The handoff kept the request and campaign source." },
      { input: "Missing project goal", observed: "The system rejected the request before forwarding it." },
      { input: "Repair inquiry", observed: "The handoff kept the service, button label and original page address." },
    ],
    source: {
      label: "Inspect the tests on GitHub",
      href: "https://github.com/irsiya247/stlautomate-next/blob/789326865a359b8403363a352f97c7950213deb1/tests/demand-capture.test.mjs",
    },
  },
];

export const featured = results.find((result) => result.id === "client-review");
