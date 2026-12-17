"use client";

import { useState } from "react";
import {
  BadgeCheck,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  FileText,
  MessagesSquare,
} from "lucide-react";

type Step = {
  number: string;
  label: string;
  summary: string;
  icon: typeof FileText;
  questions: {
    title: string;
    content: React.ReactNode;
  }[];
};

const hiringSteps: Step[] = [
  {
    number: "1",
    label: "Apply",
    summary: "Share the work and experience that make you a strong match.",
    icon: FileText,
    questions: [
      {
        title: "Find your match & Focus on your resume",
        content: (
          <>
            <p>This is the first piece of information we&apos;ll see about you, so highlight your achievements. Here&apos;s how to frame them:</p>
            <ul>
              <li>Keep your resume to one page and should be grammar error free: Your goal is to write clear, well-structured sentences that explain the depth of your experience.</li>
              <li>Writing a Summary Section With Purpose</li>
              <li>Clearly list relevant technology skills</li>
              <li>Keep your experience Results-oriented, Relevant, Cohesive. State not only what you did, but what you achieved by what you did, framing it in terms of numbers</li>
              <li>Add Projects section to your resume if you have major achievements that are related to the job.</li>
              <li>If you&apos;ve had a leadership role, tell us about it. How big was the team? What was the scope of your work?</li>
            </ul>
          </>
        ),
      },
      {
        title: "How we review applications (and what happens next)",
        content: (
          <>
            <p>Our recruiters will screen your resume and find the match with the job you applied. If your profile is qualified, they&apos;ll schedule a call to learn more about your skills and experience. Bring your questions—this is your opportunity to learn more about the role and our chance to hear more about you.</p>
            <p>If there&apos;s no current match available, they&apos;ll make a note to follow up with you about future opportunities.</p>
            <p>Now you seem to be a potential candidate, let&apos;s move to your next step: Qualification Test!</p>
          </>
        ),
      },
    ],
  },
  {
    number: "2",
    label: "Qualification Test",
    summary: "Show how you think, build, and solve real problems.",
    icon: ClipboardCheck,
    questions: [
      {
        title: "How it works",
        content: (
          <>
            <p>When applying for any role at Trustorcom, you&apos;ll be asked to complete a screening test. It is designed to measure your technical or theoretical expertise in a particular field and we believe our testing system is able to verify different levels of candidates.</p>
            <p>The length of the test depends on the role you applied for. It may last for about a couple of hours or a few days. We hope that you can spend time doing this test carefully as it is an open topic, helping you to show off your strengths and professional skills. In addition, the Test is not only your travel ticket to the Interview round but also an important part in your level assessment and offer.</p>
            <p>After you submit your answer, our examiners will assess whether you&apos;d be selected to advance in the process and our recruiters will inform you the result within a few days.</p>
          </>
        ),
      },
      {
        title: "Tips for you",
        content: (
          <ul>
            <li><strong>Make better assumption:</strong> You should optimize for time, complexity and your strength. You may not complete the task if you&apos;re overthinking. Make it work first, do better and then perfect it.</li>
            <li><strong>Follow professional standards:</strong> Be sure to demonstrate your understanding of handling edge-cases/corner cases. Don&apos;t just get the task done, but get it done right!</li>
            <li><strong>Write Document:</strong> Tell us how you will approach your problems, how you will measure your success and explain your choice of technology, ... Remember, keep it short and clear!</li>
          </ul>
        ),
      },
    ],
  },
  {
    number: "3",
    label: "Interview",
    summary: "Meet the team and explore the role in both directions.",
    icon: MessagesSquare,
    questions: [
      {
        title: "How it works",
        content: (
          <>
            <p>All candidates will have the chance to highlight strengths in <strong>four different areas:</strong></p>
            <ul>
              <li><strong>Technical Expertise:</strong> We expect you have a strong role-related knowledge foundation, demonstrating a wide range of knowledge, skill sets and tool sets.</li>
              <li><strong>Problem Solving:</strong> We ask open-ended questions to learn how you approach problems and brainstorm ways to achieve the optimal solution.</li>
              <li><strong>Communication/Teamwork/Adaptability:</strong> Be prepared to explain your ideas clearly and adapt your communication style depending on the situation, while still expressing yourself professionally.</li>
              <li><strong>Culture fit:</strong> Share how you adapt to changing needs, how you face conflict and feedback, and how you can participate directly in the work of the team while keeping your curiosity in technology.</li>
            </ul>
            <p>Throughout the interview process, don&apos;t hesitate to ask your interviewers for clarification to make sure you fully understand their questions. Feel free to interview us, too. Ask questions—about the work, about the team, about the culture—that will help you decide whether the job is right for you.</p>
          </>
        ),
      },
      {
        title: "Tips for Technical Interview",
        content: (
          <>
            <ul>
              <li><strong>Coding:</strong> You should know at least one programming language really well. You will be expected to know APIs, Object Oriented Design and Programming, how to test your code, as well as come up with corner cases and edge cases for code. We focus on conceptual understanding rather than memorization.</li>
              <li><strong>Algorithms:</strong> Approach the problem from different directions. You will be expected to know the complexity of an algorithm and how you can improve or change it. Discuss or outline the algorithm you have in mind before writing code. Study the data structures that apply to the problem and be ready to explain a recursive solution if it is useful.</li>
            </ul>
            <p>Be sure to spend time practising to get the best practices of your familiar tech stacks!</p>
          </>
        ),
      },
    ],
  },
  {
    number: "4",
    label: "Decide",
    summary: "We review every perspective and prepare your next step.",
    icon: BadgeCheck,
    questions: [
      {
        title: "Committee and executive review",
        content: (
          <p>When it comes to making decisions, we consider many perspectives to see whether you are the most suitable person for the role. After your interviews are done, our hiring committee will collect and review all relevant documents, then send them to the Hiring Manager to decide whether to proceed.</p>
        ),
      },
      {
        title: "Your offer",
        content: (
          <>
            <p>After completing the entire hiring process at Trustorcom, you can expect our team to contact you about an offer within one week.</p>
            <p>We strive to keep you updated, but don&apos;t hesitate to reach out to your recruiter if you have questions. We appreciate your engagement in our process and are very glad to have you on our team!</p>
          </>
        ),
      },
    ],
  },
];

