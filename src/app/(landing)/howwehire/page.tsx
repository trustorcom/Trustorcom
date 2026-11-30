"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

type Step = {
  number: string;
  label: string;
  questions: {
    title: string;
    content: React.ReactNode;
  }[];
};

const hiringSteps: Step[] = [
  {
    number: "1",
    label: "Apply",
    questions: [
      {
        title: "Find your match & Focus on your resume",
        content: (
          <>
            <p>This is the first piece of information we'll see about you, so highlight your achievements. Here's how to frame them:</p>
            <ul>
              <li>Keep your resume to one page and should be grammar error free: Your goal is to write clear, well-structured sentences that explain the depth of your experience.</li>
              <li>Writing a Summary Section With Purpose</li>
              <li>Clearly list relevant technology skills</li>
              <li>Keep your experience Results-oriented, Relevant, Cohesive. State not only what you did, but what you achieved by what you did, framing it in terms of numbers</li>
              <li>Add Projects section to your resume if you have major achievements that are related to the job.</li>
              <li>If you've had a leadership role, tell us about it. How big was the team? What was the scope of your work?</li>
            </ul>
          </>
        ),
      },
      {
        title: "How we review applications (and what happens next)",
        content: (
          <>
            <p>Our recruiters will screen your resume and find the match with the job you applied. If your profile is qualified, they'll schedule a call to learn more about your skills and experience. Bring your questions—this is your opportunity to learn more about the role and our chance to hear more about you.</p>
            <p>If there's no current match available, they'll make a note to follow up with you about future opportunities.</p>
            <p>Now you seem to be a potential candidate, let's move to your next step: Qualification Test!</p>
          </>
        ),
      },
    ],
  },
  {
    number: "2",
    label: "Qualification Test",
    questions: [
      {
        title: "How it works",
        content: (
          <>
            <p>When applying for any role at Trustorcom, you'll be asked to complete a screening test. It is designed to measure your technical or theoretical expertise in a particular field and we believe our testing system is able to verify different levels of candidates.</p>
            <p>The length of the test depends on the role you applied for. It may last for about a couple of hours or a few days. We hope that you can spend time doing this test carefully as it is an open topic, helping you to show off your strengths and professional skills. In addition, the Test is not only your travel ticket to the Interview round but also an important part in your level assessment and offer.</p>
            <p>After you submit your answer, our examiners will assess whether you'd be selected to advance in the process and our recruiters will inform you the result within a few days.</p>
          </>
        ),
      },
      {
        title: "Tips for you",
        content: (
          <ul>
            <li><strong>Make better assumption:</strong> You should optimize for time, complexity and your strength. You may not complete the task if you're overthinking. Make it work first, do better and then perfect it.</li>
            <li><strong>Follow professional standards:</strong> Be sure to demonstrate your understanding of handling edge-cases/corner cases. Don't just get the task done, but get it done right!</li>
            <li><strong>Write Document:</strong> Tell us how you will approach your problems, how you will measure your success and explain your choice of technology, ... Remember, keep it short and clear!</li>
          </ul>
        ),
      },
    ],
  },
  {
    number: "3",
    label: "Interview",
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
            <p>Throughout the interview process, don't hesitate to ask your interviewers for clarification to make sure you fully understand their questions. Feel free to interview us, too. Ask questions—about the work, about the team, about the culture—that will help you decide whether the job is right for you.</p>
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
            <p>We strive to keep you updated, but don't hesitate to reach out to your recruiter if you have questions. We appreciate your engagement in our process and are very glad to have you on our team!</p>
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

  const arrowPositions = ["8.5%", "32.5%", "57.5%", "82%"];

  return (
    <main className="min-h-screen pt-20 text-[#78899b]">
      <section className="px-5 pb-20 pt-16 sm:px-8 sm:pt-20 lg:px-12">
        <div className="mx-auto flex max-w-[1140px] flex-col items-center">
          <header className="text-center">
            <h1 className="text-[3.25rem] font-bold leading-tight tracking-[-0.03em] text-[#3b5980] sm:text-[4.25rem] lg:text-[5.25rem]">
              How we hire
            </h1>
            <h2 className="mt-2 text-base leading-6 text-[#78899b] sm:text-xl">
              Becoming a Trustorcomer in four steps
            </h2>
          </header>

          <div aria-hidden="true" className="mt-12 mb-14 flex h-4 w-32 items-end">
            <span className="mx-auto h-[5px] w-24 rounded-full bg-[#329bff]" />
          </div>

          <nav aria-label="Hiring process" className="flex w-full justify-center overflow-x-auto pb-2">
            <ul className="flex min-w-max items-center">
              {hiringSteps.map((step, index) => {
                const active = step.number === activeStep.number;
                return (
                  <li key={step.number} className="flex items-center">
                    {index > 0 && <span aria-hidden="true" className="mx-2 h-px w-5 bg-[#e0e0e0] sm:mx-4 sm:w-12 md:mx-6 md:w-20" />}
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setActiveStep(step);
                        setOpenProcess(0);
                      }}
                      className="flex items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[#329bff] focus-visible:ring-offset-4"
                    >
                      <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium sm:h-12 sm:w-12 sm:text-lg ${active ? "bg-[#329bff] text-white" : "bg-[#78899b] text-white"}`}>
                        {step.number}
                      </span>
                      <span className={`ml-3 hidden text-lg font-semibold sm:block md:text-2xl ${active ? "text-[#329bff]" : "text-[#78899b]"}`}>
                        {step.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="relative mt-6 w-full bg-[#f9fbfc] px-4 py-8 sm:px-12 sm:py-12">
            <span
              aria-hidden="true"
              className="absolute -top-[15px] border-b-[15px] border-l-[15px] border-r-[15px] border-b-[#f9fbfc] border-l-transparent border-r-transparent transition-[left] duration-300"
              style={{ left: arrowPositions[Number(activeStep.number) - 1] }}
            />
            <div>
              {activeStep.questions.map((question, index) => {
                const open = openProcess === index;
                return (
                  <div key={question.title} className="mb-10 last:mb-0">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenProcess(open ? -1 : index)}
                      className="mx-auto flex w-full items-center justify-between gap-5 border-0 bg-transparent py-2 text-left outline-none sm:w-[550px]"
                    >
                      <span className="text-base font-bold leading-6 text-[#3b5980] sm:text-lg">{question.title}</span>
                      {open ? <ChevronUp className="h-5 w-5 shrink-0 text-[#78899b]" /> : <ChevronDown className="h-5 w-5 shrink-0 text-[#78899b]" />}
                    </button>
                    <div className={`mx-auto overflow-hidden transition-[max-height] duration-500 sm:w-[550px] ${open ? "max-h-[2000px]" : "max-h-0"}`}>
                      <div className="process-content pt-3 text-base leading-7 text-[#78899b] sm:text-lg">
                        {question.content}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1140px]">
          <header className="flex flex-col items-center text-center">
            <h2 className="text-[3.25rem] font-bold leading-tight tracking-[-0.03em] text-[#3b5980] sm:text-[4.25rem] lg:text-[5.25rem]">
              FAQs
            </h2>
            <div aria-hidden="true" className="mt-12 mb-14 flex h-4 w-32 items-end">
              <span className="mx-auto h-[5px] w-24 rounded-full bg-[#329bff]" />
            </div>
          </header>

          <div className="mb-20 overflow-hidden rounded-lg border border-[#e0e0e0]">
            {faqs.map((faq, index) => {
              const open = openFaq === index;
              return (
                <div key={faq.title}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : index)}
                    className="flex w-full items-center justify-between gap-5 border-b border-[#e0e0e0] bg-transparent px-4 py-5 text-left outline-none last:border-b-0 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#329bff] sm:px-8 sm:py-8"
                  >
                    <span className="text-base font-medium text-[#3b5980] sm:text-lg">{faq.title}</span>
                    {open ? <ChevronUp className="h-5 w-5 shrink-0 text-[#78899b]" /> : <ChevronDown className="h-5 w-5 shrink-0 text-[#78899b]" />}
                  </button>
                  <div className={`overflow-hidden bg-[#f9fbfc] transition-[max-height] duration-500 ${open ? "max-h-[720px]" : "max-h-0"}`}>
                    <p className="px-4 py-4 text-base leading-7 text-[#78899b] sm:px-8 sm:text-lg">{faq.content}</p>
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
