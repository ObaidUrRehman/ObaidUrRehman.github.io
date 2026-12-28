/* Extra explanations for Matthew Purcell's question set (questions.js), which stays unchanged.
   Written by Claude and checked against the Skill Builder courses. Matthew Purcell did not write or review them.
   plain = extended explanation, shown after his; says = what the course teaches, reworded; section = course section (src = course, if not the
   question's own task); docs = extra AWS pages. Adapted material, shared under CC BY-NC 4.0 like the original. */
const PURCELL_NOTES = {
 "1.1": {
  "plain": "Three clues point to one cause: short leases work, long ones lose their ending, and no errors appear. The model never saw the last pages. Splitting each lease into sections means every page gets read, at little extra cost.",
  "says": "The course describes this exact failure: contract clauses vanished from summaries because the text didn't fit, and the tool gave no warning. The fix was to split the contracts differently, not to buy a larger model.",
  "section": "Understanding what generative AI can and cannot hold",
  "takeaway": "Missing endings with no error means the text didn't fit.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node \"><b>180-page lease</b><span>too long for one prompt</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Split</b><span>into sections</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Summarize</b><span>each section</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Combine</b><span>every clause seen</span></div></div>",
  "docs": [
   [
    "How chunking works in Knowledge Bases",
    "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html"
   ]
  ]
 },
 "1.2": {
  "plain": "The assistant follows the rules in short sessions and forgets them in long ones. The rules were given first, so they're the first thing pushed out. Sending them again each turn keeps them in view. A bigger window only delays the problem, because sessions can run for hours.",
  "says": "The course compares the window to a room with a fixed number of chairs. As new people come in, the earliest ones leave, and nobody tells you. It recommends summarizing older context.",
  "section": "Understanding what generative AI can and cannot hold",
  "takeaway": "The first instructions are the first to fall out.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node \"><b>Rules given</b><span>at the start</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Long chat</b><span>40+ exchanges</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node warn\"><b>Rules pushed out</b><span>no warning</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Resend rules</b><span>summarize old chat</span></div></div>"
 },
 "1.3": {
  "plain": "12 million tokens won't fit in one prompt, and paying for even part of that 50,000 times a day would be costly and slow. RAG sends only the few passages each question needs. Updating a changed document meets the 24-hour limit.",
  "says": "RAG looks up the most relevant passages for each question. When information changes, you update the library, and the next question uses it. No retraining is needed.",
  "section": "Adapting the model when out of the box is not enough",
  "takeaway": "Send the page, not the library.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node \"><b>Question</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Search the index</b><span>4,000 documents</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>A few passages</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Answer</b><span>fast, current, cheaper</span></div></div>",
  "docs": [
   [
    "Amazon Bedrock Knowledge Bases",
    "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html"
   ]
  ]
 },
 "1.4": {
  "plain": "The regulator has already written the decision down, the data is complete, and every result must be repeatable. That's a job for rules. AI could help later with the messy part, which is free-text claims.",
  "says": "Rules win when inputs are structured, the logic is fixed and the same case must always get the same answer. The course's test: if the same input should always give the same output, you probably don't need AI.",
  "section": "When AI is and is not the right tool",
  "takeaway": "If the regulator wrote the rule, use the rule.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>A claim arrives</b></div><div class=\"dg-kids\" style=\"--n:2\"><div><div class=\"dg-node hi\"><b>Fits the tariff rules</b><span>Rules decide</span></div></div><div><div class=\"dg-node \"><b>Free text, unclear</b><span>AI may help later</span></div></div></div></div>"
 },
 "1.5": {
  "plain": "There are two separate jobs here. “Above 8 degrees for more than 30 minutes” is a fixed test, so a rule does it perfectly. Predicting which shipment might fail is a pattern problem, so ML can be judged separately, later.",
  "says": "High predictability, structured data and a high cost of error all point to rules. AI earns its place when the answer depends on patterns learned from history.",
  "section": "When AI is and is not the right tool",
  "takeaway": "A fixed limit needs a rule. A forecast needs ML.",
  "diagram": "<div class=\"dg-vs\"><div class=\"dg-node hi\"><b>Is it over the limit?</b><span>Rule, now</span></div><i>and</i><div class=\"dg-node \"><b>Will it go over?</b><span>ML, later</span></div></div>"
 },
 "1.6": {
  "plain": "There are 12 fixed teams and three years of complaints already matched to the right one. That's ready-made training data for a classifier, which is cheap per complaint and consistent. Unsure cases go to a person.",
  "says": "Sorting things into known categories is a job for classical machine learning. Generative AI is for making something new, such as text.",
  "section": "Recognizing AI in business contexts",
  "src": "1.1",
  "takeaway": "Fixed categories plus labeled history means classification.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node \"><b>Complaint</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Classifier</b><span>trained on 3 years</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Confident?</b><span>yes: route it</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Not sure</b><span>a person decides</span></div></div>"
 },
 "1.7": {
  "plain": "The best data and the most revenue are in the same place: 300 products. Start there to show value within three months. Begin recording stockouts now, so the rest can follow. A week of zero sales might just mean an empty shelf.",
  "says": "Incomplete records leave a model with less to learn from. The course warns that teams reach for a bigger model when the real problem is the data underneath.",
  "section": "How data quality shapes AI outcomes",
  "src": "1.1",
  "takeaway": "Start where the data is good and the money is.",
  "diagram": "<div class=\"dg-stairs\" style=\"--n:3\"><div class=\"dg-st hi\" style=\"--h:34\"><b>300 products</b>good records, 60% of revenue</div><div class=\"dg-st \" style=\"--h:67\"><b>Fix recording</b>stockouts, promotions</div><div class=\"dg-st \" style=\"--h:100\"><b>Expand</b>as data builds up</div></div>"
 },
 "1.8": {
  "plain": "Five years of orders already show which items are bought together, so nobody needs to label “complementary” parts. New items have no history yet, so a simple catalog rule covers them.",
  "says": "The course's own recommendation example works this way: the model learns from past purchases, then decides what to show each customer.",
  "section": "Recognizing AI in business contexts",
  "src": "1.1",
  "takeaway": "Past orders are the labels.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>Which item to suggest?</b></div><div class=\"dg-kids\" style=\"--n:2\"><div><div class=\"dg-node hi\"><b>Item with history</b><span>Recommendation system</span></div></div><div><div class=\"dg-node \"><b>New item</b><span>Simple catalog rule</span></div></div></div></div>"
 },
 "1.9": {
  "plain": "The chatbot already explains the policy. What's new is doing the work: checking flights, rebooking, updating expenses and choosing the next step. Limits decide when it must hand over to a person.",
  "says": "Autonomy and tool use tell you whether something is an agent. A chatbot answers; an agent acts.",
  "section": "Recognizing AI agents and how they are put together",
  "takeaway": "A chatbot tells you. An agent does it.",
  "diagram": "<div class=\"dg-vs\"><div class=\"dg-node \"><b>Chatbot</b><span>finds the policy, answers</span></div><i>vs</i><div class=\"dg-node hi\"><b>Agent</b><span>uses tools, picks steps, acts within limits</span></div></div>"
 },
 "1.10": {
  "plain": "Ignore the vendor's label and ask who decides the next step. Only B is given a goal, picks its own tools and keeps going until the job is done or handed over. The others follow a fixed path, answer questions, or give a score.",
  "says": "An agent fits when the next step depends on the last result and the work touches real systems. The course lists autonomy and tool use among an agent's core capabilities.",
  "section": "Recognizing AI agents and how they are put together",
  "takeaway": "Ask who chooses the next step.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>Who picks the next step?</b></div><div class=\"dg-kids\" style=\"--n:4\"><div><div class=\"dg-node \"><b>A: a fixed sequence</b></div></div><div><div class=\"dg-node hi\"><b>B: the system</b><span>this is an agent</span></div></div><div><div class=\"dg-node \"><b>C: the clerk</b></div></div><div><div class=\"dg-node \"><b>D: a set threshold</b></div></div></div></div>"
 },
 "1.11": {
  "plain": "Look at the last number: a model that always says “they'll come” is 88% accurate and never finds a single no-show. So accuracy alone can't be the target. Compare the cost of an empty slot with the cost of a double booking, and measure against the staff's 62%.",
  "says": "A trained model gives a prediction on new data, based on patterns it learned. The course doesn't cover setting accuracy targets directly, so this answer follows the question's own numbers.",
  "section": "Recognizing AI in business contexts",
  "takeaway": "High accuracy can still be useless.",
  "diagram": "<div class=\"dg-bars\"><div class=\"dg-bar\"><b>Staff guess<small>today's baseline</small></b><div class=\"dg-track\"><div class=\"dg-fill \" style=\"--w:62%\"></div></div><em>62%</em></div><div class=\"dg-bar\"><b>The model<small>finds no-shows</small></b><div class=\"dg-track\"><div class=\"dg-fill hi\" style=\"--w:81%\"></div></div><em>81%</em></div><div class=\"dg-bar\"><b>Always says “attends”<small>finds none</small></b><div class=\"dg-track\"><div class=\"dg-fill \" style=\"--w:88%\"></div></div><em>88%</em></div></div>"
 },
 "1.12": {
  "plain": "Look for gaps that hit one group. Declined applicants have no outcomes, so the model never learns about them. Missing income is mostly self-employed people, so dropping those records removes that group. The other findings can be cleaned up or managed.",
  "says": "When some situations are under-represented, a model becomes confident about the common ones and poor at the rare ones. The course also asks whether training data covers everyone the model will face.",
  "section": "How data quality shapes AI outcomes",
  "takeaway": "Ask who is missing from the data.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>Does the gap hit one group?</b></div><div class=\"dg-kids\" style=\"--n:3\"><div><div class=\"dg-node warn\"><b>Declined applicants</b><span>yes, no outcome recorded</span></div></div><div><div class=\"dg-node warn\"><b>Self-employed</b><span>yes, income missing</span></div></div><div><div class=\"dg-node \"><b>Branch codes, older years</b><span>no, clean up or adjust</span></div></div></div></div>"
 },
 "1.13": {
  "plain": "The past answers were the underwriters' own habits, and claims data doesn't support them. A model trained on them repeats the same habit faster and hides it better. Review the training data first, then test the results for fairness.",
  "says": "Training means showing the system past examples where the answer is already known. The model learns whatever pattern those answers contain.",
  "section": "Training AI with historical data",
  "takeaway": "A model learns your habits, good or bad.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node \"><b>Old habit</b><span>higher loading by postcode</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Training data</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node warn\"><b>Model repeats it</b><span>at scale</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Review and test</b><span>before use</span></div></div>"
 },
 "1.14": {
  "plain": "The prompt is one line, so the model has to guess the tone, the length and even the facts. The team already has the missing pieces: spec sheets and approved examples. Put them in the prompt before paying for anything bigger.",
  "says": "Be specific about what you need, say what shape the output should take, and show an example of a good one. A prompt change costs almost nothing.",
  "section": "Writing prompts that work",
  "takeaway": "Fix the prompt before you change the model.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node \"><b>Role, tone, length</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Spec sheet</b><span>the only facts</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Two good examples</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Better drafts</b><span>this week</span></div></div>"
 },
 "1.15": {
  "plain": "Changing knowledge that needs a source is a RAG job. Writing style is a separate need, so try instructions and examples first because they're cheap. Fine-tune only if that isn't enough.",
  "says": "Match the technique to the gap. RAG closes an information gap, and fine-tuning closes a style gap. The two can be combined.",
  "section": "Adapting the model when out of the box is not enough",
  "takeaway": "Facts from RAG, style from the prompt first.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>What does each need call for?</b></div><div class=\"dg-kids\" style=\"--n:3\"><div><div class=\"dg-node hi\"><b>Current, cited facts</b><span>RAG</span></div></div><div><div class=\"dg-node hi\"><b>House style</b><span>Prompt with examples</span></div></div><div><div class=\"dg-node \"><b>Style still off?</b><span>Then fine-tune</span></div></div></div></div>",
  "docs": [
   [
    "Amazon Bedrock Knowledge Bases",
    "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html"
   ]
  ]
 },
 "1.16": {
  "plain": "The model is the same, but the depots, customers and scan data aren't. That's drift. Compare today's accuracy with the 91% at launch, find which inputs changed, then set an alert so the next slip is caught early.",
  "says": "A model can go stale even though nobody touched it, because the world around it changed. The course asks for outcome tracking, thresholds set in advance and a response plan.",
  "section": "Why AI systems need ongoing attention",
  "takeaway": "Same model, different world.",
  "diagram": "<div class=\"dg-ring cycle\"><div class=\"dg-rc\"><div>Watch for drift</div></div><div class=\"dg-rn \" style=\"--a:0deg\"><b>Measure</b>against 91%</div><div class=\"dg-rn \" style=\"--a:90deg\"><b>Find what changed</b></div><div class=\"dg-rn hi\" style=\"--a:180deg\"><b>Set a trigger</b></div><div class=\"dg-rn \" style=\"--a:270deg\"><b>Retrain and test</b></div><i class=\"dg-ch\" style=\"--a:45deg\" aria-hidden=\"true\"></i><i class=\"dg-ch\" style=\"--a:135deg\" aria-hidden=\"true\"></i><i class=\"dg-ch\" style=\"--a:225deg\" aria-hidden=\"true\"></i><i class=\"dg-ch\" style=\"--a:315deg\" aria-hidden=\"true\"></i></div>"
 },
 "1.17": {
  "plain": "Staff have a real need, and client contracts limit which providers can handle the data. A published list solves both: one contracted tool to use today, clear blocks, and a way to ask for new tools.",
  "says": "Sort tools into approved, under evaluation and blocked, give reasons, and point people to what is approved. Bans with no alternative push use out of sight.",
  "section": "Classifying AI tools to manage Shadow AI",
  "takeaway": "Give people a safe yes, not just a no.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>Every AI tool gets a status</b></div><div class=\"dg-kids\" style=\"--n:3\"><div><div class=\"dg-node hi\"><b>Approved</b><span>contracted, use now</span></div></div><div><div class=\"dg-node \"><b>Under evaluation</b><span>not for client data</span></div></div><div><div class=\"dg-node warn\"><b>Blocked</b><span>with a reason</span></div></div></div></div>"
 },
 "1.18": {
  "plain": "Three requests, three kinds of work. Writing emails makes new text. Predicting failures learns from sensor history. Rosters must satisfy exact rules. One platform and one team can't cover all three well.",
  "says": "Ask what the system does: produce a number, make something new, or follow fixed rules. The three need different approaches.",
  "section": "Recognizing AI in business contexts",
  "takeaway": "Write, predict or obey rules: three different tools.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>What does it do?</b></div><div class=\"dg-kids\" style=\"--n:3\"><div><div class=\"dg-node \"><b>Writes emails</b><span>Generative AI</span></div></div><div><div class=\"dg-node \"><b>Predicts failures</b><span>Predictive ML</span></div></div><div><div class=\"dg-node \"><b>Builds legal rosters</b><span>Rules and optimization</span></div></div></div></div>"
 },
 "1.19": {
  "plain": "Two problems, two standards. Hospitals want outside proof, and only 42001 can be certified. The teams need common words, which is what 23053 offers.",
  "says": "ISO/IEC 23053 is a shared vocabulary for describing AI systems. ISO/IEC 42001 covers how AI is managed. Being aligned is a claim; certification means an outside body has confirmed it.",
  "section": "Global AI frameworks and vocabulary",
  "takeaway": "42001 proves it. 23053 names it.",
  "diagram": "<div class=\"dg-vs\"><div class=\"dg-node hi\"><b>ISO/IEC 42001</b><span>How you manage AI. Can be certified.</span></div><i>and</i><div class=\"dg-node \"><b>ISO/IEC 23053</b><span>Shared words for AI systems. No certificate.</span></div></div>",
  "docs": [
   [
    "ISO/IEC 42001 at AWS",
    "https://aws.amazon.com/compliance/iso-42001-faqs/"
   ]
  ]
 },
 "1.20": {
  "plain": "The claims managers say the strongest signals are in the notes, so leaving them out risks missing the goal. A short check confirms that, then the first release uses the form plus facts pulled from the notes. Photos can wait.",
  "says": "Free text, audio and images have no fixed structure, so they need processing before a model can use them. That makes them more work, not unreliable. Text often shows problems nobody made a category for.",
  "section": "Why data types matter for AI",
  "takeaway": "Follow the signal, even into messy text.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node \"><b>Form fields</b><span>structured</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Notes</b><span>pull out disputes, injuries</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>First release</b><span>one quarter</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Photos</b><span>later</span></div></div>"
 },
 "2.1": {
  "plain": "Start with the limit that can't move: five months. Only the vendor is live by then. The regulator sets no detection rate, and a person checks every flag, so 82% is acceptable for now. You can still build later.",
  "says": "Compare build, buy and partner against timeline, budget, team and compliance needs. A short timeline and no spare team point to buying.",
  "section": "Build, buy, or partner",
  "takeaway": "Check the deadline before the accuracy.",
  "diagram": "<div class=\"dg-bars\"><div class=\"dg-bar\"><b>Buy<small>8 weeks</small></b><div class=\"dg-track\"><div class=\"dg-fill hi\" style=\"--w:18%\"></div></div><em>In time</em></div><div class=\"dg-bar\"><b>Partner<small>about 7 months</small></b><div class=\"dg-track\"><div class=\"dg-fill \" style=\"--w:70%\"></div></div><em>Too late</em></div><div class=\"dg-bar\"><b>Build<small>9 to 12 months</small></b><div class=\"dg-track\"><div class=\"dg-fill \" style=\"--w:100%\"></div></div><em>Too late</em></div></div>"
 },
 "2.2": {
  "plain": "The plant needs 99%, and both vendors stopped at 96% and said they can't do better. The plant has 40,000 labeled images, a skilled team and no deadline. So building is both necessary and possible.",
  "says": "Build when the use case is core, your data is unusual and no vendor product fits. Then check that you have the team and the time.",
  "section": "Build, buy, or partner",
  "takeaway": "Build when nobody can sell you what you need.",
  "diagram": "<div class=\"dg-bars\"><div class=\"dg-bar\"><b>Best vendor<small>says it can't improve</small></b><div class=\"dg-track\"><div class=\"dg-fill \" style=\"--w:60%\"></div></div><em>96%</em></div><div class=\"dg-bar\"><b>What the plant needs<small>hard requirement</small></b><div class=\"dg-track\"><div class=\"dg-fill hi\" style=\"--w:100%\"></div></div><em>99%</em></div></div>"
 },
 "2.3": {
  "plain": "The law says patient data stays in the country, so the foreign vendor is out, however accurate it is. A 14-month build misses the six-month goal. The partner keeps data in the hospital's own account and brings the missing skills.",
  "says": "Data residency rules can rule out some vendors before you compare anything else. The course's advice is to know your constraints before you evaluate options.",
  "section": "Build, buy, or partner",
  "takeaway": "The law removes options first. Then compare what's left.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>Does it pass every limit?</b></div><div class=\"dg-kids\" style=\"--n:3\"><div><div class=\"dg-node warn\"><b>Foreign SaaS</b><span>data leaves the country</span></div></div><div><div class=\"dg-node hi\"><b>Partner</b><span>in-country, within reach</span></div></div><div><div class=\"dg-node warn\"><b>Build</b><span>14 months</span></div></div></div></div>"
 },
 "2.4": {
  "plain": "The support team needs help now, and nobody can maintain a custom system yet. The costs are close, so timing decides. Buy for relief today, learn from real use, then build in year two if it's still worth it.",
  "says": "Don't compare only the first price you see. Look at total cost over three years, including upkeep, and check whether your team can maintain it.",
  "section": "Build, buy, or partner",
  "takeaway": "Buy now, learn, then decide whether to build.",
  "diagram": "<div class=\"dg-tl\" style=\"--n:3\"><div class=\"hi\"><b>Now</b>vendor live in 6 weeks</div><div class=\"\"><b>Year one</b>learn what matters</div><div class=\"\"><b>Year two</b>plan the custom build</div></div>"
 },
 "2.5": {
  "plain": "85% of the complaints come from two causes that have nothing to do with AI: a wrong cut-off time and a weak contract. Fix those first. An agent would only apologize faster for the same mistake.",
  "says": "Start with the business problem and the metric it moves, then ask whether AI is needed at all.",
  "section": "Use case selection and filtering",
  "takeaway": "Fix the cause before you automate the apology.",
  "diagram": "<div class=\"dg-sbar\"><div class=\"hi\" style=\"--w:70%\"><b>Wrong cut-off time</b>70%</div><div class=\"k2\" style=\"--w:15%\"><b>Carrier contract</b>15%</div><div class=\"k2\" style=\"--w:15%\"><b>Rest</b>15%</div></div>"
 },
 "2.6": {
  "plain": "The three criteria are published, the data is structured, and each result must be explained by those criteria. Rules do exactly that. Finding people who never applied is a different question, where ML might help later.",
  "says": "When all the conditions and outcomes can be written down in advance, use a rules engine, not AI. The course calls that the right answer, not a lesser one.",
  "section": "Use case selection and filtering",
  "takeaway": "If you can write the rules down, use rules.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node \"><b>Income below the limit?</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>In a listed program?</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>90 days in good standing?</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Decision</b><span>explained by the rules</span></div></div>"
 },
 "2.7": {
  "plain": "Read the interviews: logging takes three minutes, and a simpler form changed nothing. People skip it because managers never use the records. Make the records matter first. A faster way to write them won't help until then.",
  "says": "Ask whether there's a process owner who will really use the output. A tool that nobody trusts or acts on delivers no value.",
  "section": "Use case selection and filtering",
  "takeaway": "People skip work that nobody uses.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node warn\"><b>Nobody uses the records</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>No one logs visits</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Managers use them</b><span>in every review</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Then consider AI</b></div></div>"
 },
 "2.8": {
  "plain": "The bank can fund one project, and its engineers are busy for nine months. Only the branch assistant is ready now and matches the goal of lower service costs. A smaller value you can deliver beats a bigger one you can't.",
  "says": "Score ideas on impact, data, readiness and alignment together. Poor data is the most common reason AI projects fail.",
  "section": "Use case selection and filtering",
  "takeaway": "The best idea is one you can deliver now.",
  "diagram": "<div class=\"dg-mx\"><div class=\"yl\">Fits the goal</div><div class=\"cell \"><b>Loan extraction</b>waits for the migration</div><div class=\"cell hi\"><b>Branch assistant</b>ready and on goal</div><div class=\"cell \"><b>Offer personalization</b>poor data</div><div class=\"cell \"><b>Trading anomalies</b>wrong goal</div><div></div><div class=\"xl\">Can be done now</div></div>"
 },
 "2.9": {
  "plain": "The pilot beat similar hotels, and managers override it far less. That's strong evidence for city hotels. The only weak spot is resorts during events, and the reason is known: no event data. So split the decision.",
  "says": "Scale when the value is proven, people use it and the case still holds. A phased rollout, one group at a time, limits the damage if something goes wrong.",
  "section": "Scaling, pausing, and transitioning initiatives",
  "takeaway": "Scale where it's proven. Fix where it isn't.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>Is it proven there?</b></div><div class=\"dg-kids\" style=\"--n:2\"><div><div class=\"dg-node hi\"><b>City hotels: yes</b><span>scale in waves</span></div></div><div><div class=\"dg-node \"><b>Resorts: not yet</b><span>add event data, longer pilot</span></div></div></div></div>"
 },
 "2.10": {
  "plain": "The tool saves far more than it costs, so keep it until the exit. Other markets have different regulators and formats, so success there isn't proven. That's a new project and needs its own business case.",
  "says": "The question is whether the business case still holds, not how hard the team has worked. An initiative also has to match where the business is going.",
  "section": "Scaling, pausing, and transitioning initiatives",
  "takeaway": "A new market is a new business case.",
  "diagram": "<div class=\"dg-vs\"><div class=\"dg-node hi\"><b>This tool</b><span>keep it until the exit</span></div><i>not the same as</i><div class=\"dg-node \"><b>Other markets</b><span>a new project, own case</span></div></div>"
 },
 "2.11": {
  "plain": "The assistant handles a third of all contacts, and prompts must be rewritten. So test the new platform on some live traffic during a quiet period, while the old contract still runs. Switch only when it's as good.",
  "says": "Running old and new together and comparing results is the safest transition, though the most expensive. Plan a rollback too.",
  "section": "Scaling, pausing, and transitioning initiatives",
  "takeaway": "Run both, compare, then switch.",
  "diagram": "<div class=\"dg-tl\" style=\"--n:4\"><div class=\"\"><b>Quiet period</b>run both, share traffic</div><div class=\"\"><b>Compare</b>with the old results</div><div class=\"hi\"><b>Switch over</b>once it matches</div><div class=\"\"><b>Contract ends</b></div></div>"
 },
 "2.12": {
  "plain": "The 88% came only from requests that had labels, and 40% have none. Nobody knows how the model does on those. Label a fair sample, then let it run silently next to the agents. There's no cost pressure to rush.",
  "says": "Check that the data is ready before you move. A system that does well in testing may behave differently on live data.",
  "section": "Scaling, pausing, and transitioning initiatives",
  "takeaway": "A score on part of the data isn't a score on all of it.",
  "diagram": "<div class=\"dg-sbar\"><div class=\"k2\" style=\"--w:60%\"><b>Labeled, tested</b>60%</div><div class=\"warn\" style=\"--w:40%\"><b>No label, untested</b>40%</div></div>"
 },
 "2.13": {
  "plain": "The goal is better margin, and margin is falling because of returns and warranty costs. Most of those come from three defects. Only the R&D idea stops the defects. The others help something else.",
  "says": "Start with the business problem and the metric it moves, then pick the capability that acts on it.",
  "section": "Use case selection and filtering",
  "takeaway": "Pick the idea that acts on the cause.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node hi\"><b>Find 3 defects</b><span>R&D model</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Fewer returns</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Lower warranty cost</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Better margin</b><span>the stated goal</span></div></div>"
 },
 "2.14": {
  "plain": "The sponsor asked for savings and for benefits finance won't count. Only C has both. Prompt counts, training numbers and active users show activity, not results.",
  "says": "You need both kinds of benefit. Tangible ones show up in the finances, and intangible ones, such as satisfaction, are real but still have to be measured.",
  "section": "Measurement setup: KPIs and baselines",
  "takeaway": "Measure results of both kinds, not clicks.",
  "diagram": "<div class=\"dg-vs\"><div class=\"dg-node hi\"><b>Tangible</b><span>cost per inquiry, first-contact resolution</span></div><i>and</i><div class=\"dg-node hi\"><b>Intangible</b><span>citizen satisfaction, officer workload</span></div></div>"
 },
 "2.15": {
  "plain": "The CFO wants to know each month, so pick what you can see each month: planners using it, planners overriding it, and healthy data. The other three are only known at year end, when it's too late to act.",
  "says": "Leading indicators are available early and predict the outcome. Lagging ones only confirm it. Adoption comes first: if people don't use the tool, the return never arrives.",
  "section": "Tracking and controlling AI initiatives",
  "takeaway": "Ask whether you can see it this month.",
  "diagram": "<div class=\"dg-tl\" style=\"--n:3\"><div class=\"hi\"><b>Weekly</b>forecast used, overrides, data feeds</div><div class=\"\"><b>Monthly</b>adjust funding</div><div class=\"\"><b>Year end</b>carrying cost, turns, write-offs</div></div>"
 },
 "2.16": {
  "plain": "The board will ask how much faster meeting preparation became, and nobody has ever measured it. After launch, the old number is gone for good. A short delay is worth it.",
  "says": "The baseline is the “before” number, taken before AI changes anything. Starting first and measuring later is the most common baseline mistake.",
  "section": "Measurement setup: KPIs and baselines",
  "takeaway": "You can only measure “before” before.",
  "diagram": "<div class=\"dg-tl\" style=\"--n:4\"><div class=\"hi\"><b>Before launch</b>sample prep time</div><div class=\"\"><b>Launch</b></div><div class=\"\"><b>6 months later</b>measure again</div><div class=\"\"><b>Board</b>a real comparison</div></div>"
 },
 "2.17": {
  "plain": "The summary counts every saved hour as money. But an hour only becomes money if it's billed, or if it avoids a hire. This changes the headline number most, so fix it first, then the baseline and the missing costs.",
  "says": "The course expects the CFO to ask whether people are doing something more valuable with the saved hours, or simply doing less.",
  "section": "Calculating AI ROI",
  "takeaway": "Saved time isn't money until it's used.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>What happened to the saved hours?</b></div><div class=\"dg-kids\" style=\"--n:2\"><div><div class=\"dg-node hi\"><b>Billed, or a hire avoided</b><span>A financial return</span></div></div><div><div class=\"dg-node \"><b>Absorbed into the day</b><span>Worth reporting, but not money</span></div></div></div></div>"
 },
 "2.18": {
  "plain": "People send whole archives and can't see what it costs. Leadership won't restrict access. So show each team its own usage and teach them how much context to send. That targets the waste and keeps the benefit.",
  "says": "Fix the cause of a cost, not the symptom, and review cost drivers monthly so you can act in time.",
  "section": "Tracking and controlling AI initiatives",
  "takeaway": "People control costs they can see.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node warn\"><b>Huge prompts</b><span>no one sees the cost</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Show cost by team</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Guidance on context</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Lower bill</b><span>same access</span></div></div>",
  "docs": [
   [
    "Cost allocation tags",
    "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html"
   ]
  ]
 },
 "2.19": {
  "plain": "Cost grows with two things: more agents and longer prompts. Forecast both, trim the prompts, and send easy requests to a cheaper model. Alerts then catch surprises. Buying fixed capacity before you know the pattern is a gamble.",
  "says": "Match what you pay for to how the work really runs, and review the cost drivers monthly. Paying for unused capacity is a common cause of overruns.",
  "section": "Tracking and controlling AI initiatives",
  "takeaway": "Forecast, trim, alert, review.",
  "diagram": "<div class=\"dg-ring cycle\"><div class=\"dg-rc\"><div>Predictable spend</div></div><div class=\"dg-rn \" style=\"--a:0deg\"><b>Forecast</b>per agent</div><div class=\"dg-rn hi\" style=\"--a:90deg\"><b>Trim</b>shorter prompts, cheaper model</div><div class=\"dg-rn \" style=\"--a:180deg\"><b>Alert</b>on budget</div><div class=\"dg-rn \" style=\"--a:270deg\"><b>Review</b>every month</div><i class=\"dg-ch\" style=\"--a:45deg\" aria-hidden=\"true\"></i><i class=\"dg-ch\" style=\"--a:135deg\" aria-hidden=\"true\"></i><i class=\"dg-ch\" style=\"--a:225deg\" aria-hidden=\"true\"></i><i class=\"dg-ch\" style=\"--a:315deg\" aria-hidden=\"true\"></i></div>",
  "docs": [
   [
    "AWS Budgets",
    "https://aws.amazon.com/aws-cost-management/aws-budgets/"
   ],
   [
    "Amazon Bedrock pricing",
    "https://aws.amazon.com/bedrock/pricing/"
   ]
  ]
 },
 "2.20": {
  "plain": "Match what customers want with what only you have. Brokers want speed, and no rival offers it. The insurer has 20 years of construction claims, and no rival has that either. Chat assistants are already common and don't win business.",
  "says": "Ask whether a competitor could buy the same thing. AI tools can be bought, but your own data and years of history can't.",
  "section": "Strategic response to competitive AI moves",
  "takeaway": "Unmet need plus data only you have.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>Wanted by brokers, and only yours?</b></div><div class=\"dg-kids\" style=\"--n:4\"><div><div class=\"dg-node \"><b>Chat assistant</b><span>rivals have it</span></div></div><div><div class=\"dg-node \"><b>Vendor risk model</b><span>rivals can buy it</span></div></div><div><div class=\"dg-node hi\"><b>Fast niche underwriting</b><span>your 20 years of data</span></div></div><div><div class=\"dg-node \"><b>Submission summaries</b><span>decisions no faster</span></div></div></div></div>"
 },
 "2.21": {
  "plain": "Ask what the customer is buying. With guaranteed uptime, they stop buying machines and start buying air, and the manufacturer carries the risk. The other options sell or use the same things in a better way.",
  "says": "A business model change alters how the company creates and earns value. Making the current offer better is a feature upgrade.",
  "section": "Competitive environment assessment",
  "takeaway": "If the customer buys something different, the model changed.",
  "diagram": "<div class=\"dg-vs\"><div class=\"dg-node \"><b>Today</b><span>buys compressors, parts and service</span></div><i>becomes</i><div class=\"dg-node hi\"><b>New model</b><span>pays for air delivered, maker carries the risk</span></div></div>"
 },
 "2.22": {
  "plain": "Rivals can buy the same platform. They can't buy 30 months of this grocer's customer choices, or its redesigned supplier process. Each week of orders makes the forecasts better, so the lead keeps growing.",
  "says": "Commercial AI tools become ordinary once rivals buy them too. Your own data, growing with every customer, is what lasts.",
  "section": "Strategic response to competitive AI moves",
  "takeaway": "The tool can be copied. The loop can't.",
  "diagram": "<div class=\"dg-ring cycle\"><div class=\"dg-rc\"><div>A growing lead</div></div><div class=\"dg-rn \" style=\"--a:0deg\"><b>Customer orders</b></div><div class=\"dg-rn hi\" style=\"--a:90deg\"><b>Your own data</b>30 months</div><div class=\"dg-rn \" style=\"--a:180deg\"><b>Better forecasts</b></div><div class=\"dg-rn \" style=\"--a:270deg\"><b>Less waste, fresher food</b></div><i class=\"dg-ch\" style=\"--a:45deg\" aria-hidden=\"true\"></i><i class=\"dg-ch\" style=\"--a:135deg\" aria-hidden=\"true\"></i><i class=\"dg-ch\" style=\"--a:225deg\" aria-hidden=\"true\"></i><i class=\"dg-ch\" style=\"--a:315deg\" aria-hidden=\"true\"></i></div>"
 },
 "2.23": {
  "plain": "The industry is early and customers are locked in, so there's no need to rush. But sensors and data take time, and a big rival may move. One proven use case plus better data keeps the operator ready without a large bet.",
  "says": "Set investment by how mature your industry is and where you stand in it. In an experimental industry, the course advises watching and running targeted experiments, because spending heavily too early is the bigger risk.",
  "section": "Industry maturity and AI investment levels",
  "takeaway": "Don't lead, don't sleep: get ready to follow.",
  "diagram": "<div class=\"dg-scale\" style=\"--n:3\"><div class=\"\"><b>Wait</b>too slow to respond later</div><div class=\"pick\"><b>Fast follower</b>one proven use, build the data</div><div class=\"\"><b>First mover</b>big bet, patchy data</div></div>"
 },
 "2.24": {
  "plain": "Empty shelves were recorded as zero sales, so a model would learn that nobody wanted the product. And 40% of product codes don't match. Both can be fixed. Start with the clean products while fixing the rest, then review the 20% target.",
  "says": "Data readiness decides whether a move to AI can work. A phased rollout with clear conditions limits the risk.",
  "section": "Scaling, pausing, and transitioning initiatives",
  "takeaway": "Fund a first phase, not the whole promise.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node \"><b>Record stock-outs</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Finish the code mapping</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Pilot</b><span>on clean products</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Review the 20% target</b></div></div>"
 },
 "3.1": {
  "plain": "The rule only covers bad news sent to a policyholder. Paying a clear claim quickly is good news, so the more accurate model can do that. Everything else goes to an adjuster, who decides and gives the reasons.",
  "says": "Before you accept an either-or choice, look for a design that serves both goals. That can mean a different modeling approach or a phased rollout with safeguards.",
  "section": "Navigating tradeoffs when conflicts occur",
  "takeaway": "Use the black box only where no explanation is owed.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>Is the claim clearly payable?</b></div><div class=\"dg-kids\" style=\"--n:2\"><div><div class=\"dg-node hi\"><b>Yes</b><span>model fast-tracks it</span></div></div><div><div class=\"dg-node \"><b>No</b><span>adjuster decides and explains</span></div></div></div></div>"
 },
 "3.2": {
  "plain": "Age and postal code stand in for protected traits. Dropping them costs 3 points of uplift and removes the main fairness risk. The campaign still launches on time, and the board sees a written decision. Legal doesn't automatically mean fair.",
  "says": "Weigh the short-term gain against the long-term harm, and write the decision down. In the course's own example, the answer is to launch a reduced version without the sensitive attributes, on time.",
  "section": "Navigating tradeoffs when conflicts occur",
  "takeaway": "A small gain isn't worth a fairness risk.",
  "diagram": "<div class=\"dg-bars\"><div class=\"dg-bar\"><b>Full model<small>uses age and postal code</small></b><div class=\"dg-track\"><div class=\"dg-fill \" style=\"--w:90%\"></div></div><em>+9%</em></div><div class=\"dg-bar\"><b>Reduced model<small>no proxies</small></b><div class=\"dg-track\"><div class=\"dg-fill hi\" style=\"--w:60%\"></div></div><em>+6%</em></div></div>"
 },
 "3.3": {
  "plain": "A wrong guess does harm only if it leads to double-booking. A reminder call harms nobody. So use the model for reminders now, after the one-week test, and turn on double-booking only for clinics that pass the full test.",
  "says": "A phased rollout with safeguards lets you check for harm before full use. The best answer often moves both goals forward.",
  "section": "Navigating tradeoffs when conflicts occur",
  "takeaway": "Start with the action that can't hurt anyone.",
  "diagram": "<div class=\"dg-tl\" style=\"--n:4\"><div class=\"\"><b>Week 1</b>test highest-risk groups</div><div class=\"hi\"><b>Launch</b>reminder calls only</div><div class=\"\"><b>Full test done</b>3 weeks of work</div><div class=\"\"><b>Clinics that pass</b>double-booking</div></div>"
 },
 "3.4": {
  "plain": "Ask which finding could hurt someone and has no fix yet. People who depend on powered medical equipment will plan around an invented repair time. The notice is already scheduled, the retention policy is approved, and tone is cosmetic.",
  "says": "Veracity means outputs are accurate and truthful. Safety means the system doesn't cause harm to people.",
  "section": "RAI concepts and dimensions",
  "takeaway": "Block the launch for harm, not for polish.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>Could it hurt someone, with no fix yet?</b></div><div class=\"dg-kids\" style=\"--n:4\"><div><div class=\"dg-node warn\"><b>Invented repair times</b><span>yes, block the launch</span></div></div><div><div class=\"dg-node \"><b>AI notice</b><span>already scheduled</span></div></div><div><div class=\"dg-node \"><b>90-day logs</b><span>approved</span></div></div><div><div class=\"dg-node \"><b>Uneven tone</b><span>cosmetic</span></div></div></div></div>"
 },
 "3.5": {
  "plain": "The step you can't undo is collecting data from employees' wearable sensors, and it starts next month. Purpose, consent and oversight have to be settled before that. By the production gate, the data has already been collected.",
  "says": "Governance by design begins when you set the project's goals, scope and success criteria. That's when you decide what data it will use and who it affects.",
  "section": "Integrating responsible AI",
  "takeaway": "Set the rules before you collect the data.",
  "diagram": "<div class=\"dg-tl\" style=\"--n:4\"><div class=\"hi\"><b>Intake</b>set the rules here</div><div class=\"\"><b>Sensors go live</b>next month</div><div class=\"\"><b>Build the model</b>3 months later</div><div class=\"\"><b>Production gate</b>too late</div></div>"
 },
 "3.6": {
  "plain": "The vendors differ on the exact thing the policy needs: showing why a price was set. After you choose, you can't add it. So score it now, while choosing. There's no need to restart discovery.",
  "says": "Every milestone and gate should carry responsible AI criteria next to the technical and business ones.",
  "section": "Integrating responsible AI",
  "takeaway": "Ask for it before you sign.",
  "diagram": "<div class=\"dg-tl\" style=\"--n:4\"><div class=\"\"><b>Discovery</b>done, gap found</div><div class=\"hi\"><b>Choose vendor</b>score explainability here</div><div class=\"\"><b>Integration</b>too late to change</div><div class=\"\"><b>Testing</b>only confirms it</div></div>"
 },
 "3.7": {
  "plain": "Do the sums: 60 people can read about 4,800 chats a day, and there are 40,000. So block forbidden promises automatically, send credits and disputes to a person, and spot-check the rest.",
  "says": "Put people at the points where an error is costly. The aim isn't to review everything, but to have clear rules for when a person steps in.",
  "section": "Human oversight and safeguards for RAI",
  "takeaway": "Block, escalate, then sample.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node \"><b>40,000 chats</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Guardrails</b><span>block bad promises</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Credits, disputes</b><span>to a person</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>The rest</b><span>sampled</span></div></div>",
  "docs": [
   [
    "Denied topics in Amazon Bedrock Guardrails",
    "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-denied-topics.html"
   ]
  ]
 },
 "3.8": {
  "plain": "Use two questions: does it affect someone's home or money, and can it be undone? Rental approvals and rent changes score high, so a person decides. Queue order and draft replies are easy to correct.",
  "says": "A person is needed when a decision has serious, often irreversible effects, as in health, money, legal matters or hiring.",
  "section": "Human oversight and safeguards for RAI",
  "takeaway": "High impact or hard to undo means a person decides.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>Home or money, or hard to undo?</b></div><div class=\"dg-kids\" style=\"--n:2\"><div><div class=\"dg-node hi\"><b>Rental decision, rent change</b><span>yes, a person approves</span></div></div><div><div class=\"dg-node \"><b>Queue order, draft replies</b><span>no, automate</span></div></div></div></div>"
 },
 "3.9": {
  "plain": "There are two failures, so choose one fix for each. Made-up citations: show the real source next to every answer. Risky medical guidance: send those questions to the experts. Finding past filings stays fast.",
  "says": "The course's safeguards include spotting hallucinations, guardrails and clear escalation rules. High-stakes topics go to a person.",
  "section": "Human oversight and safeguards for RAI",
  "takeaway": "One fix for each failure.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>Which failure?</b></div><div class=\"dg-kids\" style=\"--n:2\"><div><div class=\"dg-node warn\"><b>Citation doesn't exist</b><span>show the source, flag gaps</span></div></div><div><div class=\"dg-node warn\"><b>Dosing advice, no source</b><span>route to regulatory affairs</span></div></div></div></div>",
  "docs": [
   [
    "Contextual grounding check in Guardrails",
    "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html"
   ]
  ]
 },
 "3.10": {
  "plain": "The model did what it was built to do, but the prices lost money and nobody was watching them. Prices belong to the commercial director, so the results do too. Data science answers for whether the model meets its spec.",
  "says": "Every production AI system needs a designated owner who is responsible for its behavior and outcomes, plus a defined path for raising issues.",
  "section": "Governance for AI systems",
  "takeaway": "Whoever owns the process owns the result.",
  "diagram": "<div class=\"dg-vs\"><div class=\"dg-node hi\"><b>Commercial director</b><span>owns the price results</span></div><i>and</i><div class=\"dg-node \"><b>Data science</b><span>owns model performance</span></div></div>"
 },
 "3.11": {
  "plain": "Read what the leaders want: the same standards, but brands keep control. A shared council sets the rules and a single list of AI systems. Each brand still runs its own projects and answers for them.",
  "says": "Good governance is cross-functional, with decision rights that are enforceable, not advisory. Clear ownership of each system sits alongside it.",
  "section": "Governance for AI systems",
  "takeaway": "Shared rules, local ownership.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node hi\"><b>Group council</b><span>standards and one inventory</span></div><div class=\"dg-kids\" style=\"--n:4\"><div><div class=\"dg-node \"><b>Brand 1</b><span>owns its AI</span></div></div><div><div class=\"dg-node \"><b>Brand 2</b><span>owns its AI</span></div></div><div><div class=\"dg-node \"><b>Brand 3</b><span>owns its AI</span></div></div><div><div class=\"dg-node \"><b>Brand 4</b><span>owns its AI</span></div></div></div></div>"
 },
 "3.12": {
  "plain": "Meeting the strictest rules everywhere costs only 5% more, and human review helps every student. So one product meets all three. Where data must be stored is different by region, so track that separately.",
  "says": "Learn regulations by theme, so that one governance design can satisfy several frameworks at once.",
  "section": "AI governance landscape",
  "takeaway": "Build once, to the strictest rule.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node hi\"><b>Region 1 rules for everyone</b><span>review, explanation, assessment</span></div><div class=\"dg-kids\" style=\"--n:3\"><div><div class=\"dg-node \"><b>Region 1</b><span>covered</span></div></div><div><div class=\"dg-node \"><b>Region 2</b><span>covered</span></div></div><div><div class=\"dg-node \"><b>Region 3</b><span>also keep data in region</span></div></div></div></div>"
 },
 "3.13": {
  "plain": "The provider's certificates cover the provider's service. They say nothing about how the agency uses claimants' data or the letters. The agency still has to do its own assessment.",
  "says": "Obligations are triggered by how AI is used, what data it handles and who it affects. That's your use, not your provider's.",
  "section": "Regulatory domains, key regulations, and common triggers for AI",
  "takeaway": "They secure the service. You answer for how you use it.",
  "diagram": "<div class=\"dg-vs\"><div class=\"dg-node \"><b>AWS</b><span>infrastructure and the model service</span></div><i>and</i><div class=\"dg-node hi\"><b>The agency</b><span>its data, letters, records and rules</span></div></div>",
  "docs": [
   [
    "AWS shared responsibility model",
    "https://aws.amazon.com/compliance/shared-responsibility-model/"
   ]
  ]
 },
 "3.14": {
  "plain": "The assistant could open every folder, so it showed people things they couldn't open themselves. Make it respect the asker's own permissions. A polite instruction in the prompt isn't a lock.",
  "says": "Access should follow each person's role and permissions, with the least privilege needed. Access controls answer “who is allowed in?”",
  "section": "Access controls for AI systems",
  "takeaway": "The AI should see only what you can see.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node \"><b>Consultant asks</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Check their access</b><span>before searching</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Allowed files only</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Answer</b></div></div>"
 },
 "3.15": {
  "plain": "Look for both at once: it affects people, and nobody checks it. Compensation payments and crew fatigue scores match. Maintenance is serious, but an engineer checks every alert.",
  "says": "Score each risk on likelihood and severity, and let the result decide how much oversight it gets. This question's framework adds automation and human review, so use the framework you're given.",
  "section": "AI risk classification framework for governance and compliance",
  "takeaway": "Serious and unchecked goes first.",
  "diagram": "<div class=\"dg-mx\"><div class=\"yl\">Harm if wrong</div><div class=\"cell \"><b>Maintenance alerts</b>engineer reviews</div><div class=\"cell hi\"><b>Compensation, crew fatigue</b>assess first</div><div class=\"cell \"><b>Marketing copy</b>team reviews</div><div class=\"cell \"><b>Meeting notes</b>low harm</div><div></div><div class=\"xl\">No human check</div></div>"
 },
 "3.16": {
  "plain": "The model went from labeling videos to recommending them to children, with new personal data. Its rating never changed. A review triggered by any change in use, audience or data would have caught it straight away.",
  "says": "Risk rating isn't a one-time box to tick. The course says to repeat it whenever the risk profile shifts, such as new deployments, scaling or regulatory changes.",
  "section": "AI risk classification framework for governance and compliance",
  "takeaway": "New use, new rating.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node \"><b>Labels videos</b><span>low risk</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node warn\"><b>New use: children's app</b><span>new data too</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Rate it again</b><span>right away</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Controls to match</b></div></div>"
 },
 "3.17": {
  "plain": "The servers are watched, but the decisions aren't. Nobody knows how many good sellers get blocked. Measure that first, by seller group, with a limit and an owner. Otherwise nobody can tell whether retraining helped.",
  "says": "Set thresholds that matter to the business, name one owner for each model, and define in advance what happens when a limit is crossed.",
  "section": "Managing model drift in AI solutions",
  "takeaway": "Watch what it decides, not just that it runs.",
  "diagram": "<div class=\"dg-vs\"><div class=\"dg-node \"><b>Already watched</b><span>uptime, response time</span></div><i>but</i><div class=\"dg-node hi\"><b>Missing</b><span>wrong blocks, by seller group, with an owner</span></div></div>"
 },
 "3.18": {
  "plain": "There are three causes. Passenger ratings carry bias, neighborhood stands in for background, and new cities changed the mix. One fix can't cover all three, and it can return. So fix them and keep checking each group.",
  "says": "Bias can enter at every stage: data collection, feature choices, training and deployment. A model that was fair at launch can become unfair as the population changes.",
  "section": "Bias drift in the AI lifecycle",
  "takeaway": "Fair at launch isn't fair forever.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node warn\"><b>Biased ratings</b><span>training data</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node warn\"><b>Neighborhood</b><span>a feature</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node warn\"><b>New cities</b><span>population change</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Fix, then monitor</b><span>by group</span></div></div>"
 },
 "3.19": {
  "plain": "The company wants to register these designs, so it must own them. Vendor 1 uses licensed data, gives full rights and covers legal risk. Vendor 2 can reuse your unreleased designs. A person still checks for brand fit.",
  "says": "Know what data a model was trained on, choose providers that offer IP indemnity where you can, and keep confidential designs away from tools that may reuse them.",
  "section": "Harmful content and IP concerns in AI systems",
  "takeaway": "If you need to own it, know where it came from.",
  "diagram": "<div class=\"dg-vs\"><div class=\"dg-node hi\"><b>Vendor 1</b><span>licensed data, you own it, indemnity</span></div><i>vs</i><div class=\"dg-node warn\"><b>Vendor 2</b><span>unknown data, may reuse your uploads</span></div></div>"
 },
 "3.20": {
  "plain": "One cause is known, recent and easy to fix: 30% of cars arrive without mileage, which matters a lot for price. Repair that, then measure again. If you retrain now, the model learns from broken data.",
  "says": "Data quality can fall while the model stays the same. Missing fields and changed third-party feeds are among the warning signs the course lists.",
  "section": "Managing data quality degradation",
  "takeaway": "Fix the input before you retrain.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node warn\"><b>Mileage missing</b><span>30% of records</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Fix the feed</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Measure again</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Still off?</b><span>then retrain</span></div></div>"
 },
 "4.1": {
  "plain": "A list of models, an approval path, records of data and owners: these control risk. That's Governance. The question also rules out its neighbors by saying it doesn't cover access (Security) or live monitoring (Operations).",
  "says": "The framework sorts the work into six perspectives, and Governance is one of them. The course names all six but doesn't list each one's tasks, so check the AWS page below.",
  "section": "Understanding where you are",
  "src": "4.1",
  "takeaway": "Who approved it, and who answers for it? Governance.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>Which question does it answer?</b></div><div class=\"dg-kids\" style=\"--n:4\"><div><div class=\"dg-node hi\"><b>Who approves and owns it?</b><span>Governance</span></div></div><div><div class=\"dg-node \"><b>Who can get in?</b><span>Security</span></div></div><div><div class=\"dg-node \"><b>Is it running well?</b><span>Operations</span></div></div><div><div class=\"dg-node \"><b>Is it worth it?</b><span>Business</span></div></div></div></div>",
  "docs": [
   [
    "Cloud Adoption Framework: capabilities by perspective",
    "https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html"
   ]
  ]
 },
 "4.2": {
  "plain": "The goals and the business case are approved, so Envision is over. Nothing has been built, so Launch hasn't started. Finding gaps and agreeing on roles and funding is the step between them: Align.",
  "says": "The course links to the framework's cycle: Envision, Align, Launch, Scale. Its own maturity stages use Experiment where the framework has Align, so read which list the question asks for.",
  "section": "Planning the phase journey",
  "takeaway": "Goals agreed, nothing built: Align.",
  "diagram": "<div class=\"dg-stairs\" style=\"--n:4\"><div class=\"dg-st \" style=\"--h:34\"><b>Envision</b>goals agreed, done</div><div class=\"dg-st hi\" style=\"--h:56\"><b>Align</b>find gaps, plan</div><div class=\"dg-st \" style=\"--h:78\"><b>Launch</b>run pilots</div><div class=\"dg-st \" style=\"--h:100\"><b>Scale</b>expand</div></div>",
  "docs": [
   [
    "Cloud Adoption Framework: the four phases",
    "https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/your-cloud-transformation-journey.html"
   ]
  ]
 },
 "4.3": {
  "plain": "Dispatchers get a bonus for their own routes, so they lose by following the AI. Nobody has said who decides when they disagree. Perfect data won't fix that. The data gap is small and already scheduled.",
  "says": "Readiness is six scores, not one. Cultural preparedness is the one most often skipped, and the one most likely to sink a sound project.",
  "section": "Understanding where you are",
  "takeaway": "If people won't use it, better data won't help.",
  "diagram": "<div class=\"dg-bars\"><div class=\"dg-bar\"><b>Leadership<small>funded, attends</small></b><div class=\"dg-track\"><div class=\"dg-fill \" style=\"--w:90%\"></div></div><em>Good</em></div><div class=\"dg-bar\"><b>Data<small>10% to move, scheduled</small></b><div class=\"dg-track\"><div class=\"dg-fill \" style=\"--w:80%\"></div></div><em>Nearly</em></div><div class=\"dg-bar\"><b>People and process<small>bonus works against it</small></b><div class=\"dg-track\"><div class=\"dg-fill hi\" style=\"--w:15%\"></div></div><em>Fix first</em></div></div>"
 },
 "4.4": {
  "plain": "One model works well, so they're past experimenting. But everything is deployed by hand, by three people, and no other plant uses it. So they aren't scaling yet. Build one repeatable way to go live, then use it for plant two.",
  "says": "At the Experiment stage you prove value with pilots while building foundations. Moving on needs production-grade operations, not more pilots.",
  "section": "Understanding where you are",
  "takeaway": "Make the second one easy before starting a tenth.",
  "diagram": "<div class=\"dg-stairs\" style=\"--n:4\"><div class=\"dg-st \" style=\"--h:34\"><b>Experiment</b>four other pilots</div><div class=\"dg-st hi\" style=\"--h:56\"><b>You are here</b>one success, done by hand</div><div class=\"dg-st \" style=\"--h:78\"><b>Repeatable path</b>needed for plant two</div><div class=\"dg-st \" style=\"--h:100\"><b>Scale</b>many plants</div></div>"
 },
 "4.5": {
  "plain": "Four projects failed at the same gate for the same reason: compliance saw them too late. More data scientists would only bring more projects to that gate. Bring compliance in at the start, and build AI skills in the review team.",
  "says": "Trace symptoms back to a root cause in people, process, technology or governance. The visible problem is rarely the real one.",
  "section": "Closing the gaps",
  "takeaway": "Same gate, same failure: fix the gate.",
  "diagram": "<div class=\"dg-tl\" style=\"--n:4\"><div class=\"hi\"><b>Idea</b>compliance should join here</div><div class=\"\"><b>Build</b></div><div class=\"warn\"><b>Final review</b>four of five stopped</div><div class=\"\"><b>Go live</b></div></div>"
 },
 "4.6": {
  "plain": "The board wants proof in one quarter, and the big data fix takes a year. Fresh produce already uses the same IDs everywhere and has most of the waste. Prove it there while the larger fix goes on.",
  "says": "Data is ready when it can be used without manual matching. Each system can be clean while the systems still aren't joined.",
  "section": "Evaluating your data landscape",
  "takeaway": "Start where the data already joins.",
  "diagram": "<div class=\"dg-tl\" style=\"--n:4\"><div class=\"hi\"><b>This quarter</b>fresh produce pilot</div><div class=\"\"><b>Board sees results</b></div><div class=\"\"><b>12 months</b>IDs fixed everywhere</div><div class=\"\"><b>More categories</b></div></div>"
 },
 "4.7": {
  "plain": "The chief executive already talks about AI, so more talk won't help. Practice leads are measured on billable work, so that's what they do. Change their goals, give someone budget power, and free up time for a champion in each practice.",
  "says": "Saying AI is important isn't sponsorship. Real sponsors protect budget and time, and remove barriers. Champions carry the work into each team.",
  "section": "Building the foundation for change",
  "takeaway": "Change the goals, not the speeches.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node hi\"><b>Sponsor</b><span>controls the budget</span></div><div class=\"dg-kids\" style=\"--n:3\"><div><div class=\"dg-node \"><b>AI in leads' objectives</b></div></div><div><div class=\"dg-node \"><b>Champion with time</b><span>in each practice</span></div></div><div><div class=\"dg-node \"><b>Experts released</b><span>pilots move again</span></div></div></div></div>"
 },
 "4.8": {
  "plain": "Accuracy tracking, a guide for incidents, service levels and a backup plan are all about keeping a live model running well. That's Operations. The question rules out approvals, platform design and access.",
  "says": "Operations is one of the framework's six perspectives. The course names them without listing each one's tasks, so check the AWS page below.",
  "section": "Understanding where you are",
  "src": "4.1",
  "takeaway": "Keeping it running is Operations.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node hi\"><b>Operations</b><span>keep the live model healthy</span></div><div class=\"dg-kids\" style=\"--n:4\"><div><div class=\"dg-node \"><b>Track accuracy</b></div></div><div><div class=\"dg-node \"><b>Handle incidents</b></div></div><div><div class=\"dg-node \"><b>Service levels</b></div></div><div><div class=\"dg-node \"><b>Backup plan</b></div></div></div></div>",
  "docs": [
   [
    "Cloud Adoption Framework: capabilities by perspective",
    "https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html"
   ]
  ]
 },
 "4.9": {
  "plain": "Nobody refuses to share. They just don't know what's allowed or who decides. Name an owner for each kind of data, set access levels and approve common uses in advance. Routine requests then take days, and sensitive ones still get a review.",
  "says": "Three things in order: a named owner, governance rules, then a sharing framework. Without them, every request becomes a new negotiation.",
  "section": "Building your data strategy",
  "takeaway": "Decide the rules once, not every time.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node \"><b>Named owner</b><span>for each kind of data</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Access levels</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Pre-approved uses</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Routine request</b><span>days, not weeks</span></div></div>"
 },
 "4.10": {
  "plain": "Managers believe in AI, but they saw what happened to the last person who tried. Only leaders can change that. Talk openly about the old project, keep new trials small, and reward what people learn.",
  "says": "For fear of failure, redefine success to include learning. Ignoring the old failure teaches people not to try, and mandates make fear worse.",
  "section": "Leading the human side of transformation",
  "takeaway": "People try again when failing is safe.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node warn\"><b>Old failure</b><span>nobody talks about it</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Leaders reframe it</b><span>as learning</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Small, safe trials</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Reward lessons</b></div></div>"
 },
 "4.11": {
  "plain": "Last time, two things went wrong: nobody owned the result, and privacy and policy saw it too late. So pick one owner from the benefits side, and give both teams a seat and a say from the first session. E repeats the old mistake.",
  "says": "Embed legal and compliance from day one instead of keeping them on call, and give every decision one named owner.",
  "section": "Building the foundation for change",
  "takeaway": "One owner, and the right people from day one.",
  "diagram": "<div class=\"dg-vs\"><div class=\"dg-node hi\"><b>One owner</b><span>from the benefits team</span></div><i>and</i><div class=\"dg-node hi\"><b>Privacy and policy</b><span>in from the first design session</span></div></div>"
 },
 "4.12": {
  "plain": "Staff believe half will go, and the real figure is about 15% of roles changing. Two people already left. Say what you know, what you don't, and when the next update is. That's accurate even without the final plan.",
  "says": "Admitting what's undecided, and giving a date for the answer, earns more trust than pretending to be sure. If you don't say, rumors will.",
  "section": "Building the foundation for change",
  "takeaway": "Say what you know, what you don't, and when you will.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node \"><b>What we know</b><span>15% of roles change</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>What's undecided</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>When we'll say more</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Our promise</b><span>retraining, new roles</span></div></div>"
 },
 "4.13": {
  "plain": "There are two goals, so use two tools. Everyone gets short training for their role, because staff can spare only a few hours. A smaller group builds and tests real ideas. One program can't do both.",
  "says": "Different groups need different levels of literacy. Match training to each role and its time limits. Hands-on work builds deeper skill in fewer people.",
  "section": "Leading the human side of transformation",
  "takeaway": "A little for everyone, a lot for a few.",
  "diagram": "<div class=\"dg-vs\"><div class=\"dg-node hi\"><b>All 4,000</b><span>short, role-based, responsible use</span></div><i>then</i><div class=\"dg-node hi\"><b>Small group</b><span>builds and tests use cases</span></div></div>"
 },
 "4.14": {
  "plain": "IT is stretched, but there's enough capacity for the pilot. The privacy rule and the question of who answers for a wrong note have no workaround, and patients could be harmed. Settle both before starting.",
  "says": "Tell blocking gaps from enabling gaps. A blocking gap has no workaround, and nothing downstream should move until it's closed.",
  "section": "Understanding where you are",
  "takeaway": "Find the gap with no workaround.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node \"><b>Is there a workaround?</b></div><div class=\"dg-kids\" style=\"--n:3\"><div><div class=\"dg-node hi\"><b>Privacy rules, accountability</b><span>No. Close first.</span></div></div><div><div class=\"dg-node \"><b>IT capacity</b><span>Yes, the pilot is covered</span></div></div><div><div class=\"dg-node \"><b>Wider acceptance</b><span>Later, when scaling</span></div></div></div></div>"
 },
 "4.15": {
  "plain": "Two tools have run for a year with owners, monitoring and savings, so Launch is done. What's missing is what other regions need to copy them: shared patterns, standards and funding. That's the work of Scale.",
  "says": "Move to Scale when a solution in production has proved its value. The common mistake is treating each step like a bigger pilot.",
  "section": "Planning the phase journey",
  "takeaway": "Proven once, now make it repeatable.",
  "diagram": "<div class=\"dg-stairs\" style=\"--n:4\"><div class=\"dg-st \" style=\"--h:34\"><b>Envision</b>done</div><div class=\"dg-st \" style=\"--h:56\"><b>Align</b>done</div><div class=\"dg-st \" style=\"--h:78\"><b>Launch</b>two tools, a year of results</div><div class=\"dg-st hi\" style=\"--h:100\"><b>Scale</b>patterns, standards, funding</div></div>",
  "docs": [
   [
    "Cloud Adoption Framework: the four phases",
    "https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/your-cloud-transformation-journey.html"
   ]
  ]
 },
 "4.16": {
  "plain": "The pilot had hand-picked staff, hand-written content and same-day fixes. None of that exists for 200 hotels. A next wave of 15 to 20 mixed hotels tests real conditions while you build support and content ownership.",
  "says": "Protect the business during change: roll out in phases. Pilot results come from controlled conditions, with a team watching closely.",
  "section": "Sustaining the rollout across the enterprise",
  "takeaway": "Grow in waves, and build support as you go.",
  "diagram": "<div class=\"dg-stairs\" style=\"--n:4\"><div class=\"dg-st \" style=\"--h:34\"><b>Pilot</b>3 hotels, hand-held</div><div class=\"dg-st hi\" style=\"--h:56\"><b>Next wave</b>15 to 20 mixed hotels</div><div class=\"dg-st \" style=\"--h:78\"><b>Support ready</b>owners, budget, metrics</div><div class=\"dg-st \" style=\"--h:100\"><b>All 200</b></div></div>"
 },
 "4.17": {
  "plain": "The utility has no staff to run AI systems and nine months to deliver. The value is in its old records. So connect those records securely to a platform that someone else runs. Build more only when more uses are confirmed.",
  "says": "Assess compute, data pipeline and security, then ask who will run the workload in production. A team that has never run an AI system is a common blind spot.",
  "section": "Assessing your infrastructure",
  "takeaway": "Connect the data. Don't build the factory.",
  "diagram": "<div class=\"dg-flow\"><div class=\"dg-node \"><b>Old records</b><span>stay where they are</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node hi\"><b>Secure access</b></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Managed AI platform</b><span>AWS runs it</span></div><div class=\"dg-arr\" aria-hidden=\"true\"></div><div class=\"dg-node \"><b>Engineers get answers</b></div></div>",
  "docs": [
   [
    "Amazon Bedrock Knowledge Bases",
    "https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html"
   ]
  ]
 },
 "4.18": {
  "plain": "The AI handles 85%. The other 15% needs people who know the suppliers. But clerks are measured on invoices per day, so they keep rechecking. Change the job and the measure together.",
  "says": "AI takes over tasks, not whole roles. People move from checking everything to handling exceptions and correcting the system. Rewards have to change too.",
  "section": "Leading the human side of transformation",
  "takeaway": "Change the job and how you measure it.",
  "diagram": "<div class=\"dg-sbar\"><div class=\"k2\" style=\"--w:85%\"><b>Handled by AI</b>85%</div><div class=\"hi\" style=\"--w:15%\"><b>People</b>15%</div></div>"
 },
 "4.19": {
  "plain": "One team builds everything, so 40 requests wait seven months, and units buy their own tools. Let units build with shared standards and support. Then count tools that are used and results, not models delivered.",
  "says": "As a company matures, the center of excellence moves from building everything to setting standards, sharing platforms and enabling others.",
  "section": "Organizing for AI at scale",
  "takeaway": "Stop building for them. Help them build.",
  "diagram": "<div class=\"dg-vs\"><div class=\"dg-node \"><b>Today</b><span>center builds all, counts models</span></div><i>becomes</i><div class=\"dg-node hi\"><b>Next</b><span>center enables, counts use and results</span></div></div>"
 },
 "4.20": {
  "plain": "Two pilots already failed because of messy data, so fix that first, only for the data forecasting needs. A small mixed team at two depots then proves it works and brings managers in. Big platforms can wait.",
  "says": "When you can't fix everything at once, trace what's really blocking progress and fix that first. Some gaps block others.",
  "section": "Closing the gaps",
  "takeaway": "Fix what broke last time, then prove it small.",
  "diagram": "<div class=\"dg-stairs\" style=\"--n:4\"><div class=\"dg-st hi\" style=\"--h:34\"><b>Data owners</b>for forecasting data</div><div class=\"dg-st hi\" style=\"--h:56\"><b>Two depots</b>one mixed team</div><div class=\"dg-st \" style=\"--h:78\"><b>Platform</b>once it's proven</div><div class=\"dg-st \" style=\"--h:100\"><b>All 14 depots</b></div></div>"
 },
 "4.21": {
  "plain": "In the pilot, engineers watched every chat. Nobody can watch 50,000 requests an hour. So before launch there must be a way to reach a person, a fallback to the old process, a named owner and rules for changes. Better accuracy can come alongside.",
  "says": "A pilot has a team watching over it. Production needs an owner, monitoring, and a plan for when things go wrong, including who can roll back.",
  "section": "Bridging pilot to production",
  "takeaway": "Plan for the bad day before launch day.",
  "diagram": "<div class=\"dg-org\"><div class=\"dg-node hi\"><b>Before launch</b></div><div class=\"dg-kids\" style=\"--n:3\"><div><div class=\"dg-node \"><b>Path to a person</b><span>and the old process</span></div></div><div><div class=\"dg-node \"><b>Named owner</b><span>with monitoring</span></div></div><div><div class=\"dg-node \"><b>Approved changes</b><span>only</span></div></div></div></div>"
 }
};
QUESTIONS.forEach(q => Object.assign(q, PURCELL_NOTES[q.id]));