const faqs = [
  {
    title: "Can I apply for more than one job at the same time?",
    content: "Yes, you can apply for multiple openings that strongly match your specific skills and work experience. You will be evaluated against the requirements for each role and may interview for different roles at the same time.",
  },
  {
    title: "What if I need to relocate?",
    content: "We will assist you in finding the most suitable position in one of our offices.",
  },
  {
    title: "Do you have an employee referral program?",
    content: "We do have an employee referral program and encourage you to reach out to any friends who work at Trustorcom so that they can submit your information.",
  },
  {
    title: "Where can I find more helpful interview tips?",
    content: "You can visit How we hire to learn more about the interview process with us.",
  },
];

export default function HowWeHirePage() {
  const [activeStep, setActiveStep] = useState(hiringSteps[0]);
  const [openProcess, setOpenProcess] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="min-h-screen overflow-hidden pt-20">
      <section className="relative isolate px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-16 lg:px-12 lg:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="studio-grid absolute inset-0 opacity-35" />
          <div className="absolute -right-32 top-[-8rem] h-[30rem] w-[30rem] rounded-full bg-violet-400/10 blur-[110px] dark:bg-violet-600/10" />
          <div className="absolute -bottom-32 -left-24 h-[26rem] w-[26rem] rounded-full bg-cyan-300/10 blur-[100px] dark:bg-cyan-500/[0.07]" />
        </div>

        <div className="mx-auto max-w-7xl">
          <header className="mx-auto max-w-4xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-violet-300/50 bg-white/70 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-violet-800 dark:border-violet-200/15 dark:bg-white/[0.04] dark:text-violet-200">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
              Join Trustorcom
            </p>
            <h1 className="mt-5 text-5xl font-semibold leading-[0.98] tracking-[-0.065em] text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
              How we
              <span className="studio-gradient-text block">hire.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
              A clear, thoughtful process designed to help us understand your craft—and help you understand us.
            </p>
          </header>

          <nav aria-label="Hiring process" className="mt-10 sm:mt-14">
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {hiringSteps.map((step) => {
                const active = step.number === activeStep.number;
                const Icon = step.icon;
                return (
                  <li key={step.number}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setActiveStep(step);
                        setOpenProcess(0);
                      }}
                      className={`group flex min-h-36 w-full flex-col items-start rounded-[1.5rem] border p-5 text-left outline-none transition duration-300 focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-slate-950 ${
                        active
                          ? "border-violet-400/70 bg-violet-50 shadow-[0_18px_50px_rgba(124,58,237,.12)] dark:border-violet-300/30 dark:bg-violet-400/[0.09]"
                          : "border-slate-200/80 bg-white/78 backdrop-blur-sm shadow-sm hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg dark:border-white/[0.09] dark:bg-slate-900/55 dark:hover:border-violet-300/30"
                      }`}
                    >
                      <span className="flex w-full items-center justify-between">
                        <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${active ? "bg-violet-600 text-white" : "border border-slate-200 bg-slate-50 text-violet-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-violet-200"}`}>
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs font-semibold tracking-[0.16em] text-slate-400 dark:text-slate-500">0{step.number}</span>
                      </span>
                      <span className={`mt-5 text-lg font-semibold ${active ? "text-violet-800 dark:text-violet-200" : "text-slate-950 dark:text-white"}`}>
                        {step.label}
                      </span>
                      <span className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{step.summary}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="mt-5 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white/85 shadow-[0_24px_70px_rgba(15,23,42,.08)] dark:border-white/[0.09] dark:bg-slate-900/70 sm:mt-6">
            <div className="border-b border-slate-200 px-5 py-5 dark:border-white/[0.08] sm:px-8 sm:py-6">
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-sm font-bold text-white dark:bg-white dark:text-slate-950">
                  {activeStep.number}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-200">Step {activeStep.number}</p>
                  <h2 className="mt-1 text-xl font-semibold text-slate-950 dark:text-white sm:text-2xl">{activeStep.label}</h2>
                </div>
              </div>
            </div>

            <div className="divide-y divide-slate-200 px-5 dark:divide-white/[0.08] sm:px-8">
              {activeStep.questions.map((question, index) => {
                const open = openProcess === index;
                return (
                  <div key={question.title}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenProcess(open ? -1 : index)}
                      className="flex w-full items-center justify-between gap-5 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-500 sm:py-7"
                    >
                      <span className="text-base font-semibold text-slate-950 dark:text-white sm:text-lg">{question.title}</span>
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${open ? "border-violet-300 bg-violet-50 text-violet-700 dark:border-violet-300/30 dark:bg-violet-400/[0.08] dark:text-violet-200" : "border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400"}`}>
                        {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </span>
                    </button>
                    <div className={`grid transition-[grid-template-rows] duration-500 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden">
                        <div className="process-content pb-7 pr-0 text-base leading-7 text-slate-600 dark:text-slate-300 sm:max-w-3xl sm:text-[1.05rem]">
                          {question.content}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 px-5 py-16 dark:border-white/[0.07] sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <header className="grid gap-5 md:grid-cols-[0.7fr_1.3fr] md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700 dark:text-violet-200">Common questions</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl">
                Before you apply
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300 md:justify-self-end">
              Everything you need to make your next move with confidence.
            </p>
          </header>

          <div className="mt-8 grid gap-3 lg:grid-cols-2">
            {faqs.map((faq, index) => {
              const open = openFaq === index;
              return (
                <div key={faq.title} className={`overflow-hidden rounded-[1.25rem] border transition ${open ? "border-violet-300 bg-violet-50/70 dark:border-violet-300/25 dark:bg-violet-400/[0.06]" : "border-slate-200 bg-white dark:border-white/[0.09] dark:bg-slate-900/55"}`}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : index)}
                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-500 sm:px-6 sm:py-6"
                  >
                    <span className="font-semibold text-slate-950 dark:text-white">{faq.title}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-white/[0.06] dark:text-slate-300">
                      {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </span>
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-500 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-base leading-7 text-slate-600 dark:text-slate-300 sm:px-6 sm:pb-6">{faq.content}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <style jsx>{`
        .process-content :global(p) {
          margin: 0 0 1rem;
        }
        .process-content :global(p:last-child) {
          margin-bottom: 0;
        }
        .process-content :global(ul) {
          margin: 0 0 1rem;
          padding-left: 2.5rem;
          list-style: disc;
        }
        .process-content :global(li) {
          margin-bottom: 0.25rem;
        }
      `}</style>
    </main>
  );
}
