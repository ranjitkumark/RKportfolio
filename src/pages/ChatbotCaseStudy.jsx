import React, { useState } from "react";
import {
  Quote,
  SectionHeading,
  SubHeading,
  Label,
  List,
  PlaceholderImage,
  IssueCard,
  useScrollSpy,
  CaseStudyNav,
  CaseStudyPageShell,
  ViewToggle,
} from "../components/CaseStudyKit.jsx";
import escalationImg from "../assets/case-studies/chatbot/escalation-flow.png";
import taskFlowImg from "../assets/case-studies/chatbot/task-flow.png";
import feedbackImg from "../assets/case-studies/chatbot/feedback-interface.png";
import finalImg from "../assets/case-studies/chatbot/final-interface.png";

const NAV_SECTIONS = [
  { id: "situation", label: "Situation" },
  { id: "stakes", label: "Stakes" },
  { id: "strategy", label: "Strategy" },
  { id: "decisions", label: "Decisions" },
  { id: "impact", label: "Impact" },
  { id: "growth", label: "Growth" },
];

function MethodNote({ children }) {
  return <p className="text-[13px] italic text-muted mt-4">{children}</p>;
}

function DataTable({ columns, rows }) {
  return (
    <div className="bg-card border border-band/30 rounded-xl p-4 text-left overflow-x-auto">
      <table className="w-full text-[13px] text-body min-w-[640px]">
        <thead>
          <tr className="text-left text-muted">
            {columns.map((col, i) => (
              <th key={i} className="pb-2 pr-4 font-medium align-bottom">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-band/20">
              {row.map((cell, j) => (
                <td key={j} className={`py-3 pr-4 align-top ${j === 0 ? "font-medium text-heading" : ""}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ScorecardTable() {
  const rows = [
    ["Eligibility (“Am I eligible for dental?”)", 3, 3, 3, 2, 3],
    ["Repeat question", 1, 3, 3, 2, 2],
    ["Out of scope", 1, 1, 3, 4, 1],
    ["Typo'd query", 3, 3, 3, 3, 2],
    ["Before login", 2, 2, 3, 3, 3],
  ];
  const average = ["Average", 2.0, 2.4, 3.0, 2.8, 2.2];
  return (
    <div className="bg-card border border-band/30 rounded-xl p-4 text-left overflow-x-auto">
      <table className="w-full text-[13px] text-body min-w-[520px]">
        <thead>
          <tr className="text-left text-muted">
            <th className="pb-2 font-medium">Scenario</th>
            <th className="pb-2 font-medium text-center">Consistency</th>
            <th className="pb-2 font-medium text-center">Accuracy</th>
            <th className="pb-2 font-medium text-center">Tone</th>
            <th className="pb-2 font-medium text-center">Clarity</th>
            <th className="pb-2 font-medium text-center">Actionability</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              <td className="py-1 pr-2 align-top font-medium text-heading">{row[0]}</td>
              <td className="py-1 align-top text-center">{row[1]}</td>
              <td className="py-1 align-top text-center">{row[2]}</td>
              <td className="py-1 align-top text-center">{row[3]}</td>
              <td className="py-1 align-top text-center">{row[4]}</td>
              <td className="py-1 align-top text-center">{row[5]}</td>
            </tr>
          ))}
          <tr className="border-t border-band/30">
            <td className="py-1 pr-2 align-top font-semibold text-heading">{average[0]}</td>
            <td className="py-1 align-top text-center font-semibold text-heading">{average[1]}</td>
            <td className="py-1 align-top text-center">{average[2]}</td>
            <td className="py-1 align-top text-center">{average[3]}</td>
            <td className="py-1 align-top text-center">{average[4]}</td>
            <td className="py-1 align-top text-center font-semibold text-heading">{average[5]}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

const SKIM_META = [
  {
    label: "SCOPE",
    value: "AI Virtual Assistant · benefits, HSA, enrollment, life events, escalation",
  },
  {
    label: "TIMELINE",
    value: "Internal beta through 2025 · v1 redesign and testing through May 2026 · v2 in design now",
  },
  {
    label: "OUTCOME",
    value: "v1 shipped: adoption, task completion and confidence up; escalations and abandonment down",
  },
];

const SKIM_STATS = [
  { value: "5 of 5", label: "Test scenarios the original bot failed" },
  { value: "76%", label: "Wanted the assistant to retry before reporting a problem" },
  { value: "8", label: "Agentic design principles now guiding v2" },
];

function SkimView() {
  return (
    <div>
      <h1 className="text-[32px] sm:text-[44px] leading-[1.15] font-semibold text-heading mb-6 max-w-3xl">
        From an FAQ bot employees ignored, to an AI assistant with voice, to an agent that does the work with them.
      </h1>
      <p className="text-[15px] sm:text-[16px] leading-relaxed text-body max-w-2xl">
        An AI assistant was already live inside the benefits portal, but employees had stopped using it just as it
        was heading out to client employers. I separated a model problem from a design problem, rebuilt the
        experience into one that guides tasks, recovers before asking for feedback, and hands off to a person with
        full context. v2 now makes it agentic — it does the legwork, the employee approves.
      </p>
      <p className="text-[14px] font-medium text-accent mt-4">
        Lead UX Designer &nbsp;| Conversational UX, AI Assistance, Agentic Design
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 pt-8 border-t border-band/30">
        {SKIM_META.map((item) => (
          <div key={item.label}>
            <Label>{item.label}</Label>
            <p className="text-[14px] leading-relaxed text-heading">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mt-14">
        {SKIM_STATS.map((stat) => (
          <div key={stat.label}>
            <p className="text-[32px] sm:text-[40px] font-bold text-accent font-poppins leading-none">{stat.value}</p>
            <p className="text-[13px] text-muted mt-2">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FullView() {
  return (
    <>
      {/* SITUATION */}
      <section id="situation" className="pb-16">
        <SectionHeading eyebrow="Where it started.">Situation</SectionHeading>
        <p className="text-[15px] leading-relaxed text-body">
          Employees opened the assistant, didn't get what they needed, and emailed HR instead.
        </p>
        <p className="text-[15px] leading-relaxed text-body mt-4">
          The AI Virtual Assistant lived inside an employee benefits portal, answering questions about coverage, HSA
          balances, enrollment windows and personal details. It was technically live and working. People just
          weren't using it.
        </p>
        <Quote>
          That's a harder starting point than a blank canvas. A new assistant gets the benefit of the doubt. A
          returning one has to overcome a learned expectation that it won't help.
        </Quote>
      </section>

      {/* STAKES */}
      <section id="stakes" className="py-16 border-t border-band/30">
        <SectionHeading eyebrow="Why it mattered.">Stakes</SectionHeading>
        <p className="text-[15px] leading-relaxed text-body">
          Internal beta wrapped in 2025, and the product was being prepared for rollout to client organizations.
          That changed the problem. A weak assistant used by our own employees is an internal disappointment —
          people route around it and HR absorbs the cost. The same assistant shipped to client employers is a
          product liability. Every client's HR team forms its impression in the first week.
        </p>
        <Quote>
          So the work had a deadline and a bar: find out why it was failing, and get it to a standard worth putting
          in front of paying customers.
        </Quote>
      </section>

      {/* STRATEGY */}
      <section id="strategy" className="py-16 border-t border-band/30">
        <SectionHeading eyebrow="Separating two problems that looked like one.">Strategy</SectionHeading>
        <p className="text-[15px] leading-relaxed text-body">
          The brief described an accuracy problem. To test that, I scored the live assistant on five realistic
          scenarios, rating each from 1 to 5 on five dimensions.
        </p>
        <div className="mt-4">
          <ScorecardTable />
        </div>
        <MethodNote>
          All five failed, but consistency (2.0) and actionability (2.2) scored lowest — not accuracy (2.4).
        </MethodNote>
        <p className="text-[15px] leading-relaxed text-body mt-4">
          Separating these into two different failures was the most important analysis in the project, because each
          had a different owner, timeline and fix.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
          <IssueCard title="Model limits (engineering)">
            Intent detection was weak, and out-of-scope recognition barely worked. The assistant had no memory
            across turns, so a repeated question got the identical answer. It accepted dates in one format without
            saying which. Most important, the data model had no concept of eligibility, only current enrollment — so
            "am I eligible for dental?" and "show all my benefits" both dead-ended.
          </IssueCard>
          <IssueCard title="Experience failures (design)">
            Where accuracy scored 3, actionability scored 2. The assistant often found the right information and
            still left the user stuck. Every reply ended with the same four fixed chips, whatever had just happened.
          </IssueCard>
        </div>
        <p className="text-[15px] leading-relaxed text-body mt-4">
          The typo case isolated this cleanly. The assistant understood the misspelled question and answered it{" "}
          <em>correctly</em>, and still failed, because the reply acknowledged nothing and offered no next step.
        </p>
        <p className="text-[15px] leading-relaxed text-body mt-4">
          I took the model gaps to the AI team as a documented roadmap rather than quietly designing around them.
          The design half was mine, and it was substantial.
        </p>
        <Quote>
          Design decides what a model limit feels like. An assistant that can't parse a date can reject the input
          silently or show the expected format. One that can't answer can dead-end or hand off with full context.
          Same limit, different product.
        </Quote>

        <SubHeading>The reframe</SubHeading>
        <p className="text-[15px] leading-relaxed text-body">
          This wasn't an FAQ bot. It was a <strong className="font-semibold text-heading">Benefits Assistant</strong>{" "}
          — a system that helps people complete things. That idea shipped as v1 and now drives v2.
        </p>
        <div className="mt-4">
          <DataTable
            columns={["", "Before: FAQ bot", "v1: AI assistant with voice", "v2: Agentic assistant"]}
            rows={[
              ["Status", "Internal beta, losing users", "Tested and shipped", "In design now"],
              [
                "Its job",
                "Retrieve an answer",
                "Understand and guide the task step by step",
                "Do the legwork; the employee reviews and approves",
              ],
              [
                "How people use it",
                "Four fixed chips, or typing",
                "Adaptive chips, typing or voice",
                "Conversation, with prepared steps to approve",
              ],
              [
                "When it's wrong",
                "Repeats itself or gives a generic fallback",
                "Retries, then escalates with context",
                "Stops, explains why, and hands off before anything commits",
              ],
              [
                `"How do I add a dependent?"`,
                `"Review your benefits portal"`,
                "Walks the employee through adding the dependent",
                "Prepares the change, checks the deadline, shows the cost, submits only after approval",
              ],
            ]}
          />
        </div>

        <SubHeading>How I approached it</SubHeading>
        <p className="text-[15px] leading-relaxed text-body">
          Before touching any UI, I wrote nine research questions in three groups:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
          <div className="text-left">
            <Label>Why it failed before</Label>
            <List
              items={["Why was the bot idea dropped previously?", "What do most users need help with?"]}
            />
          </div>
          <div className="text-left">
            <Label>How support works today</Label>
            <List
              items={[
                "How do users reach the support team now?",
                "How long does a query take to resolve?",
                "What process resolves tickets today?",
              ]}
            />
          </div>
          <div className="text-left">
            <Label>What the assistant should own</Label>
            <List
              items={[
                "Which tickets can it handle?",
                "Which shouldn't it handle, and why?",
                "Where should it sit in the portal?",
                "What are the best practices for chatbot design?",
              ]}
            />
          </div>
        </div>
        <p className="text-[15px] leading-relaxed text-body mt-4">
          Two of these did most of the work. <em>Why was it dropped previously?</em> kept me from redesigning into a
          wall someone had already hit. <em>Which tickets shouldn't go to the chatbot?</em> made scope a deliberate
          decision rather than something found later through failure.
        </p>
        <div className="mt-4">
          <DataTable
            columns={["Study", "Stage & participants", "What I did", "What I found", "What it changed"]}
            rows={[
              [
                "Conversation and UX audit",
                "FAQ bot; existing data",
                "Reviewed chatbot transcripts, failed search queries, HR escalation categories, enrollment and HSA support journeys, and every portal entry point",
                "People came to finish tasks, but the bot pointed them elsewhere. The same four chips followed every reply",
                "Reframed the product from retrieving answers to guiding tasks; chips now adapt",
              ],
              [
                "Stakeholder input",
                "FAQ bot; HR stakeholder",
                "Walked through failed scenarios to separate model limits from design problems",
                `The bot had no eligibility data, only current enrollment, so "Am I eligible?" and "Show all my benefits" both dead-ended`,
                "Data and model fixes went to engineering as a roadmap; the experience stayed with design",
              ],
              [
                "Scenario scoring",
                "FAQ bot; 5 scenarios, 5 dimensions",
                "Ran eligibility, repeat question, out of scope, typo and before-login scenarios on the live bot, scored 1 to 5",
                "All five failed. Consistency (2.0) and actionability (2.2) were lowest; accuracy was 2.4",
                "Focus moved from accuracy to next steps, repeat detection and recovery",
              ],
              [
                "Preference survey",
                "v1; 7 employees, directional",
                "Asked about placement, onboarding style, window controls and movability",
                "71.4% wanted it docked bottom-center; 71.4% preferred clickable options to typing; 57.1% needed both minimize and close; movability split evenly, with 14.3% indifferent",
                "Docked placement, chips alongside typing, both window controls; movability left out of the first release",
              ],
              [
                "Task-based usability testing",
                "v1 redesign; employees",
                "Tested five tasks: check an HSA balance, add a dependent, understand a medical plan, find contribution limits, reach a human",
                `Buttons plus typing beat typing alone. Explaining "why" raised confidence. People wanted a human option visible but rarely used it when the AI worked`,
                "Replies explain their reasoning; reassurance that a human is reachable",
              ],
              [
                "Comparative feedback study",
                "v1; 6 participants, unmoderated desktop, May 2026",
                "Compared feedback controls on hover (A) with always visible (B), using direct questions, a card sort and discussion",
                "Card sort: hover most natural for 68%; always visible preferred by 4 of 5 profiled participants. After a thumbs-down, 76% wanted a retry first. 64% expected a human after repeated failures",
                "Always-visible controls with lighter visual weight; retry-first recovery; a question asked twice became an escalation trigger",
              ],
              [
                "AI design guideline review",
                "v2; secondary research",
                "Reviewed about 50 guidelines from Microsoft's Guidelines for Human-AI Interaction, Google's People + AI Guidebook and Agent Experiences (AXD), tested against six traits of benefits",
                "Few general guidelines cover irreversible elections or benefits deadlines",
                "Eight design principles and an autonomy ladder for agentic features, now guiding v2",
              ],
            ]}
          />
        </div>
        <MethodNote>
          The survey sample was small, so I treated it as directional, not conclusive. The split on movability was
          useful precisely because it was inconclusive — it showed a real difference in preference rather than a
          shared need, so it didn't justify engineering effort in the first release.
        </MethodNote>
      </section>

      {/* DECISIONS */}
      <section id="decisions" className="py-16 border-t border-band/30">
        <SectionHeading eyebrow="Documented with pros, cons, and a stated call.">Decisions</SectionHeading>
        <p className="text-[15px] leading-relaxed text-body">
          Five principles guided v1: understand intent rather than keywords, guide rather than lecture, reduce
          typing wherever possible, recover gracefully from failure, and escalate with context. Six decisions
          carried real tension. I documented each with pros, cons and a stated call, so the reasoning would survive
          after me.
        </p>

        <SubHeading>v1 — shipped</SubHeading>

        <p className="text-[14.5px] font-semibold text-heading mt-6">1. Specialist over generalist</p>
        <p className="text-[15px] leading-relaxed text-body mt-2">
          A generalist assistant reads as smarter, but every wrong answer damages trust across the whole system. A
          specialist has clear scope and builds trust through reliability, at the cost of seeming limited.
        </p>
        <p className="text-[15px] leading-relaxed text-body mt-4">
          I went specialist and handled the downside through framing. The assistant opens by naming what it
          specializes in and offers three to five high-volume questions, positioning its scope as expertise. Those
          questions refresh periodically, so it doesn't harden into a static FAQ list. Testing backed this: when the
          assistant explained why it showed something, confidence went up.
        </p>

        <p className="text-[14.5px] font-semibold text-heading mt-8">
          2. Withholding the permanent "talk to a human" button
        </p>
        <p className="text-[15px] leading-relaxed text-body mt-2">
          The hardest call, and the one I'd defend most carefully. A dedicated button respects people's time. It
          also lowers AI adoption: fewer people ever discover the assistant handles quick answers, which is the
          whole business case.
        </p>
        <p className="text-[15px] leading-relaxed text-body mt-4">
          I withheld it in favor of smart escalation, and made the handoff good enough to justify that. Eight
          triggers route to a person:
        </p>
        <List
          items={[
            "The user asks for an agent",
            "The assistant can't solve the problem",
            "The same question is asked twice",
            "The request is beyond what the assistant can do",
            "The assistant doesn't understand",
            "An error is detected",
            "Confidence falls below a threshold (no user action needed)",
            "Sentiment analysis flags frustration (no user action needed)",
          ]}
        />
        <p className="text-[15px] leading-relaxed text-body mt-4">
          The last two matter most, because they don't require the user to speak up for themselves. A frustrated
          employee shouldn't have to find the magic words.
        </p>
        <p className="text-[15px] leading-relaxed text-body mt-4">
          Every trigger leads to an offer, "Want to connect?", rather than a forced transfer, so the user keeps
          control. On yes, the specialist gets the full conversation and user details and continues from where the
          assistant stopped. Declining returns the user to the assistant. Either way, the conversation closes with a
          rating and an optional comment.
        </p>
        <PlaceholderImage src={escalationImg} alt="Human support transition flow" />
        <Quote>
          This decision carried real risk. Making help harder to reach is hostile if the AI underneath isn't good
          enough. It was only defensible because it came with the recovery design below, a plan to measure
          AI-resolved against transferred conversations, and a commitment to revisit within three to six months.
        </Quote>

        <p className="text-[14.5px] font-semibold text-heading mt-8">3. Recovery before reporting</p>
        <p className="text-[15px] leading-relaxed text-body mt-2">
          The feedback study produced the clearest signal in the project. Asked what should happen after a
          thumbs-down,{" "}
          <strong className="font-semibold text-heading">76% wanted the assistant to try to recover first.</strong>{" "}
          Only 12% wanted an immediate form, and 8% wanted feedback collected silently. One participant put it in one
          line:
        </p>
        <Quote>Why ask me why, just give me the right answer.</Quote>
        <p className="text-[15px] leading-relaxed text-body">
          So a thumbs-down doesn't log a complaint. The assistant says "I may not have answered that clearly" and
          offers to try again first, and the retry gives a better answer. In the prototype, a vague reply about
          reviewing the benefits portal became a specific explanation of qualifying life events and where to make
          updates.
        </p>
        <PlaceholderImage src={feedbackImg} alt="Recovery sequence and redesigned feedback interface" />
        <p className="text-[15px] leading-relaxed text-body mt-4">
          Only if the user would rather explain do they see reason chips: didn't answer my question, information was
          unclear, needed more details, or skip feedback. An acknowledgment and an optional detail form follow.
          Everything stays inside the conversation, with no modals and no interruption to the task in progress.
        </p>
        <p className="text-[15px] leading-relaxed text-body mt-4">
          The same study found{" "}
          <strong className="font-semibold text-heading">64% expected a human after repeated failures</strong>, and
          one participant said two failures should surface support right away. That confirmed the repeat-question
          trigger: two failures is the point where people stop believing the system can help.
        </p>

        <p className="text-[14.5px] font-semibold text-heading mt-8">
          4. Choosing trust over tidiness when the data disagreed
        </p>
        <p className="text-[15px] leading-relaxed text-body mt-2">
          The feedback study contradicted itself, and resolving that is the decision I'm most confident in. I tested
          two versions with 6 participants: version A showed thumbs on hover, version B below every reply.
        </p>
        <p className="text-[15px] leading-relaxed text-body mt-4">
          <strong className="font-semibold text-heading">Card sorting favored hover.</strong> Hover was most natural
          for 68% of participants. Always-visible was most natural for 22%, acceptable for 48%, disruptive for 30%.
        </p>
        <p className="text-[15px] leading-relaxed text-body mt-4">
          <strong className="font-semibold text-heading">Stated preference favored always visible.</strong> Four of
          five profiled participants preferred it. They noticed the controls immediately and linked visibility with
          trust. One said it made them feel they had a voice; another, that it showed the product cared about
          quality.
        </p>
        <p className="text-[15px] leading-relaxed text-body mt-4">
          Both were real. Always-visible controls were found easily but felt repetitive, even "survey-like," in long
          conversations. Hover was cleaner, but most people never noticed the controls; one said they'd never have
          given feedback because they didn't know they could.
        </p>
        <Quote>
          Averaging the two would have served neither. The card sort measured what feels pleasant moment to moment;
          stated preference measured what makes the system feel trustworthy.
        </Quote>
        <p className="text-[15px] leading-relaxed text-body">
          For an assistant rebuilding credibility it had already lost, trust won. I shipped always-visible controls
          and treated the repetition finding as a limit on their visual weight, not a reason to hide them.
        </p>

        <p className="text-[14.5px] font-semibold text-heading mt-8">
          5. Voice and interface decisions before client rollout
        </p>
        <p className="text-[15px] leading-relaxed text-body mt-2">
          Small on their own; together, they changed how the assistant reads.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
          <IssueCard title="Voice input">
            A microphone beside the text field. Speaking is faster for many people, more accessible for anyone who
            finds typing hard, and groundwork for attachments and images later.
          </IssueCard>
          <IssueCard title="The name">
            The assistant had shipped under a human first name. I renamed it "AI Virtual assistant." A
            human-sounding name for a machine is a trust risk when selling to employers, and the new name dropped
            the memory of a bot that didn't work.
          </IssueCard>
          <IssueCard title="Header">
            Icon and label that scan in one pass, a shorter header so more conversation shows, and a clear close
            control. Dismissing the assistant should be effortless, not a dark pattern.
          </IssueCard>
          <IssueCard title="Timestamps">
            Removed from AI replies, where they added clutter and felt like a ticketing system. Kept for human
            support, where they show how long someone has waited.
          </IssueCard>
        </div>

        <p className="text-[14.5px] font-semibold text-heading mt-8">6. Tasks as guided flows, not answer templates</p>
        <p className="text-[15px] leading-relaxed text-body mt-2">
          I designed the most common tasks as step-by-step flows in the chat, starting with life events and adding a
          dependent. The assistant asks rather than assumes — for example, whether a dependent shares the employee's
          address. It shows eligible plans with ineligible ones explained, not hidden, and shows the cost impact
          before confirmation. Every flow has an exit, such as "I'll update later" or "I'll upload later," so nobody
          gets stuck mid-task.
        </p>
        <PlaceholderImage src={taskFlowImg} alt="Add family member flow diagram" />

        <SubHeading>v2 — in progress</SubHeading>
        <p className="text-[15px] leading-relaxed text-body">
          In v1, the employee drove every step of a guided flow. In v2, the assistant gathers, pre-fills, checks and
          prepares, then shows the impact and waits for a yes. Once an assistant can act, the design question
          changes from "what should it say next?" to "what should it do next, and when should it hold back?"
        </p>

        <p className="text-[14.5px] font-semibold text-heading mt-8">7. Principles before screens</p>
        <p className="text-[15px] leading-relaxed text-body mt-2">
          Benefits raises the stakes. A wrong action can become a wrong paycheck deduction or a coverage gap, and
          pre-tax elections are generally locked for the plan year. So before designing v2 screens, I wrote design
          principles for agentic features. I reviewed about 50 guidelines from Microsoft, Google and Agent
          Experiences, merged the duplicates, and tested each against six traits of benefits: high stakes, hard to
          reverse, regulated, sensitive data, deadline-driven, and low benefits literacy. Eight principles came out.
        </p>
        <div className="mt-4">
          <DataTable
            columns={["Principle", "What it means", "In the v2 life event flow"]}
            rows={[
              [
                "1. People decide",
                "The agent does the legwork; a person makes every decision that changes coverage or cost",
                "The assistant prepares the dependent and plan change; the employee confirms and HR approves",
              ],
              [
                "2. Be transparent",
                "Say what it can and can't do; every fact traces to its source and reason",
                "Explains eligibility in plain words, linked to the plan rule",
              ],
              [
                "3. Preview the impact",
                "Before anything commits, show who, what, how much, when, and whether it can be undone",
                `Cost before and after, premium, effective date and tax impact, then "Confirm changes?"`,
              ],
              [
                "4. Work with the calendar",
                "Time help to the deadlines that matter",
                "Checks the event date against the change window and shows the deadline",
              ],
              [
                "5. Speak plainly",
                "Plain, accessible, inclusive, empathetic",
                "No jargon; no assumptions about family shape; a fitting tone for births and divorce",
              ],
              [
                "6. Expect mistakes",
                "When unsure, narrow the scope or ask; always offer a way forward",
                "A late event stops with an explanation and an offer to reach HR",
              ],
              [
                "7. Be predictable",
                "Build from known components; approvals stay in fixed controls",
                "The same plan and cost cards each time; the confirm button is never inside generated content",
              ],
              [
                "8. Protect data",
                "The agent sees and does only what the employee can",
                "Asks only for the dependent details it needs; every action is logged",
              ],
            ]}
          />
        </div>
        <p className="text-[15px] leading-relaxed text-body mt-4">
          An autonomy ladder sets how far the assistant may go on each action. The higher the stakes, the lower the
          level.
        </p>
        <div className="mt-4">
          <DataTable
            columns={["Level", "The assistant…", "Life event example"]}
            rows={[
              ["1. Inform", "Answers and explains", "Explains which life events qualify"],
              ["2. Suggest", "Proposes options; the person chooses", "Compares plans for the new family size"],
              ["3. Prepare", "Drafts for review; nothing is committed", "Pre-fills the new dependent from the conversation"],
              ["4. Act with approval", "Acts only after explicit confirmation", "Submits the change the employee confirmed"],
              [
                "5. Act and report",
                "Acts within guardrails and can be undone",
                "Saves progress and reminds the employee before the window closes",
              ],
            ]}
          />
        </div>
        <MethodNote>
          Some things are never automated, however good the assistant gets: electing, changing or waiving coverage,
          and approving life-event documents.
        </MethodNote>

        <p className="text-[14.5px] font-semibold text-heading mt-8">8. The life event flow, redesigned for an agent</p>
        <p className="text-[15px] leading-relaxed text-body mt-2">
          The first v2 flow takes the v1 guided flow and gives every step a defined behavior: the assistant acts,
          asks, pauses, stops or hands off.
        </p>
        <List
          items={[
            <>
              <strong className="font-semibold text-heading">Act:</strong> checks the event date against the change
              window itself, and finds eligible plans.
            </>,
            <>
              <strong className="font-semibold text-heading">Ask:</strong> "Same address as you?" and "Cover them in
              all your benefits?"
            </>,
            <>
              <strong className="font-semibold text-heading">Pause:</strong> shows the cost before and after,
              premium, effective date and tax impact, then asks "Confirm changes?"
            </>,
            <>
              <strong className="font-semibold text-heading">Stop:</strong> "Other event" goes to the life event page
              instead of a guess. A date outside the window stops the flow, with the reason explained.
            </>,
            <>
              <strong className="font-semibold text-heading">Hand off:</strong> confirmed changes are "saved and sent
              for HR review," never reported as done. A late event is offered to HR with the details attached.
            </>,
          ]}
        />
        <p className="text-[15px] leading-relaxed text-body mt-4">
          Next, I'm testing this flow with employees, focusing on whether people trust the preview and understand
          why the assistant stops.
        </p>
      </section>

      {/* IMPACT */}
      <section id="impact" className="py-16 border-t border-band/30">
        <SectionHeading eyebrow="What changed.">Impact</SectionHeading>
        <p className="text-[15px] leading-relaxed text-body">After v1 shipped:</p>
        <List
          items={[
            "Chatbot adoption increased.",
            "Task completion improved.",
            "HR escalations for common questions decreased.",
            "User confidence improved.",
            "Conversation abandonment decreased.",
          ]}
        />
        <MethodNote>These are directional; I don't publish confidential business metrics.</MethodNote>
        <p className="text-[15px] leading-relaxed text-body mt-4">
          Task-based testing also confirmed two design bets.{" "}
          <strong className="font-semibold text-heading">Buttons plus typing beat typing alone</strong>, consistent
          with the 71.4% who preferred clickable onboarding — an open text field isn't freedom when you can't see
          what the system can do. And{" "}
          <strong className="font-semibold text-heading">explaining reasoning increased confidence</strong>, which is
          what makes specialist positioning work.
        </p>
        <Quote>
          One finding complicated a decision rather than confirming it. People wanted a visible "talk to a person"
          option but rarely used it when the AI was working. That qualifies the withheld button rather than
          vindicates it. What people wanted was reassurance that a human was reachable. A persistent line saying a
          specialist is available on request might give that reassurance without the cost to adoption.
        </Quote>
        <p className="text-[15px] leading-relaxed text-body">
          <strong className="font-semibold text-heading">v2 status.</strong> The principles and autonomy ladder are
          in place, and the life event flow is designed. Flow testing with employees comes next, with a baseline
          measured before launch.
        </p>
        <PlaceholderImage src={finalImg} alt="Final v1 assistant interface" />
      </section>

      {/* GROWTH */}
      <section id="growth" className="pt-16">
        <SectionHeading eyebrow="What I'd carry forward.">Growth</SectionHeading>
        <List
          items={[
            "Model quality and interaction design are both necessary; neither is enough alone. The most useful test case was one where the model worked and the interaction still failed.",
            "Trust is built through recovery, not perfection. What brings people back is the thirty seconds after a wrong answer.",
            "When research methods disagree, the disagreement is the finding. Working out what each method measured gave me a decision I could defend; averaging them would have produced a mediocre one.",
            "Conversation is navigation. An open text field isn't freedom if people can't see what's available. Chips, progressive disclosure and featured questions show the way.",
            "An assistant that acts needs designed limits as much as designed capabilities. That's what v2 is built on.",
          ]}
        />

        <SubHeading>What I'd do differently</SubHeading>
        <List
          items={[
            "Measure the baseline harder. I had qualitative scoring and directional data from small samples, but no clean completion rate before the redesign. For v2, I'm setting the baseline before launch.",
            "Test the withheld human button as an A/B, the way I eventually did with feedback visibility. The reasoning was sound, but it stayed a reasoned bet longer than it needed to.",
            "Surface the eligibility data gap sooner. It was a data-model limit that emerged through scenario testing. Finding it in week one would have changed what I scoped.",
          ]}
        />
        <p className="text-[15px] leading-relaxed text-body mt-4">
          <strong className="font-semibold text-heading">What's next.</strong> Testing the v2 life event flow with
          employees, then extending the same principles to an assistant for benefits admins, now in planning. Admin
          actions can affect hundreds of employees at once, so the autonomy ladder and impact preview matter even
          more there.
        </p>

        <SubHeading>My contribution</SubHeading>
        <p className="text-[15px] leading-relaxed text-body">
          UX audit and problem diagnosis · research planning and scenario evaluation · comparative usability study
          design and facilitation · conversation architecture · interaction and UI design · error, feedback and
          escalation flows · prototyping · stakeholder walkthroughs · design principles for agentic features.
        </p>
      </section>
    </>
  );
}

export default function ChatbotCaseStudy({ onBack, onOpenResume }) {
  const [view, setView] = useState("skim");
  const active = useScrollSpy(
    NAV_SECTIONS.map((s) => s.id),
    view === "full"
  );

  return (
    <CaseStudyPageShell onBack={onBack} onOpenResume={onOpenResume}>
      {view === "skim" ? (
        <div className="w-full md:w-[62%]">
          <ViewToggle view={view} setView={setView} />
          <SkimView />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-10 md:gap-16 items-start">
          <CaseStudyNav sections={NAV_SECTIONS} active={active} />

          <div className="w-full md:w-[80%]">
            <ViewToggle view={view} setView={setView} />
            <SkimView />
            <div className="mt-14 pt-14 border-t border-band/30">
              <FullView />
            </div>
          </div>
        </div>
      )}
    </CaseStudyPageShell>
  );
}
