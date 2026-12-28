/* Question sets for the practice exam page. Each set gets its own section on exam.html,
   with its own exam mode, study mode and results.
   To add a set: load its questions into an array (ids must not repeat across sets) and add an entry here. */
const SETS = typeof QUESTIONS === "undefined" ? [] : [
  {
    id: "purcell",
    icon: "target",
    tagline: "Long scenarios with close calls",
    name: "Matthew Purcell’s set",
    intro: "Long scenarios with several constraints, where more than one answer looks reasonable. Written by someone who says they passed the beta in its first week. His explanation comes first, then an extended one with a diagram and the Skill Builder course section behind it.",
    about: `<b>About this set.</b> <i>AWS Certified AI Business Strategist (AIB-C01) Unofficial Practice Exam Question Set</i>, version 2, by Matthew Purcell (<a href="https://www.linkedin.com/in/purcellmatthew" target="_blank" rel="noopener">linkedin.com/in/purcellmatthew</a>), licensed <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noopener">CC BY-NC 4.0</a>. These are original practice questions, not real exam content, and aren't endorsed by AWS. His wording is unchanged; only the layout differs. Claude added the extended explanations, diagrams and course references, checked against notes from the 13 Skill Builder courses. He didn’t write or review those additions, and they’re shared under the same license.`,
    questions: QUESTIONS,
  },
  {
    id: "zghanw",
    icon: "layers",
    tagline: "Short scenarios, enough for three full exams",
    name: "zghanw’s set",
    intro: "Shorter scenarios with one clear decision each, 85 per domain, and a reason for every option. That’s enough for three full exams without repeating a question.",
    about: `<b>About this set.</b> <a href="https://github.com/zghanw/aws-ai-business-strategist" target="_blank" rel="noopener">AIB-C01 Practice</a> by zghanw, copyright 2026, under the <a href="https://github.com/zghanw/aws-ai-business-strategist/blob/main/LICENSE" target="_blank" rel="noopener">MIT license</a>. The author says the questions were drafted with AI help, then checked against the exam guide and AWS documentation. They aren't real exam content and aren't endorsed by AWS. The wording is unchanged; the option order and the lesson links were added here.`,
    questions: QUESTIONS_ZGHANW,
  },
  {
    id: "summit",
    icon: "summit",
    tagline: "Every answer tied to a Skill Builder course",
    name: "Summit Test Bank",
    intro: "181 short scenarios across all 13 exam tasks. Each explanation covers every option, adds a diagram, and names the Skill Builder course section behind it.",
    about: `<b>About this set.</b> You supplied the questions, which came without answers. Claude wrote the answers, explanations and diagrams, and checked them against notes from the 13 courses in the <a href="https://skillbuilder.aws/learning-plan/TSP9R1XQ6P/aws-ai-business-strategist-learning-plan/BDE88AHVZN" target="_blank" rel="noopener">Skill Builder learning plan</a>, with AWS pages where a course doesn’t cover the topic. The course points are reworded. There is no official answer key, nobody else has reviewed the answers, and AWS doesn’t endorse this set.`,
    questions: QUESTIONS_SUMMIT,
  },
  {
    id: "types",
    icon: "puzzle",
    tagline: "Drop-downs and case studies, for extra practice",
    name: "Ordering, matching and case studies",
    mix: true,   // the other sets can borrow from this one
    intro: "Eight ordering, eight matching and four two-part case studies, laid out like the ones in the AWS Exam Demo. The AIB-C01 exam guide lists only multiple choice and multiple response, so treat these as extra practice.",
    about: `<b>About this set.</b> Written by Claude for this site, from the frameworks in the lessons. They aren’t real exam content and aren’t endorsed by AWS, and nobody else has reviewed them. Each question scores only when every box is right. The two questions in a case study are scored separately.`,
    questions: QUESTIONS_TYPES,
  },
];
