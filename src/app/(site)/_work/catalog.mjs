// Examples show a problem, a step the build handles, and a sample result.
// The evidence label describes the underlying work, never the fictional record.
export const groups = [
  {
    id: "calls", title: "Calls & scheduling",
    entries: [
      {
        name: "Phone Receptionist call records", evidenceId: "client-review", kind: "Client project", n8n: true, tour: "call-records",
        input: "A caller needs heating service and asks for a callback before noon.",
        action: "Carry the summary, duration, sentiment and recording reference from the phone system to the customer record.",
        result: "The dispatcher can see the callback request and trace it to the original call.",
        source: ["/automation-fix-sprint#upwork-review", "Read the client review"],
      },
      {
        name: "Missed call text-back", kind: "Internal workflow", n8n: true,
        input: "The line was busy when a customer called.",
        action: "Check the final call status and separate missed calls from answered ones.",
        result: "A missed call enters the text-back path. An answered call skips it.",
      },
      {
        name: "Service request triage", kind: "Test build", n8n: true,
        input: "A caller leaves a short message with no service address.",
        action: "Check what the team needs before it can route the job.",
        result: "The handoff asks for the missing address before anyone offers a visit.",
      },
      {
        name: "Heating and cooling appointments", kind: "Internal workflow", n8n: true,
        input: "A customer asks for a Tuesday morning service visit.",
        action: "Check the business rules and available times before passing a selected slot to booking.",
        result: "The team can distinguish an available time from a confirmed appointment.",
      },
      {
        name: "Follow-up after a booking", kind: "Workflow design", n8n: true,
        input: "A customer books while reminders are still pending.",
        action: "Look for a booking update before the next follow-up.",
        result: "A booked record leaves the reminder sequence.",
      },
      {
        name: "Call preparation briefs", kind: "Internal workflow", n8n: true,
        input: "A salesperson has a list of businesses to research.",
        action: "Use only records a person marked as approved for preparation.",
        result: "The reviewer gets a call brief for each eligible record. Placing a call is a separate decision.",
      },
    ],
  },
  {
    id: "intake", title: "Intake & follow-up",
    entries: [
      {
        name: "Website inquiry routing", evidenceId: "intake-tests", kind: "Internal workflow", n8n: true,
        input: "A visitor asks for an automation repair through a campaign link.",
        action: "Keep the campaign source with the inquiry, prepare a CRM record and notify the team.",
        result: "A reviewer can see the original request and where it came from before replying.",
        source: ["/services/hubspot-lead-automation", "Explore lead intake"],
      },
      {
        name: "Duplicate form submissions", kind: "Test build", n8n: true,
        input: "Two copies of one form submission arrive at the same time.",
        action: "Test whether both attempts can claim the same submission identifier.",
        result: "One attempt gets the work. The other sees an existing claim and holds off.",
      },
      {
        name: "Company screening", kind: "Internal workflow", n8n: true,
        input: "A company appears in two research lists.",
        action: "Compare the company with existing records and check the team’s fit criteria.",
        result: "One qualified company goes to a person for review. No outreach starts at this step.",
      },
      {
        name: "Inbox priority routing", kind: "Workflow design", n8n: true,
        input: "A service question and a general announcement arrive together.",
        action: "Read the message type and sort the two items by priority.",
        result: "The service question appears in the queue for a reply.",
      },
      {
        name: "Conversation handoff", kind: "Internal workflow", n8n: true,
        input: "A contact replies that a colleague handles purchasing.",
        action: "Classify the reply and put the proposed next step in front of a reviewer.",
        result: "The reviewer sees the referral in context and can decide how to respond.",
      },
      {
        name: "Invitation and reply tracking", kind: "Workflow design", n8n: true,
        input: "Two email notifications refer to the same invitation.",
        action: "Match the events before preparing a CRM task.",
        result: "A person sees one item to review and retains control of the response.",
      },
    ],
  },
  {
    id: "research", title: "Research & proposals",
    entries: [
      {
        name: "Opportunity screening", kind: "Workflow design", n8n: true,
        input: "A listing asks for lead automation and mentions a broken form.",
        action: "Give the explicit repair request priority over the broader sales wording.",
        result: "The reviewer sees a repair recommendation and the reason for it.",
      },
      {
        name: "Proposal approval record", kind: "Test build", n8n: true,
        input: "The proposed price differs from the amount a reviewer saw.",
        action: "Compare the saved recommendation and price with the proposed submission.",
        result: "The mismatch stops approval. The proposal stays with the reviewer.",
      },
      {
        name: "Proposal outcome history", kind: "Workflow design", n8n: true,
        input: "A submitted proposal receives a reply and then an interview.",
        action: "Add each event to the proposal’s history in order.",
        result: "A reviewer can distinguish a reply, an interview and an actual win.",
      },
      {
        name: "Sales funnel reporting", kind: "Workflow design", n8n: true,
        input: "A report includes practice submissions alongside real opportunities.",
        action: "Exclude test records and check the amount of evidence behind each rate.",
        result: "The team can see when it has too few examples to justify a pricing change.",
      },
      {
        name: "Company research workspace", kind: "Internal tool",
        input: "A team is comparing several companies for a possible integration.",
        action: "Collect source notes and separate confirmed details from assumptions about fit.",
        result: "Each company has a short brief and an open question to resolve before a proposal.",
      },
      {
        name: "Job listing digest", kind: "Internal workflow", n8n: true,
        input: "Several job alerts arrive in different email formats.",
        action: "Extract the role and source link, then organize the listings for review.",
        result: "A reader gets one digest and can return to the original listing.",
      },
    ],
  },
  {
    id: "decisions", title: "Approvals & evidence",
    entries: [
      {
        name: "Agent Floor decision history", evidenceId: "agent-floor-result", kind: "Prototype", tour: "approvals",
        input: "A sales assistant wants to move a deal from New to Qualified.",
        action: "Show the exact request, collect a decision and compare the reported outcome with a separate observation.",
        result: "If the values disagree, the reviewer sees the conflict and can inspect the evidence before retrying.",
        source: ["/agent-floor", "Explore Agent Floor"],
      },
      {
        name: "AI GRC change review", kind: "Prototype", tour: "evidence",
        input: "The team changes a rule for routing overdue requests.",
        action: "Trace the change to earlier checks and mark which results still cover the new behavior.",
        result: "The reviewer can keep the intake check and ask for a new routing test.",
        source: ["/products", "Explore product research"],
      },
      {
        name: "Draft reply review", kind: "Prototype",
        input: "The original message changes while an operator reviews a suggested response.",
        action: "Compare the current message with the version used to prepare the draft.",
        result: "The earlier review becomes stale. The operator needs to review the updated draft before copying it.",
      },
      {
        name: "Team message review queue", kind: "Test build", n8n: true,
        input: "A teammate flags a message that might contain a business inquiry.",
        action: "Queue the message once and let a reviewer classify it.",
        result: "The reviewer records a possible lead or marks the item reviewed. No one is contacted.",
      },
      {
        name: "Media approval and handoff", kind: "Internal workflow", n8n: true,
        input: "A designer supplies several images for a campaign.",
        action: "Hold the originals privately and prepare a separate copy of the approved asset.",
        result: "The approved copy can be checked while the originals stay private. Scheduling is separate.",
      },
      {
        name: "Publishing queue checks", kind: "Internal workflow", n8n: true,
        input: "Three approved posts sit next to unfinished drafts.",
        action: "Match each item in the batch to its approval before releasing it to the queue.",
        result: "The three approved items move forward and the drafts stay put.",
      },
    ],
  },
  {
    id: "operations", title: "Monitoring & recovery",
    entries: [
      {
        name: "STL AI Ops incident tracking", kind: "Internal tool", tour: "monitoring",
        input: "The same report fails twice and then succeeds.",
        action: "Group related failures and keep a record of the first successful run afterward.",
        result: "An operator sees one incident, its recovery and any later recurrence.",
        source: ["/products", "Explore STL AI Ops"],
      },
      {
        name: "Workflow error grouping", kind: "Internal workflow", n8n: true,
        input: "A service has a brief outage and several processes report errors.",
        action: "Group n8n failures by the workflow, the step and the type of problem.",
        result: "The team can see which errors repeat and which ones clear on their own.",
      },
      {
        name: "Monitor failure alerts", kind: "Internal workflow", n8n: true,
        input: "The process that normally reports failures stops with an error.",
        action: "Use a separate error handler to flag the failed monitor.",
        result: "The team has a warning that its normal reporting path needs attention.",
      },
      {
        name: "Interrupted intake recovery", kind: "Test build", n8n: true,
        input: "An interruption occurs after a form entry is claimed.",
        action: "Check the saved state to distinguish failed work from a completed submission.",
        result: "The test can identify a retry candidate without reopening completed work.",
      },
      {
        name: "Backup readiness checks", kind: "Test build", n8n: true,
        input: "An encrypted backup arrives with an incomplete description.",
        action: "Check required details and compare the file with its recorded fingerprint.",
        result: "The incomplete package fails the check before storage. Recovery still needs a separate test.",
      },
      {
        name: "Daily operations summary", kind: "Internal workflow", n8n: true,
        input: "The team needs an end-of-day view of its work.",
        action: "Bring the day’s activity together in a single team report.",
        result: "The next shift has a common starting point for follow-up.",
      },
    ],
  },
  {
    id: "tools", title: "Team tools",
    entries: [
      {
        name: "Desktop learning app", kind: "Internal tool",
        input: "A learner stops partway through a course.",
        action: "Keep course material and progress in the local learning workspace.",
        result: "The learner can reopen the course in the same profile and find the next lesson.",
      },
      {
        name: "Reusable answer library", kind: "Internal tool", n8n: true,
        input: "Several forms ask variations of a question a team has answered before.",
        action: "Group previous answers by topic and flag wording that needs a fresh review.",
        result: "A writer can start from a reviewed answer and adapt it to the current form.",
      },
      {
        name: "Confirmation matching", kind: "Internal workflow", n8n: true,
        input: "A receipt arrives without enough detail to identify one of two submissions.",
        action: "Compare the details with known applications and set aside unclear matches.",
        result: "A reviewer gets both candidates instead of an automatic update to the wrong record.",
      },
      {
        name: "Supervised desktop jobs", kind: "Internal tool",
        input: "An operator receives a request for a local system report.",
        action: "Separate permission to run the task from permission to share its output.",
        result: "The operator can inspect the result and withhold it if it contains sensitive details.",
      },
      {
        name: "Work assignment and review", kind: "Internal tool",
        input: "Two work requests refer to the same file.",
        action: "Reserve one writer at a time and attach the revision and test results to the review.",
        result: "The reviewer can trace the proposed change to its source before accepting it.",
      },
      {
        name: "Model routing checks", kind: "Test build",
        input: "A program requests a model without the required configuration.",
        action: "Use simulated destinations to check the selection and failure paths.",
        result: "A missing setting stops the example before a service call. The test uses no live account.",
      },
    ],
  },
];

export const catalog = groups.flatMap(({ entries }) => entries);
export const kinds = [...new Set(catalog.map(({ kind }) => kind))];

export function selectGroups(query, category, kind) {
  const terms = query.toLowerCase().trim().split(/\s+/);
  return groups.filter(({ title }) => !category || category === title)
    .map(({ id, title, entries }) => ({
      id, title,
      entries: entries.filter((item) => {
        if (kind && item.kind !== kind) return false;
        const text = [title, item.n8n ? "n8n automation" : "", item.kind, item.name, item.input, item.action, item.result].join(" ").toLowerCase();
        return terms.every((term) => text.includes(term));
      }),
    })).filter(({ entries }) => entries.length);
}
