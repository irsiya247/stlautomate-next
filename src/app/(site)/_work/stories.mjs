// Only fictional records belong in these browser-side illustrations.
export const stories = [
  {
    id: "call-records", icon: "phone", label: "Call records",
    type: "Client project", product: "Phone Receptionist",
    title: "What happens after the call?",
    description: "A client needed call details in their customer records. We repaired the handoff and added the call summary, duration, sentiment and recording link.",
    link: ["/automation-fix-sprint#upwork-review", "Read the client review"],
    steps: [
      {
        label: "The call", heading: "Incoming service call", ref: "CALL 204",
        quote: "Our heat is out. Could someone call me back before noon?",
        rows: [["Call ended", "8:42 AM"], ["Duration", "2 min 14 sec"]],
        note: "The caller asked for a callback. No appointment was made.",
        next: "See the call details",
      },
      {
        label: "The handoff", heading: "Call details", ref: "CALL 204",
        rows: [["Summary", "No heat. Callback requested before noon."], ["Duration", "2 min 14 sec"], ["Sentiment", "Concerned"], ["Recording", "Reference 204"]],
        note: "The call summary and the recording reference travel together.",
        next: "Open the customer record",
      },
      {
        label: "The record", heading: "Customer history", ref: "CALL 204",
        status: "Call logged",
        rows: [["Request", "Heating service"], ["Next step", "Call back before noon"], ["Call details", "2 min 14 sec · Concerned"], ["Recording", "Reference 204 attached"]],
        note: "The dispatcher can see the next step and find the original call in one place.",
      },
    ],
  },
  {
    id: "approvals", icon: "approval", label: "Approvals",
    type: "Working prototype", product: "Agent Floor",
    title: "Who approved the change?",
    description: "An agent proposes a change to a sales record. Agent Floor lets a person check the request, decide and compare the reported result with the evidence.",
    link: ["/agent-floor", "Explore Agent Floor"],
    steps: [
      {
        label: "Request", heading: "Proposed change", ref: "DEAL 104",
        rows: [["Record", "Equipment estimate"], ["Current stage", "New"], ["Requested stage", "Qualified"], ["Requested by", "Sales assistant"]],
        note: "The request is waiting for a person. The record still says New.",
        next: "Review the request",
      },
      {
        label: "Decision", heading: "Review the scope", ref: "DEAL 104",
        rows: [["Change", "New → Qualified"], ["Reason", "The buyer requested an estimate."], ["Scope", "This deal only"]],
        note: "Choose a sample decision. Approval covers one stage change. Refusal leaves the request closed.",
        next: "Approve", alternative: "Refuse",
      },
      {
        label: "Evidence", heading: "Decision history", ref: "DEAL 104",
        status: "Needs investigation", caution: true,
        rows: [["Decision", "Approved by reviewer"], ["Reason", "Estimate requested"], ["Agent reported", "Qualified"], ["Record shows", "New"]],
        note: "The two values disagree. Check the original record and who supplied each result before trying again.",
      },
    ],
    refused: {
      label: "Evidence", heading: "Decision history", ref: "DEAL 104",
      status: "Request refused",
      rows: [["Decision", "Refused by reviewer"], ["Reason", "Qualification needs more evidence"], ["Authorized changes", "None"]],
      note: "The reviewer kept the request closed. The team can ask for supporting information.",
    },
  },
  {
    id: "evidence", icon: "change", label: "Change review",
    type: "In validation", product: "AI GRC",
    title: "Which checks still count?",
    description: "When instructions change, earlier tests can lose relevance. Our AI GRC prototype traces a change to the evidence a reviewer needs to check again.",
    link: ["/products", "See the research behind it"],
    steps: [
      {
        label: "Revision", heading: "Routing rule revised", ref: "RULE 07",
        rows: [["Before", "Send urgent cases to the duty team."], ["After", "Also route missed deadlines to the duty team."], ["Unchanged", "Required intake fields"]],
        note: "The team changed how it routes cases. The intake form stayed the same.",
        next: "Compare the checks",
      },
      {
        label: "Impact", heading: "Evidence comparison", ref: "RULE 07",
        rows: [["Required fields", "Same form and rules"], ["Urgent cases", "Existing test covers these"], ["Missed deadlines", "No result under the new rule"]],
        note: "The intake test still applies. The earlier routing test cannot answer the new question.",
        next: "See the review list",
      },
      {
        label: "Review", heading: "Review list", ref: "RULE 07",
        status: "One open check", caution: true,
        rows: [["Keep", "Intake field test"], ["Recheck", "Route an overdue case"], ["Evidence needed", "Destination and reviewer’s finding"]],
        note: "The reviewer can focus on the open question. The revised rule still needs a test.",
      },
    ],
  },
  {
    id: "monitoring", icon: "pulse", label: "Monitoring",
    type: "Internal tool", product: "STL AI Ops",
    title: "Is this a new incident?",
    description: "Our read-only monitor groups repeated warnings, tracks recovery and flags a returning problem. The operator can follow one incident without changing the workflow.",
    link: ["/products", "See our internal tools"],
    steps: [
      {
        label: "Failure", heading: "Report delivery failed", ref: "EVENT 08",
        status: "Open incident", caution: true,
        rows: [["9:00 AM", "Daily report timed out"], ["Alert", "Operations team notified"], ["Workflow", "Unchanged"]],
        note: "A person can investigate which step failed. The monitor leaves the original work alone.",
        next: "See a repeated failure",
      },
      {
        label: "Repeat", heading: "Same problem again", ref: "EVENT 08",
        rows: [["9:00 AM", "Delivery timed out"], ["9:02 AM", "Same step timed out again"], ["Failures", "2"], ["Open incidents", "1"]],
        note: "The second warning belongs with the first. The team has one incident to investigate.",
        next: "Check for recovery",
      },
      {
        label: "Recovery", heading: "Delivery recovered", ref: "EVENT 08",
        status: "Recovered",
        rows: [["9:08 AM", "Next delivery succeeded"], ["Incident", "Recovery recorded"], ["If the issue returns", "Reopen the incident"]],
        note: "The next delivery worked. The operator still needs to check whether the earlier report arrived.",
      },
    ],
  },
];

export const findStory = (hash) => stories.find((story) => "#" + story.id === hash) ?? stories[0];
