/* Ordering, matching and case study questions, laid out like the ones in the official AWS Exam Demo.
   Original questions written for this site from its lessons; not real exam content.
   order(): steps are listed in the right order, extras are options that don't belong.
   match(): each row is [prompt, right option, why].
   Options are listed alphabetically on screen, as in the AWS demo. Slot answers are letters, one per box, in box order. */
const QUESTIONS_TYPES = (() => {
  const letters = texts => Object.fromEntries([...new Set(texts)].sort((a, b) => a.localeCompare(b)).map((t, i) => [String.fromCharCode(65 + i), t]));
  const find = (opts, t) => Object.keys(opts).find(L => opts[L] === t);
  const stem = s => s.map(p => ({ p }));
  const extrasOf = (options, extras) => Object.fromEntries(Object.entries(extras).map(([t, why]) => [find(options, t), why]));
  const order = ({ steps, extras = {}, ends, text, ...q }) => {
    const options = letters([...steps.map(s => s[0]), ...Object.keys(extras)]);
    return { ...q, type: "order", pick: steps.length, stem: stem(text), options, prompts: steps.map((_, i) => ends ? (i ? i === steps.length - 1 ? ends[1] : "" : ends[0]) : `Step ${i + 1}:`), after: !!ends, answer: steps.map(s => find(options, s[0])), slotWhy: steps.map(s => s[1]), whyNot: extrasOf(options, extras) };
  };
  const match = ({ rows, extras = {}, text, ...q }) => {
    const options = letters([...rows.map(r => r[1]), ...Object.keys(extras)]);
    return { ...q, type: "match", pick: rows.length, stem: stem(text), options, prompts: rows.map(r => r[0]), answer: rows.map(r => find(options, r[1])), slotWhy: rows.map(r => r[2]), whyNot: extrasOf(options, extras) };
  };
  const study = (id, domain, text, qs) => qs.map((q, i) => ({ ...q, id: `${id}-${i + 1}`, domain, stem: stem(q.text), pick: q.answer.length, type: q.answer.length > 1 ? "multi" : "single", caseOf: { id, n: i + 1, of: qs.length, text } }));

  return [
  // ---------- domain 1 ----------
  order({
    id: "ty-d1-order1", domain: 1, task: "1.3",
    text: ["A company wants its AI assistant to give better answers. The team will try the cheapest approach first and move up only when results fall short.", "Select and order the approaches from LEAST to MOST cost and effort. Each approach should be selected one time. (Select and order FOUR.)"],
    ends: ["Least cost and effort", "Most cost and effort"],
    steps: [
      ["Improve the prompts", "Only the instructions change, so it takes hours and costs almost nothing."],
      ["Add retrieval from company documents (RAG)", "Needs a document library and search, but the model itself stays the same."],
      ["Fine-tune an existing model", "Needs prepared examples and a training run, repeated when needs change."],
      ["Train a new model from scratch", "Needs huge data, budget and expert staff. Very few companies should do it."]
    ],
    why: "Work up the ladder: prompts, then RAG, then fine-tuning, then a new model. Each step costs more, so take it only when the step below isn't enough."
  }),
  order({
    id: "ty-d1-order2", domain: 1, task: "1.1",
    text: ["A subscription company has defined its business problem: predict which customers will cancel. It now plans to build a machine learning model.", "Select and order the correct steps from the following list. Each step should be selected one time or not at all. (Select and order FOUR.)"],
    steps: [
      ["Collect and clean past customer records", "The algorithm needs reliable history to learn from."],
      ["Train the model on part of the records", "Holding some records back makes a fair test possible."],
      ["Test the model on records it has not seen", "Shows how it will do with new customers."],
      ["Release the model and monitor its results", "Performance can slip as customers change."]
    ],
    extras: { "Test the model on the records used for training": "The model has already seen those answers, so the score would look better than it is." },
    why: "Prepare the data, train, test on unseen data, then release and monitor. A test only means something when the model hasn't seen the records before."
  }),
  match({
    id: "ty-d1-match1", domain: 1, task: "1.2",
    text: ["A travel company is reviewing four ideas.", "Select the BEST approach from the following list for each idea. Each approach should be selected one time. (Select FOUR.)"],
    rows: [
      ["Apply a fixed $30 fee to every changed booking", "Rules-based automation", "The same input always gives the same answer, so AI adds nothing."],
      ["Estimate the chance that a booking will be canceled", "Classical machine learning", "It predicts an outcome from patterns in past bookings."],
      ["Draft a unique description for each hotel", "Generative AI", "It creates new content."],
      ["Rebook a stranded traveler by checking flights, holding a seat and updating the booking", "AI agent", "It plans several steps and acts in other systems."]
    ],
    why: "Fixed rules call for automation. Predicting calls for classical ML. Creating content calls for generative AI. Taking several actions across systems calls for an agent."
  }),
  match({
    id: "ty-d1-match2", domain: 1, task: "1.2",
    text: ["Several models have become less accurate, although nobody changed them.", "Select the type of drift from the following list for each situation. Each type should be selected one or more times. (Select FOUR.)"],
    rows: [
      ["A retailer opens in a new country, and its shoppers are unlike those in the training data", "Data drift", "The inputs changed: the model now sees new kinds of customers."],
      ["Criminals change tactics, so payments that used to be safe are now often fraud", "Concept drift", "The inputs look familiar, but the right answer has changed."],
      ["A factory replaces its sensors, and the new ones report higher readings", "Data drift", "The input values moved. What counts as a fault did not."],
      ["In a downturn, borrowers with the same income and history default more often", "Concept drift", "The same input now leads to a different outcome."]
    ],
    why: "Ask what moved. If the inputs changed, it's data drift. If the same input now has a different right answer, it's concept drift."
  }),
  ...study("ty-d1-case", 1, ["An insurance company is building an assistant that helps claims staff answer customer questions. It uses a general foundation model. In testing, the assistant sometimes quotes old policy terms, and it sometimes invents terms that never existed. Policy documents change every month. Staff handle claims worth up to $250,000."], [
    {
      task: "1.3", text: ["Which approach will MOST cost-effectively keep the answers in line with current policy documents?"],
      options: { A: "Fine-tune the model again each month on the new policy documents", B: "Retrieve the relevant policy text at question time and give it to the model", C: "Move to a larger foundation model with more general knowledge", D: "Train a new model from scratch using only the company’s policies" },
      answer: ["B"], why: "Facts that change often belong in a library the model searches at question time (RAG). When a policy changes, the company updates the library and doesn't retrain anything.",
      whyNot: { A: "Paying to retrain every month is slow and costly, and fine-tuning suits style better than changing facts.", C: "A larger general model still hasn't seen this company's current policies.", D: "This is the most expensive route, and the model would be out of date a month later." }
    },
    {
      task: "1.2", text: ["Which TWO actions will MOST reduce the harm from invented policy terms? (Select TWO.)"],
      options: { A: "Show a link to the source policy text beside every answer", B: "Tell staff that the assistant has passed its tests", C: "Raise the setting that makes answers more varied", D: "Require staff to confirm the terms before they decide a claim", E: "Remove the dates from policy documents to simplify them" },
      answer: ["A", "D"], why: "Sources let staff check an answer in seconds, and human confirmation stops a wrong one from reaching a costly decision. Together they limit both the chance and the effect of an invented term.",
      whyNot: { B: "This encourages staff to trust answers that can still be wrong.", C: "More varied output makes invented details more likely.", E: "Without dates, it's harder to tell old terms from current ones." }
    }
  ]),

  // ---------- domain 2 ----------
  order({
    id: "ty-d2-order1", domain: 2, task: "2.2",
    text: ["A bank wants to prove whether an AI tool shortens loan processing.", "Select and order the correct steps from the following list. Each step should be selected one time or not at all. (Select and order FOUR.)"],
    steps: [
      ["Agree on the outcome and the metric that shows it", "You need to know what success means first."],
      ["Record the current value of the metric", "Without a baseline there is nothing to compare against."],
      ["Run the pilot with a group of loan officers", "Start only once today's number is on file."],
      ["Compare the results with the baseline", "The change from the baseline is the evidence."]
    ],
    extras: { "Choose the metric that improved the most": "Picking the metric after seeing the results only proves that you can find a good number." },
    why: "Metric, baseline, pilot, comparison. A KPI without a baseline is an opinion, and a metric picked afterwards isn't proof."
  }),
  order({
    id: "ty-d2-order2", domain: 2, task: "2.3",
    text: ["A competitor claims to have an advanced AI platform. A strategist is judging the evidence.", "Select and order the evidence from WEAKEST to STRONGEST proof that the capability is real. Each item should be selected one time. (Select and order THREE.)"],
    ends: ["Weakest proof", "Strongest proof"],
    steps: [
      ["A press release that announces the platform", "It only proves intent."],
      ["A named customer who says it uses the platform", "It proves adoption, but not how well the platform works."],
      ["Measured results from customers in live use", "It proves capability."]
    ],
    why: "A press release shows intent, a customer reference shows adoption, and measured production results show capability. Judge a rival by the highest step it has reached."
  }),
  match({
    id: "ty-d2-match1", domain: 2, task: "2.1",
    text: ["A company is reviewing four AI projects.", "Select the correct decision from the following list for each project. Each decision should be selected one or more times. (Select FOUR.)"],
    rows: [
      ["Targets are met, 72% of staff use it, and the sponsor is active", "Scale", "Proof, adoption and sponsorship are all in place."],
      ["Results are strong, but a required legal review ends on March 31", "Pause", "There is one named condition with a date."],
      ["The product line that the model supports has been discontinued", "Stop", "The reason for the project is gone, however good the model is."],
      ["The data feed is broken, and its repair is scheduled for next month", "Pause", "The case still holds, and the fix has a date."]
    ],
    why: "Scale on proof, pause with a named condition and a date, and stop when the business case is gone. The effort already spent doesn't count."
  }),
  match({
    id: "ty-d2-match2", domain: 2, task: "2.2",
    text: ["A manufacturer is building an ROI case for AI quality inspection.", "Select the correct category from the following list for each item. Each category should be selected one or more times. (Select FIVE.)"],
    rows: [
      ["Less material is scrapped", "Direct benefit", "The saving shows up straight in material costs."],
      ["Customers complain less often", "Indirect benefit", "It's real value, but it follows from the better quality."],
      ["The partner charges a setup fee", "One-time cost", "It's paid once, at the start."],
      ["Cloud computing is billed every month", "Ongoing cost", "It continues for as long as the system runs."],
      ["The model is retrained every quarter", "Ongoing cost", "Upkeep is easy to forget and repeats every year."]
    ],
    why: "Count all the benefits against all the costs. Weak cases usually leave out the indirect benefits and the ongoing costs."
  }),
  ...study("ty-d2-case", 2, ["A packaging manufacturer wants AI to find defects on its production line. A large customer requires the system to be live within 9 months. The manufacturer has three options:", "Build in-house: ready in 16 months, $1,000,000 over three years.", "Buy a product: ready in 2 months, $900,000 over three years, plus $150,000 a year in good products wrongly rejected.", "Work with a partner: ready in 5 months, $1,100,000 over three years, plus $20,000 a year in good products wrongly rejected."], [
    {
      task: "2.1", text: ["Which option meets the deadline at the LOWEST three-year cost?"],
      options: { A: "Build in-house, at $1,000,000", B: "Buy a product, at $900,000", C: "Buy a product, at $1,050,000", D: "Work with a partner, at $1,160,000" },
      answer: ["D"], why: "Add three years of errors to each price. Buying costs $900,000 + (3 × $150,000) = $1,350,000. The partner costs $1,100,000 + (3 × $20,000) = $1,160,000. Building misses the deadline.",
      whyNot: { A: "Sixteen months misses the 9-month deadline, whatever the price.", B: "This is the sticker price. It leaves out the cost of wrongly rejected products.", C: "This counts one year of errors. The comparison covers three years, which makes it $1,350,000." }
    },
    {
      task: "2.3", text: ["During the project, a rival issues a press release about its own AI inspection platform. No customer is named, and none of the manufacturer’s accounts have asked about it.", "What should the manufacturer do?"],
      options: { A: "Double the budget to launch before the rival does", B: "Keep the plan, and agree on signs that would trigger a response", C: "Stop the project and buy the rival’s platform instead", D: "Ignore the rival, because press releases carry no information" },
      answer: ["B"], why: "A press release proves intent, not capability, and customers aren't asking. Hold the course, but name the signals that would change the decision, such as a named customer or measured results.",
      whyNot: { A: "This spends heavily on a claim that nobody has verified.", C: "It abandons a sound plan for a platform with no proven users.", D: "Holding isn't the same as ignoring. The release shows intent, so it's worth watching." }
    }
  ]),

  // ---------- domain 3 ----------
  order({
    id: "ty-d3-order1", domain: 3, task: "3.2",
    text: ["A company operates in the EU and is reviewing four AI uses under the EU AI Act.", "Select and order the uses from the STRICTEST to the LIGHTEST treatment. Each use should be selected one time. (Select and order FOUR.)"],
    ends: ["Strictest", "Lightest"],
    steps: [
      ["Scoring citizens on their social behavior", "Unacceptable risk: it's banned."],
      ["Ranking applicants for a job", "High risk: strict duties, including human oversight and documentation."],
      ["Answering shoppers through a chatbot", "Limited risk: people must be told that it's AI."],
      ["Filtering spam from an inbox", "Minimal risk: no extra duties."]
    ],
    why: "The four tiers are unacceptable (banned), high (heavily controlled), limited (disclosed) and minimal (free to use). The tier follows the use, not the technology."
  }),
  order({
    id: "ty-d3-order2", domain: 3, task: "3.3",
    text: ["A live AI assistant has started giving customers harmful financial advice.", "Select and order the correct steps from the following list. Each step should be selected one time or not at all. (Select and order FOUR.)"],
    steps: [
      ["Switch the assistant off and send customers to staff", "Stop the harm before anything else."],
      ["Find the cause and the customers affected", "The logs show what happened and who needs help."],
      ["Fix the cause and test the assistant again", "A fix isn't done until it has been tested."],
      ["Return the assistant to service with closer monitoring", "Watch for the problem coming back."]
    ],
    extras: { "Delete the logs of the harmful conversations": "The logs are the evidence you need to find the cause and answer regulators." },
    why: "Contain, investigate, fix and test, then restore with monitoring. Stopping the harm comes before explaining it."
  }),
  match({
    id: "ty-d3-match1", domain: 3, task: "3.1",
    text: ["A review of a bank’s AI systems found four problems.", "Select the responsible AI dimension from the following list that each problem breaks MOST directly. Each dimension should be selected one time or not at all. (Select FOUR.)"],
    rows: [
      ["Equally qualified applicants from two groups get different approval rates", "Fairness", "Similar people are treated differently."],
      ["Customers are not told that they are chatting with AI", "Transparency", "People should know when they're dealing with AI."],
      ["Staff cannot say why the system declined an applicant", "Explainability", "Nobody can give the reason for an individual result."],
      ["Nobody can pause an agent while it is moving money", "Controllability", "People must be able to step in and stop the system."]
    ],
    extras: { "Privacy and security": "None of the problems involves exposed or excessive data." },
    why: "Transparency says that it's AI, and explainability says why it gave this answer. Controllability means that people can step in, and fairness means that similar people are treated alike."
  }),
  match({
    id: "ty-d3-match2", domain: 3, task: "3.2",
    text: ["A company scores AI risks by multiplying likelihood (1 to 5) by severity (1 to 5). Scores of 1 to 4 are low, 5 to 9 are medium, 10 to 15 are high, and 16 to 25 are critical.", "Select the correct response from the following list for each risk. Each response should be selected one time. (Select FOUR.)"],
    rows: [
      ["Likelihood 4, severity 5", "Escalate to leadership and hold the launch", "4 × 5 = 20, critical."],
      ["Likelihood 3, severity 5", "Name an owner and start a repair plan", "3 × 5 = 15, high."],
      ["Likelihood 2, severity 4", "Track in the risk register and review monthly or quarterly", "2 × 4 = 8, medium."],
      ["Likelihood 2, severity 2", "Accept and fix in the normal work cycle", "2 × 2 = 4, low."]
    ],
    why: "The score sets the urgency: accept low risks, track medium ones, assign high ones, and escalate critical ones before launch."
  }),
  ...study("ty-d3-case", 3, ["A lender is preparing an AI model that recommends whether to approve personal loans. The model learned from ten years of the lender’s own decisions. Regulators expect the lender to show that its decisions are fair and that customers can get a reason for a refusal."], [
    {
      task: "3.1", text: ["Which TWO actions should the lender take before launch? (Select TWO.)"],
      options: { A: "Remove gender and age from the data and treat the model as fair", B: "Compare approval and error rates across customer groups", C: "Let the model decide alone so that staff bias has no effect", D: "Rely on overall accuracy as the proof of fairness", E: "Have trained staff review refusals and record the reasons" },
      answer: ["B", "E"], why: "Ten years of past decisions can carry old bias, so the lender has to measure results by group. Human review of refusals adds oversight and gives customers a reason.",
      whyNot: { A: "Other fields, such as postal code, can stand in for the removed ones.", C: "The model learned from the same staff decisions, so this repeats any bias without a check.", D: "A model can be accurate overall and still treat one group badly." }
    },
    {
      task: "3.3", text: ["The model passed its fairness checks at launch. Six months later, approvals for one customer group have dropped sharply. Nobody has changed the model.", "What should the lender do FIRST?"],
      options: { A: "Wait for the yearly audit, because the model passed at launch", B: "Raise that group’s approval rate by hand to match the others", C: "Check whether the incoming data or outcomes for that group have shifted", D: "Replace the model with one from a different vendor" },
      answer: ["C"], why: "Fairness can fade without any code change, because customers, data sources or conditions shift. Find what moved, then choose the fix.",
      whyNot: { A: "Customers could be harmed for months. A launch result doesn't prove today's fairness.", B: "This hides the symptom and may approve loans that people can't repay.", D: "A new model could fail the same way if the cause is in the data." }
    }
  ]),

  // ---------- domain 4 ----------
  order({
    id: "ty-d4-order1", domain: 4, task: "4.1",
    text: ["Four companies describe where they are with generative AI.", "Select and order the descriptions from LEAST to MOST mature. Each description should be selected one time. (Select and order FOUR.)"],
    ends: ["Least mature", "Most mature"],
    steps: [
      ["A sponsor has approved a list of use cases", "Envision: there's a plan, but nothing has been tried."],
      ["Three pilots are running with test users", "Experiment: ideas are being tested."],
      ["The first AI system is live with customers", "Launch: one system is in real production."],
      ["Most business units use AI on a shared platform", "Scale: AI is part of how the company works."]
    ],
    why: "The AWS stages are envision, experiment, launch and scale. Judge by what's running, not by what has been announced."
  }),
  order({
    id: "ty-d4-order2", domain: 4, task: "4.2",
    text: ["Sales and service both claim the customer data, and neither will release it for an AI project.", "Select and order the correct steps from the following list. Each step should be selected one time or not at all. (Select and order THREE.)"],
    steps: [
      ["Name one accountable owner for the data", "Until someone owns it, nobody can approve anything."],
      ["Set the rules for who can use it and how", "The owner now has the authority to set them."],
      ["Open shared access under those rules", "Requests stop being one-off negotiations."]
    ],
    extras: {
      "Give each team its own full copy": "Copies drift apart, and the ownership question is still open.",
      "Buy a new data platform": "A new platform doesn't settle who owns the data."
    },
    why: "Owner first, then rules, then sharing. A sharing policy with no owner has nobody to enforce it."
  }),
  match({
    id: "ty-d4-match1", domain: 4, task: "4.3",
    text: ["AI adoption has stalled in four teams, each for a different reason.", "Select the BEST response from the following list for each team. Each response should be selected one time or not at all. (Select FOUR.)"],
    rows: [
      ["Using the tool slows people down at first, and they miss their bonus targets", "Change the targets and add a grace period", "They are being paid to avoid the tool."],
      ["An earlier AI project failed publicly, and people were blamed", "Reward learning and share what went wrong", "People remember the blame, so change what failure means."],
      ["The tool was designed without asking the people who do the work", "Bring the team into the redesign", "People support what they helped to create."],
      ["Managers like the idea but are nervous about any change to a live process", "Run a small trial with clear limits", "A bounded trial makes the risk feel manageable."]
    ],
    extras: { "Schedule more technical training": "None of the teams is short of skills, so training wouldn't fix the cause." },
    why: "Diagnose before you act. The barrier can be incentives, fear from a past failure, exclusion or risk aversion, and each needs its own fix."
  }),
  match({
    id: "ty-d4-match2", domain: 4, task: "4.3",
    text: ["A logistics company is planning AI training for four groups.", "Select the level of AI literacy from the following list that each group needs. Each level should be selected one time. (Select FOUR.)"],
    rows: [
      ["Warehouse staff whose shifts are planned by AI", "Aware: know what AI is and how it affects the role", "They need to understand it, not run it."],
      ["Supervisors who act on the AI’s daily forecasts", "Working: read outputs, spot problems and explain them", "They use the output, so they must be able to question it."],
      ["Engineers who connect the AI to other systems", "Building: create, configure and maintain", "They change and maintain the system."],
      ["Executives who approve AI budgets and policy", "Strategic: decide on investment and governance", "They steer the direction and the limits."]
    ],
    why: "Match the training to the role. Everyone needs some AI literacy, but not everyone needs to be a data scientist."
  }),
  ...study("ty-d4-case", 4, ["A retailer’s AI product recommendations raised sales by 6% in a pilot. The pilot covered 1,000 customers and used data that analysts cleaned by hand. The CEO wants it live for all 500,000 customers. Meanwhile, five business units have each started building similar tools with their own rules and vendors."], [
    {
      task: "4.4", text: ["Which TWO actions should the retailer complete before it moves to all customers? (Select TWO.)"],
      options: { A: "Load test the data pipeline with live, uncleaned data at full volume", B: "Ask the analysts to clean the data by hand for all customers", C: "Announce the launch date so that teams feel the urgency", D: "Agree who monitors the system and who can pause or roll it back", E: "Repeat the same pilot with the same customers to confirm the result" },
      answer: ["A", "D"], why: "The pilot proved the idea with clean data and few customers. Production needs a pipeline that copes with live data, and people who own the monitoring and the decision to roll back.",
      whyNot: { B: "Hand cleaning worked for 1,000 customers. It can't keep up with 500,000.", C: "A date adds pressure without closing any gap.", E: "The same small, clean test says nothing new about running at scale." }
    },
    {
      task: "4.4", text: ["Which structure will BEST stop the duplicated work and still let each business unit deliver its own solutions?"],
      options: { A: "A central team that approves and builds every AI project", B: "Independent AI teams in each unit that share tips monthly", C: "A central team for standards and platform, with leads in each unit", D: "An outside agency that takes over all five projects" },
      answer: ["C"], why: "A hybrid, or hub and spoke, keeps standards and the platform in one place while unit leads deliver. It suits a large company with several units.",
      whyNot: { A: "It ends the duplication, but the units would wait in line for one team.", B: "This is close to today's situation, so the duplication continues.", D: "It moves the work outside without setting shared standards or building skills." }
    }
  ])
  ];
})();
