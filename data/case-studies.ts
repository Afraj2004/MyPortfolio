// Case studies follow the Impact-First STAR layout for analytics.
// The site shows no metrics, percentages or numeric results: overview of the work only.

export type Metric = {
  label: string
  /** Count-up number; null when `text` (e.g. a range) is shown instead */
  value: number | null
  /** Pre-formatted display such as a range; takes precedence over `value` */
  text?: string
  prefix?: string
  suffix?: string
  decimals?: number
}

export type CaseStudy = {
  id: string
  title: string
  tag: string
  headline: Metric
  context: string
  hypothesis: string
  stack: string[]
  metrics: { primary: string; secondary: string[]; guardrail: string[] }
  stats: { test: string; alpha: string; power: string; result: string }
  impact: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: "emandate",
    title: "eMandate conversion: fixing a mis-reported metric",
    tag: "Metric definition · Reporting accuracy",
    headline: { label: "Corrected how eMandate conversion is calculated and reported", value: null, text: "Measurement fix" },
    context:
      "Approved borrowers register an **eMandate** (UPI Autopay, debit card or net banking) before disbursal. Weekly OKR reporting showed conversion well below what operations saw on the ground.",
    hypothesis:
      "**H1:** the dashboard calculation was **under-counting successful mandates**, so the gap was a measurement problem and not a product problem.",
    stack: ["**SQL**", "**ClickHouse**", "**Tableau**", "OKR reporting"],
    metrics: {
      primary: "**eMandate conversion rate** (approved → mandate registered), new and repeat users",
      secondary: ["Conversion by mandate method"],
      guardrail: ["Reconciliation against source records"],
    },
    stats: {
      test: "Measurement correction, not an experiment",
      alpha: "No significance test applies",
      power: "Not applicable",
      result: "Reported conversion moved closer to what operations observed for both new and repeat users",
    },
    impact:
      "After the calculation was corrected, reporting reflected **true conversion**. These are **reporting** changes, so leadership now sees real performance and can target genuine drop-off.",
  },
  {
    id: "mcm-v3",
    title: "Risk-tiered pre-due-date messaging policy",
    tag: "Collections · Policy analysis",
    headline: { label: "Fewer scheduled messages for lower-risk borrowers", value: null, text: "Risk tiers" },
    context:
      "Every borrower got the same pre-due-date message schedule. Product moved to a **risk-tiered policy** that sends fewer messages to lower-risk borrowers. I built the risk tiers, ran the pre-live analysis and prepared the post-live impact readouts.",
    hypothesis:
      "**H1:** lower-risk borrowers cure just as well with fewer messages, which cuts communication cost with no loss in repayment.",
    stack: ["**SQL**", "**ClickHouse**", "**Tableau**", "Cohort analysis"],
    metrics: {
      primary: "**Final cure rate**, month over month, by risk tier",
      secondary: ["Scheduled messages per borrower by tier"],
      guardrail: ["Cure rate for medium- and high-risk tiers"],
    },
    stats: {
      test: "Before/after comparison by risk tier (not randomised)",
      alpha: "No significance test run",
      power: "Not applicable",
      result: "Confounders: rollout template issues, a legacy SMS campaign, IVR timeouts",
    },
    impact:
      "Message volume came down for lower-risk tiers while their cure held steady. I flagged a **softer cure trend in the medium-risk tier** and **recommended adding messages in the days just before the due date**.",
  },
  {
    id: "ivr-timeouts",
    title: "Pre-due-date cure decline and IVR timeouts",
    tag: "Collections · Root-cause analysis",
    headline: { label: "Traced a cure decline to coverage gaps and IVR call timeouts", value: null, text: "Root cause" },
    context:
      "Pre-due-date cure fell in early September against August, after changes to messaging coverage and a rise in IVR call failures.",
    hypothesis:
      "**H1:** the decline came from **two overlapping causes**, reduced messaging coverage and IVR calls timing out, and not from borrower behaviour.",
    stack: ["**SQL**", "**ClickHouse**", "**Tableau**", "Call-log analysis"],
    metrics: {
      primary: "**Pre-due-date cure rate**",
      secondary: ["Final cure rate", "IVR timeout share of call logs"],
      guardrail: ["Coverage of messaging by borrower tier"],
    },
    stats: {
      test: "Period comparison, early September vs August (not randomised)",
      alpha: "No significance test run",
      power: "Not applicable",
      result: "Pre-due-date cure dipped while final cure stayed broadly stable",
    },
    impact:
      "Traced the pre-due-date cure dip to **coverage gaps** and a **high share of IVR timeouts**, and gave operations a concrete failure to fix while the team moved pre-due-date calling to a **voice bot**.",
  },
  {
    id: "bot-data-quality",
    title: "Bot coverage and duplicate call-log fixes",
    tag: "Data quality · Instrumentation",
    headline: { label: "Closed gaps in bot coverage and call-log reporting", value: null, text: "Data quality" },
    context:
      "Bot-calling metrics looked wrong. Coverage was under-reported and call volumes were inflated, so teams were making decisions on bad numbers.",
    hypothesis:
      "**H1:** the gaps were **pipeline faults**: same-day surrendered cases were never fetched, an API cap limited pushes, and vendor logs contained duplicates.",
    stack: ["**SQL**", "**ClickHouse**", "**Tableau**", "Data-quality checks"],
    metrics: {
      primary: "**Share of active cases pushed** to the bot",
      secondary: ["Reported bot coverage", "Duplicate-log rate by user"],
      guardrail: ["Reconciliation against vendor records"],
    },
    stats: {
      test: "Reconciliation against source and vendor records",
      alpha: "Not applicable (data-quality audit)",
      power: "Not applicable",
      result: "Found users with far more calls in our database than in the vendor's records, and widespread duplicate logs",
    },
    impact:
      "Flagged the ingestion gap and the API cap, and worked with engineering on fixes so **all active cases** reach the bot. Duplicate logs were reported and corrected so **call-churn metrics** stop overstating volume.",
  },
]

export const sqlSnippet = {
  title: "failure_root_cause.sql",
  query: `WITH failures AS (
  SELECT user_id, step, error_code, gateway,
         row_number() OVER (PARTITION BY user_id, step
                            ORDER BY event_time DESC) AS rn
  FROM payment_events
  WHERE status = 'failed'
)
SELECT step,
       multiIf(error_code LIKE 'PG_%', 'payment gateway',
               error_code LIKE 'BANK_%', 'bank / partner',
               error_code LIKE 'USER_%', 'user', 'internal') AS cause,
       any(gateway) AS sample_gateway
FROM failures WHERE rn = 1
GROUP BY step, cause ORDER BY step;`,
  // Synthetic output so the demo renders; labelled as such in the UI.
  rows: [
    ["mandate_auth", "bank / partner", "gateway_a"],
    ["mandate_submit", "user", "gateway_b"],
    ["repayment", "payment gateway", "gateway_a"],
  ],
  columns: ["step", "cause", "sample_gateway"],
}

export const pipelineNodes = [
  { id: "app", label: "App events", note: "Instrumented user and agent events from the consumer and field-agent apps." },
  { id: "warehouse", label: "ClickHouse / BigQuery", note: "Raw events land here; queried with SQL window functions." },
  { id: "models", label: "SQL models", note: "Funnel, cohort and SLA definitions kept as versioned queries, with data-quality checks." },
  { id: "bi", label: "Tableau", note: "Dashboards and weekly OKR reporting for product and operations." },
]
