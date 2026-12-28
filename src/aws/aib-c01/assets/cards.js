/* AIB-C01 terminology flashcards.
   Each card: [id, lesson, term, definition, exam angle (optional)].
   The domain is the first digit of the lesson. Ids never change, so progress survives edits.
   Progress is stored as aib:card:<id> = "known" | "learning".
   Your place: aib:fc:deck = last deck, aib:fc:place = { deck: { ids, pos, show, round } }. */

const CARDS = [
  // ---------- 1.1 Core AI concepts ----------
  ["ai", "1.1", "Artificial intelligence (AI)", "Any technique that lets machines do tasks that seem to need human intelligence, including older rule-based expert systems.", "AI is the widest circle: ML sits inside it, and GenAI sits inside ML."],
  ["ml", "1.1", "Machine learning (ML)", "Systems that learn patterns from data instead of following rules a programmer wrote.", "Pick ML to predict or classify from structured history: forecasts, churn, fraud."],
  ["dl", "1.1", "Deep learning", "Machine learning that uses neural networks with many layers. Good at images, audio and language."],
  ["genai", "1.1", "Generative AI", "AI that creates new content (text, images, code, audio) using foundation models.", "Pick GenAI when the output is content or the input is messy language."],
  ["algorithm", "1.1", "Algorithm", "The method a computer uses to learn patterns from data, such as a decision tree or a neural network.", "You never have to choose an algorithm on this exam. “Change the algorithm” is usually a distractor."],
  ["model", "1.1", "Model", "What you get after training: the learned patterns, packaged so you can feed in new data and get a prediction."],
  ["training", "1.1", "Training", "Teaching a model by showing it many examples. A large cost, paid now and then.", "With GenAI you usually skip training and use an existing model."],
  ["inference", "1.1", "Inference", "Using a trained model to make a prediction or generate output. Paid on every use.", "Costs rose but nothing was retrained? It's inference, growing with usage."],
  ["parameters", "1.1", "Parameters", "The internal values a model learns during training. Large language models have billions.", "More parameters usually means more capable, slower and more expensive to run."],
  ["feature", "1.1", "Feature", "One input the model uses, such as a customer's age, a product's price or a word in an email."],
  ["label", "1.1", "Label", "The known answer attached to a training example, such as “fraud” or “not fraud”."],
  ["supervised", "1.1", "Supervised learning", "Learning from labeled examples so the model can predict the label for new cases.", "Classification and regression are supervised."],
  ["unsupervised", "1.1", "Unsupervised learning", "Finding structure in data that has no labels, such as grouping similar customers.", "Customer segmentation with no predefined groups points here."],
  ["reinforcement", "1.1", "Reinforcement learning", "Learning by trial and error, with rewards for good actions. Used for robotics, games and routing."],
  ["classification", "1.1", "Classification", "Predicting a category: spam or not, which product type, approve or decline."],
  ["regression", "1.1", "Regression", "Predicting a number: next month's sales, a delivery time, a house price."],
  ["clustering", "1.1", "Clustering", "Grouping similar items without labels. A common unsupervised technique."],
  ["structured", "1.1", "Structured data", "Data in fixed rows and columns, like a database table or spreadsheet.", "Traditional ML works best on structured data."],
  ["unstructured", "1.1", "Unstructured data", "Data with no fixed format: emails, documents, images, audio, video. Commonly estimated at 80 to 90% of company data.", "Much of the GenAI business case is making this data usable."],
  ["semi", "1.1", "Semi-structured data", "Data with some tags or keys but no fixed table, like JSON, XML or log files."],
  ["dq", "1.1", "Data quality", "Six checks: accuracy, completeness, consistency, timeliness, relevance and representativeness.", "A model trained on flawed data repeats the flaw at scale."],
  ["representative", "1.1", "Representativeness", "The training data covers every group and case the model will meet in real use.", "Results drop for a new region or group? The data didn't represent it. Fix the data."],
  ["bias", "1.1", "Bias (in data)", "A skew in the training data that makes a model treat some groups unfairly or perform worse for them.", "Historical decisions carry historical bias into the model."],
  ["overfit", "1.1", "Overfitting", "The model memorizes the training data and does badly on new data. Great in testing, poor in production."],
  ["underfit", "1.1", "Underfitting", "The model is too simple to capture the pattern and does badly even on training data."],
  ["holdout", "1.1", "Test (holdout) data", "Data kept back from training and used to check how the model does on examples it hasn't seen."],
  ["mllifecycle", "1.1", "ML lifecycle", "Define the problem, prepare data, train, evaluate, deploy, then monitor and retrain.", "Monitoring never ends. A model isn't finished at launch."],
  ["iso22989", "1.1", "ISO/IEC 22989", "The international standard for AI concepts and terminology.", "Shared vocabulary, not certification."],
  ["iso23053", "1.1", "ISO/IEC 23053", "A framework describing AI systems that use machine learning: their parts and how they fit together."],
  ["iso42001", "1.1", "ISO/IEC 42001", "The AI management system standard. An organization can be certified against it.", "“Certifiable standard for governing AI across the company” = 42001."],

  // ---------- 1.2 Choosing AI solution types ----------
  ["rules", "1.2", "Rule-based automation", "Software that follows fixed if-then rules a person wrote. Predictable, cheap and easy to audit.", "Stable, clear rules and a need for exact, explainable results? Rules beat AI."],
  ["whenai", "1.2", "When to use AI instead of rules", "When the rules are too many to write, keep changing, or depend on messy inputs like text and images.", "If a person could write the full rule list, you probably don't need AI."],
  ["deterministic", "1.2", "Deterministic vs probabilistic", "Rules give the same output for the same input every time. AI gives the most likely answer, which can be wrong.", "Regulated decisions that must be identical every time lean to rules or to AI with human review."],
  ["aiservice", "1.2", "Pre-built AI service", "A managed AI service for one common task, called through an API. Examples: Amazon Rekognition (images), Amazon Transcribe (speech to text), Amazon Comprehend (text analysis), Amazon Textract (documents).", "Fastest time to value, no ML skills needed. Choose it when the task is common."],
  ["custommodel", "1.2", "Custom ML model", "A model your team builds and trains on your own data, for example in Amazon SageMaker AI.", "Choose it when the problem is specific to you and you have data and ML skills."],
  ["agent", "1.2", "AI agent", "An AI system that plans steps toward a goal, uses tools (APIs, search, databases) and acts with some autonomy.", "Multi-step work across systems with little human input points to an agent."],
  ["autonomy", "1.2", "Autonomy", "How much an agent decides and acts on its own before a human approves.", "More autonomy means more need for guardrails, limits and human checkpoints."],
  ["tooluse", "1.2", "Tool use", "An agent calling outside functions, such as looking up an order, querying a database or sending an email."],
  ["orchestration", "1.2", "Orchestration", "Coordinating several agents or steps so work happens in the right order, often with a supervisor agent handing out tasks."],
  ["a2a", "1.2", "Agent-to-agent communication", "Agents passing tasks and results to each other, often through open protocols such as A2A (Agent2Agent)."],
  ["mcp", "1.2", "Model Context Protocol (MCP)", "An open standard for connecting AI models and agents to tools and data sources in a consistent way."],
  ["chatbot", "1.2", "Assistant vs agent", "An assistant answers when asked. An agent goes further: it plans, uses tools and completes tasks.", "If it only answers questions, it isn't an agent."],
  ["drift", "1.2", "Model drift", "A model's performance getting worse over time because the world changed after it was trained.", "Drift is why AI needs ongoing monitoring and retraining."],
  ["datadrift", "1.2", "Data drift", "The incoming data no longer looks like the training data, for example new products or a new customer mix."],
  ["conceptdrift", "1.2", "Concept drift", "The relationship the model learned has changed, for example fraud patterns shift after a new scam."],
  ["monitoring", "1.2", "Model monitoring", "Tracking accuracy, data quality, bias and cost in production, with alerts when they slip. Amazon SageMaker Model Monitor does this for SageMaker models."],
  ["shadowai", "1.2", "Shadow AI", "Employees using AI tools the company hasn't approved, often pasting in company data.", "The fix is a clear approved list and good approved options, not a blanket ban."],
  ["toolclass", "1.2", "AI tool classification", "Sorting AI tools into approved, blocked and under evaluation, and publishing the list.", "Reduces shadow AI by telling staff what they can use today."],

  // ---------- 1.3 GenAI concepts ----------
  ["fm", "1.3", "Foundation model (FM)", "A very large model trained on broad data that can be adapted to many tasks.", "You usually rent an FM through a service like Amazon Bedrock rather than train one."],
  ["llm", "1.3", "Large language model (LLM)", "A foundation model trained on text that understands and generates language."],
  ["multimodal", "1.3", "Multimodal model", "A model that works with more than one type of data, such as text and images together."],
  ["token", "1.3", "Token", "A small chunk of text a model reads or writes, roughly three quarters of a word in English.", "GenAI is often priced per input and output token."],
  ["context", "1.3", "Context window", "The most tokens a model can consider at once: the prompt, documents, chat history and its answer.", "Long documents or long chats that exceed it get cut off or lose detail."],
  ["tokenlimit", "1.3", "Token limit symptoms", "The model forgets early parts of a long chat, ignores part of a long document, or stops mid-answer.", "Fixes: summarize, split into chunks, use RAG, or pick a model with a bigger window."],
  ["prompt", "1.3", "Prompt", "The instructions and content you give a generative model."],
  ["prompteng", "1.3", "Prompt engineering", "Writing prompts that get reliable results: clear task, context, examples, format and constraints.", "The cheapest way to adapt a model. Try it first."],
  ["zeroshot", "1.3", "Zero-shot prompting", "Asking the model to do a task with no examples."],
  ["fewshot", "1.3", "Few-shot prompting", "Including a few worked examples in the prompt so the model copies the pattern and format."],
  ["cot", "1.3", "Chain-of-thought prompting", "Asking the model to reason step by step before answering. Helps with multi-step problems."],
  ["systemprompt", "1.3", "System prompt", "Standing instructions that set the model's role, tone and rules for every conversation."],
  ["temperature", "1.3", "Temperature", "A setting that controls randomness. Low gives focused, repeatable answers. High gives more varied, creative ones.", "Factual or compliance work: keep it low."],
  ["hallucination", "1.3", "Hallucination", "A confident, fluent answer that is false or made up.", "Reduce it with RAG (grounding in your documents), clear prompts and human review."],
  ["grounding", "1.3", "Grounding", "Tying a model's answer to trusted sources, so it answers from your facts and can cite them."],
  ["embedding", "1.3", "Embedding", "A list of numbers that captures the meaning of text or an image, so similar meanings sit close together."],
  ["vectordb", "1.3", "Vector database", "A store for embeddings that finds the most similar items by meaning, not by exact words."],
  ["rag", "1.3", "Retrieval-augmented generation (RAG)", "Finding relevant passages in your own documents and adding them to the prompt so the model answers from them.", "Choose RAG for changing or private knowledge and for citations. No retraining needed."],
  ["kb", "1.3", "Amazon Bedrock Knowledge Bases", "A managed RAG feature: it connects your data sources, creates embeddings and retrieves passages for you."],
  ["finetune", "1.3", "Fine-tuning", "Further training a model on your own labeled examples to change its style, format or skill at a task.", "Choose it for consistent tone or a specialized task. It doesn't keep facts current."],
  ["cpt", "1.3", "Continued pre-training", "Training a model further on large amounts of unlabeled text from your field, such as legal or medical writing, so it learns the vocabulary."],
  ["ladder", "1.3", "Customization ladder", "From cheapest to most expensive: prompt engineering, then RAG, then fine-tuning, then continued pre-training, then training your own model.", "Exam answers usually pick the lowest rung that meets the need."],
  ["ragvsft", "1.3", "RAG or fine-tuning?", "RAG changes what the model knows (facts). Fine-tuning changes how it behaves (style, format, task skill).", "Policies change weekly? RAG. Replies must sound like your brand? Fine-tuning."],
  ["bedrock", "1.3", "Amazon Bedrock", "A fully managed service for building GenAI apps with foundation models from Amazon and other providers through one API.", "Default answer for “use GenAI without managing infrastructure”."],
  ["sagemaker", "1.3", "Amazon SageMaker AI", "A service for building, training and deploying your own ML models, with full control.", "More control and more effort than Bedrock."],
  ["quick", "1.3", "Amazon Quick Suite", "An AI workspace for business users that brings together chat, research, dashboards and automations over company data."],

  // ---------- 2.1 AI strategy ----------
  ["strategy", "2.1", "AI strategy", "A plan that ties AI investments to the company's business goals, with priorities, owners and measures.", "Start from the business problem, never from the technology."],
  ["usecase", "2.1", "Use case prioritization", "Ranking AI ideas by business value against feasibility (data, skills, risk, cost).", "High value and high feasibility first. These are the quick wins."],
  ["feasibility", "2.1", "Feasibility", "Whether a use case can realistically be done: the data exists and is good enough, skills and budget are there, and the risk is acceptable."],
  ["buildbuy", "2.1", "Build, buy or partner", "Build a custom solution, buy a ready-made product or managed service, or work with a partner.", "Buy for common needs and speed. Build where it creates your advantage."],
  ["sponsor", "2.1", "Executive sponsor", "A senior leader who owns the AI initiative, secures funding and removes blockers.", "Missing sponsorship is a classic reason AI programs stall."],
  ["stakeholder", "2.1", "Stakeholder alignment", "Getting business, technology, legal, risk and the affected teams to agree on goals, scope and success measures before building."],

  // ---------- 2.2 Measuring value ----------
  ["roi", "2.2", "Return on investment (ROI)", "(Benefit − cost) ÷ cost. Shows whether the money returns more than it costs."],
  ["tco", "2.2", "Total cost of ownership (TCO)", "Every cost over the solution's life: build, inference, data, people, monitoring, retraining and support.", "Inference grows with use, so TCO grows with adoption."],
  ["kpi", "2.2", "Key performance indicator (KPI)", "A measure tied to a business goal, such as handling time, conversion rate or cost per claim.", "Measure business outcomes, not model accuracy alone."],
  ["baseline", "2.2", "Baseline", "The measured starting point before AI, so you can show the change it made.", "No baseline, no proof of value. Measure before you launch."],
  ["leading", "2.2", "Leading and lagging indicators", "Leading indicators show early signs (adoption, usage). Lagging indicators show final results (revenue, cost saved)."],
  ["payback", "2.2", "Payback period", "How long until cumulative benefits cover the investment."],
  ["ttv", "2.2", "Time to value", "How quickly a solution starts delivering measurable benefit.", "Managed services and pre-built models shorten it."],
  ["hardsoft", "2.2", "Hard and soft benefits", "Hard benefits are measurable in money (cost saved, revenue). Soft benefits are real but harder to price (satisfaction, faster decisions)."],
  ["poc", "2.2", "Proof of concept (PoC)", "A small, quick test to show an idea is technically possible."],
  ["pilot", "2.2", "Pilot", "A limited real-world rollout to real users, to measure value and risk before scaling."],
  ["pricing", "2.2", "GenAI pricing options", "On-demand (pay per token), batch (cheaper, not real time) and provisioned throughput (reserved capacity for steady, high volume) in Amazon Bedrock.", "Steady heavy load: provisioned. Spiky or low load: on-demand. Not urgent: batch."],
  ["modelsize", "2.2", "Right-sizing the model", "Choosing the smallest, cheapest model that meets the quality bar.", "The biggest model is rarely the right business answer."],

  // ---------- 2.3 Competitive advantage ----------
  ["advantage", "2.3", "Competitive advantage from AI", "Value competitors can't easily copy, usually from proprietary data, workflows and customer relationships rather than the model itself.", "Everyone can rent the same foundation models. Your data is the difference."],
  ["datamoat", "2.3", "Data moat", "Unique data that improves your AI and is hard for others to get, especially data that grows as customers use your product."],
  ["flywheel", "2.3", "Data flywheel", "More users create more data, which improves the AI, which attracts more users."],
  ["differentiate", "2.3", "Differentiating vs commodity AI", "Commodity AI (email drafting, transcription) is table stakes, so buy it. Differentiating AI is unique to how you compete, so invest in it."],

  // ---------- Domain 2 additions (lessons 2.1 to 2.3) ----------
  ["capoutcome", "2.1", "Capability-to-outcome mapping", "Linking each AI capability to a business result in one line, such as summarization → shorter calls → lower cost per contact.", "If you can't finish the line with a number someone cares about, the use case isn't ready."],
  ["vendoreval", "2.1", "Evaluating vendor proposals", "Checking a vendor's data handling, security, model transparency, pricing at scale, exit terms and roadmap, not only the demo."],
  ["quickwin", "2.1", "Quick wins and strategic bets", "High value and high feasibility are quick wins: do them first. High value but low feasibility are strategic bets: fix the blocker (often data) and plan them for later."],
  ["sustainability", "2.1", "Sustainability (as a priority criterion)", "Whether a use case can be afforded and maintained as usage grows, including its energy and resource use."],
  ["scalepause", "2.1", "Scale, pause or stop", "Scale when targets are met with an owner and affordable running cost. Pause when a fixable blocker stands in the way. Stop when value is missing with no credible fix.", "Agree success criteria and a review date before the pilot starts."],
  ["sunkcost", "2.1", "Sunk cost", "Money already spent, which can't be recovered and shouldn't decide whether to continue.", "Stopping a weak pilot early is good portfolio management."],
  ["notai", "2.1", "When AI isn't the answer", "Clear fixed rules would work, there's no usable data, no error is acceptable, the real problem is a broken process, or the cost outweighs the value.", "Root cause is a bad process or bad data? Fix that first."],
  ["migration", "2.1", "Moving to AI or between platforms", "Plan for business continuity (phased rollout, rollback), total cost, data readiness and performance against the current baseline."],
  ["lockin", "2.1", "Vendor lock-in", "Being so tied to one vendor or model that switching becomes costly.", "Reduce it with multi-model services like Amazon Bedrock, your own evaluation sets, and data in your own storage."],
  ["intangible", "2.2", "Intangible KPI", "A measure of real value that's hard to price, such as customer satisfaction, employee satisfaction or decision speed.", "Report it alongside the tangible ones, and link it to money where you can."],
  ["comparison", "2.2", "Comparison (control) group", "Teams that don't get the AI, measured over the same period, so outside changes aren't credited to the AI."],
  ["timesaved", "2.2", "Time saved vs cash saved", "Hours saved only become cash if the freed time is used: fewer hires, less overtime or more output. Otherwise it's extra capacity.", "Answers that question “hours saved” claims are usually the careful ones."],
  ["acceptance", "2.2", "Acceptance rate", "How often users take an AI suggestion with few or no edits. A leading indicator of real time savings."],
  ["budgets", "2.2", "AWS Budgets", "Sets spending limits and sends alerts when actual or forecast cost crosses them."],
  ["costexplorer", "2.2", "AWS Cost Explorer", "Shows and forecasts AWS spending over time, broken down by service, account or tag."],
  ["tags", "2.2", "Cost allocation tags", "Labels on AWS resources, such as project or team, so spending can be split and charged back to each business unit."],
  ["calculator", "2.2", "AWS Pricing Calculator", "Estimates the cost of an AWS setup before you build it."],
  ["caching", "2.2", "Prompt caching", "Reusing a long, repeated part of a prompt at a lower price and with faster responses."],
  ["batch", "2.2", "Batch inference", "Processing many requests together without needing instant answers, at a lower price than on-demand.", "Overnight jobs nobody needs before morning: batch."],
  ["provisioned", "2.2", "Provisioned throughput", "Reserved model capacity for a fixed fee, suited to steady, high-volume use.", "Wasteful for spiky or low traffic. Use on-demand there."],
  ["distillation", "2.2", "Model distillation", "Training a small, cheap model to copy a large model's answers on a specific task."],
  ["routing", "2.2", "Model routing", "Sending simple requests to a cheaper model and only hard ones to a more capable model."],
  ["tablestakes", "2.3", "Table stakes", "Capabilities customers now expect from everyone. Having them doesn't set you apart, but lacking them loses customers.", "Catch up quickly, often by buying."],
  ["levels", "2.3", "Optimize, enhance, transform", "Optimize does the same work cheaper. Enhance improves products for the same customers. Transform changes how value is created or captured."],
  ["bmt", "2.3", "Business model transformation", "Using AI to change what you sell and how you earn, not just to cut cost."],
  ["p2s", "2.3", "Product to service", "Selling an outcome, such as guaranteed uptime, instead of the product itself. Often made possible by predictive AI."],
  ["personalization", "2.3", "Mass personalization", "Tailoring offers, pricing and content to each customer at scale."],
  ["entrants", "2.3", "AI-first new entrants", "Startups built around AI that can offer an established service at much lower cost, often the biggest competitive threat."],
  ["firstmover", "2.3", "First mover", "An early adopter that gains learning, data and reputation, but pays more and carries the risk of unproven technology and shifting rules."],
  ["fastfollower", "2.3", "Fast follower", "Lets others prove the value, then adopts proven approaches quickly at lower cost.", "The risk: a leader builds a data flywheel you can't catch."],
  ["portfolio", "2.3", "Portfolio approach to AI investment", "Most money on proven use cases, some on growth bets, a little on experiments, rebalanced as results come in."],
  ["operational", "2.3", "Compounding operational improvement", "Many small AI gains (fewer errors, faster cycles, freed staff time) that add up over time even if each alone could be copied."],

  // ---------- 3.1 Responsible AI ----------
  ["rai", "3.1", "Responsible AI", "Designing, building and using AI so that it is fair, safe, transparent and accountable."],
  ["raidims", "3.1", "AWS responsible AI dimensions", "Fairness, explainability, privacy and security, safety, controllability, veracity and robustness, governance, and transparency.", "Learn all eight. Scenario questions name one without saying so."],
  ["fairness", "3.1", "Fairness", "The AI's outcomes don't unfairly favor or harm groups of people."],
  ["explain", "3.1", "Explainability", "Being able to explain why a model produced a given output.", "Lending, hiring and insurance decisions usually need it. Amazon SageMaker Clarify helps."],
  ["transparency", "3.1", "Transparency", "Being open that AI is used, what it does and its limits, so people can make informed choices.", "Telling customers they're talking to a bot is transparency."],
  ["controllability", "3.1", "Controllability", "Having ways to monitor and steer the AI's behavior, including stopping or overriding it."],
  ["veracity", "3.1", "Veracity and robustness", "Producing correct outputs, even with unexpected or adversarial inputs."],
  ["safety", "3.1", "Safety", "Preventing harmful outputs and misuse."],
  ["hitl", "3.1", "Human in the loop", "A person reviews or approves AI output before it takes effect.", "High-stakes decisions (credit, medical, legal) need it."],
  ["clarify", "3.1", "Amazon SageMaker Clarify", "Detects bias in data and models and explains which features drove a prediction."],
  ["servicecard", "3.1", "AWS AI Service Cards", "AWS documents describing an AI service's intended uses, limits and responsible AI design choices."],
  ["modelcard", "3.1", "Model card", "A document recording a model's purpose, training data, performance, limits and risks. SageMaker Model Cards store them."],

  // ---------- 3.2 Governance and compliance ----------
  ["governance", "3.2", "AI governance", "The policies, roles and processes that decide how AI is approved, used, monitored and retired."],
  ["rmf", "3.2", "NIST AI Risk Management Framework", "A voluntary US framework with four functions: Govern, Map, Measure, Manage.", "Voluntary guidance, not a law and not a certification."],
  ["euaiact", "3.2", "EU AI Act", "EU law that sorts AI by risk: unacceptable (banned), high (strict duties), limited (transparency duties) and minimal.", "A law with fines. Applies to AI used in the EU, wherever the company is based."],
  ["shared", "3.2", "Shared responsibility for AI", "AWS secures the cloud and the services. The customer is responsible for their data, prompts, access, use cases and outputs."],
  ["pii", "3.2", "Personally identifiable information (PII)", "Data that can identify a person, such as name, email, ID or account number.", "Keep it out of prompts and training data, or mask it. Guardrails can filter it."],
  ["residency", "3.2", "Data residency", "Keeping data stored and processed in a specific country or region to meet law or policy."],
  ["audit", "3.2", "Audit trail", "A record of who used the AI, with what input and what output, so decisions can be traced and reviewed."],
  ["guardrails", "3.2", "Amazon Bedrock Guardrails", "Configurable safety controls for GenAI apps: content filters, denied topics, word filters, sensitive information (PII) filters and contextual grounding checks.", "“Block harmful content and PII across many models” points to Guardrails."],
  ["ralens", "3.2", "Responsible AI Lens", "AWS Well-Architected guidance for reviewing AI workloads against responsible AI practices."],
  ["ip", "3.2", "Intellectual property risk", "Risk that AI output copies protected work, or that training or prompts expose your own confidential material."],

  // ---------- 3.3 Enterprise AI risks ----------
  ["injection", "3.3", "Prompt injection", "Hidden or malicious instructions in input that try to make the model ignore its rules or leak data.", "Agents that read web pages or emails are especially exposed."],
  ["jailbreak", "3.3", "Jailbreak", "A prompt crafted to get around a model's safety rules."],
  ["leakage", "3.3", "Data leakage", "Sensitive data escaping through prompts, outputs or training, for example staff pasting customer data into a public chatbot."],
  ["redteam", "3.3", "Red teaming", "Deliberately attacking your own AI system to find weaknesses before others do."],
  ["thirdparty", "3.3", "Third-party model risk", "Risk from depending on a model or vendor you don't control: changes, outages, licensing or unclear training data."],
  ["overreliance", "3.3", "Over-reliance (automation bias)", "People trusting AI output without checking it, even when it's wrong."],
  ["riskregister", "3.3", "AI risk register", "A list of AI risks with likelihood, impact, owner and mitigation, reviewed regularly."],
  ["reputation", "3.3", "Reputational risk", "Harm to trust and brand when AI behaves badly in public, such as an offensive or false chatbot answer."],

  // ---------- 2.3 course notes: responding to a competitor's AI move ----------
  ["burden", "2.3", "Burden of proof for a rival's AI claim", "A press release proves intent, a customer reference proves adoption, and a production deployment with measured customer results proves capability."],
  ["capdims", "2.3", "Four areas of competitor AI capability", "Data assets, technical infrastructure, organizational capability and customer integration.", "Small team, legacy systems and one pilot: an ambition, not yet a capability."],
  ["bmcsignals", "2.3", "Three signals of a business model change", "Where value is created shifts (for example from product to data), switching costs appear, and the time to respond stretches to 18 to 36 months."],
  ["maturitystages", "2.3", "Four-stage industry AI maturity", "Experimental, early adoption, growth, mature. Investment posture: experiment, expand selectively on proven uses, close gaps and differentiate on data, optimize.", "Benchmark against the industry median, not the most aggressive rival."],
  ["investmistakes", "2.3", "Investment posture mistakes", "Spending at a later stage's pace than your industry has reached, spending as if it's still experimental when peers are in production, and letting one aggressive rival set the budget."],
  ["ahp", "2.3", "Accelerate, hold or pivot", "Accelerate when the move changes how customers choose and they're asking. Hold when the capability gap is real and advantages are intact. Pivot when the rival leads in AI but you have a different advantage customers value.", "Hold isn't passive: communicate with accounts, set triggers, invest in targeted gaps."],
  ["trigger", "2.3", "Monitoring condition (reassessment trigger)", "A specific, observable signal, set before deciding, that would make you change the response, such as two top accounts raising it at renewal."],
  ["durability", "2.3", "Advantage durability grid", "Customers value it and it's hard to get: durable differentiator. Valued but easy to buy: commoditizing. Hard to get but not valued: undervalued asset. Neither: divest."],
  ["durabilityq", "2.3", "Three durability questions", "Can the competitor buy it? Do customers pay for it, or do we just value it ourselves? Does AI strengthen or weaken it?"],

  // ---------- Domain 3 additions (lessons 3.1 to 3.3) ----------
  ["privsec", "3.1", "Privacy and security (dimension)", "Using data lawfully and protecting it from misuse, leaks and attack."],
  ["govdim", "3.1", "Governance (dimension)", "Having processes, roles and accountability for how AI is built, approved and used."],
  ["transvsexpl", "3.1", "Transparency vs explainability", "Transparency says that AI is used and what its limits are. Explainability says why it gave this particular output.", "“Disclose the bot” is transparency. “Give reasons for this decline” is explainability."],
  ["tradeoff", "3.1", "Resolving responsible AI trade-offs", "Name the harm, treat laws and policy as hard limits, look for options that meet both goals, decide in proportion to risk and record who accepted what.", "Avoid both “launch now, fix later” and “cancel it”. Pick the controlled path."],
  ["bydesign", "3.1", "Governance by design", "Building responsible AI requirements into a project from the first planning stage, including as scored vendor selection criteria.", "Missed a requirement mid-project? Add it at the next decision point, such as vendor selection."],
  ["hotl", "3.1", "Human on the loop", "The AI acts on its own while a person monitors and can step in. Suits medium risk at high volume."],
  ["escalation", "3.1", "Escalation criteria", "Clear triggers that hand a case to a person: low confidence, a sensitive topic, a complaint, a high value, or the user asking for a human."],
  ["killswitch", "3.1", "Kill switch and rollback", "A way to stop an AI system quickly and fall back to the previous process."],
  ["fatigue", "3.1", "Review fatigue", "When people must approve too many AI outputs, review turns into rubber-stamping.", "Target human review at the highest-risk cases."],
  ["arc", "3.1", "Automated Reasoning checks", "An Amazon Bedrock Guardrails feature that checks answers against formally defined rules, such as policies, to catch factual errors."],
  ["council", "3.2", "AI governance council", "A cross-functional group that sets AI policy and reviews higher-risk use cases: sponsor, business owners, legal, compliance, privacy, risk, security, data and HR."],
  ["raci", "3.2", "RACI", "Responsible, accountable, consulted, informed: a chart that makes clear who does, owns, advises on and hears about each decision."],
  ["missing", "3.2", "The missing stakeholder", "A governance group that leaves out the people who own or are affected by the decision.", "Hiring AI needs HR and legal. Health data needs privacy. Credit needs compliance and risk."],
  ["dpia", "3.2", "Data protection impact assessment (DPIA)", "A privacy-law assessment of risks to people before high-risk processing of personal data begins."],
  ["automated", "3.2", "Solely automated decisions", "Privacy laws such as GDPR give people rights when decisions with significant effects on them are made by machines alone, such as human review and an explanation."],
  ["compuse", "3.2", "Compliance follows the use", "The same model can be low risk for marketing copy and high risk for loan decisions. Risk depends on what decision it influences and who is affected."],
  ["leastpriv", "3.2", "Least privilege", "Giving people and AI systems, including agents, only the access they need, managed through AWS IAM."],
  ["dataclass", "3.2", "Data classification", "Labeling data as public, internal, confidential or restricted, and setting what each class may be used for in AI."],
  ["permrag", "3.2", "Permission-aware retrieval", "A RAG system that only retrieves documents the asking user is allowed to see.", "An assistant leaking confidential documents? Fix retrieval permissions, not the prompt."],
  ["kms", "3.2", "AWS Key Management Service (KMS)", "Creates and controls the encryption keys that protect data at rest."],
  ["privatelink", "3.2", "VPC endpoints (AWS PrivateLink)", "Private connections to AWS services, so traffic to AI services stays off the public internet."],
  ["cloudtrail", "3.2", "AWS CloudTrail", "Records API activity in an AWS account, giving an audit trail of who did what and when."],
  ["bedrockdata", "3.2", "Amazon Bedrock and your data", "Bedrock doesn't use your prompts and responses to train its models or share them with model providers."],
  ["tiering", "3.2", "Risk tiering", "Classifying AI uses as low, medium, high or prohibited, with controls that scale to the tier.", "Reclassify when the use changes: new users, new country, more autonomy, new data."],
  ["controltypes", "3.3", "Preventive, detective, corrective controls", "Preventive stop problems (guardrails, access limits). Detective spot them (monitoring, logs). Corrective fix them (rollback, retraining, incident response)."],
  ["actionable", "3.3", "Actionable monitoring", "Every metric has a threshold, an alert, an owner and an agreed response.", "A problem nobody noticed for months means monitoring was missing or had no owner."],
  ["biasstages", "3.3", "Bias across the lifecycle", "Bias can enter at problem framing, data collection, labeling, feature choice, evaluation, deployment and through feedback loops."],
  ["proxy", "3.3", "Proxy variable", "A feature that stands in for a protected trait, such as postcode for ethnicity.", "Removing the protected attribute alone doesn't remove bias."],
  ["biasdrift", "3.3", "Bias drift", "A model that was fair at launch becoming unfair as the population or conditions change.", "Monitor outcomes by group over time, for example with SageMaker Clarify."],
  ["feedbackloop", "3.3", "Feedback loop bias", "The model's own decisions shape the data it's later retrained on, reinforcing its past patterns."],
  ["contentfilters", "3.3", "Content filters", "Guardrail settings that block categories of harmful content, such as hate, violence or sexual content, at a chosen strength, on prompts and responses."],
  ["indemnity", "3.3", "IP indemnity", "A provider's promise to defend customers against claims that AI output infringes intellectual property. AWS offers it for some generative AI services."],
  ["dqdegrade", "3.3", "Data quality degradation", "Incoming data getting worse, often suddenly after an upstream change: missing fields, new formats, stale feeds.", "Sudden failure after an upstream change: data quality. Slow decline: drift."],
  ["evalset", "3.3", "Evaluation set", "A fixed set of real questions with known good answers, run before launch, after each change and on a schedule."],
  ["pinning", "3.3", "Model version pinning", "Fixing which model version an application uses, so a provider update doesn't change behavior without testing."],
  ["cloudwatch", "3.3", "Amazon CloudWatch", "Collects metrics, logs and alarms for running systems, used for operational monitoring of AI applications."],

  // ---------- 1.1 course notes ----------
  ["inference-constant", "1.1", "Inference is constant, training recurs", "In production the model answers new cases all the time (inference), and is retrained on a schedule as new data arrives (training).", "Separates the cost and effort of running a model from the cost of keeping it current."],
  ["three-classify-q", "1.1", "Three questions to classify an AI claim", "1. Learns from data or follows written rules? 2. Classifies or predicts, or creates content? 3. Same input always same output (rules) or learned patterns (ML)?", "Rules = automation, predict = classical ML, create = GenAI."],
  ["data-leakage", "1.1", "Data leakage", "Training data that contains the answer, such as a churn dataset that includes the cancellation event. The model looks perfect in testing and fails in use."],
  ["five-data-defects", "1.1", "Five data defects", "Incomplete, outdated, inconsistent formats, biased samples and duplicates. Each makes the model confidently wrong in a specific way.", "When a pilot fails on production data, look upstream at the data before buying a bigger model."],
  ["train-data-tests", "1.1", "Training data keep criteria", "Relevance, recency, completeness and representativeness. Exclude leaked outcomes, unrepresentative periods and data from retired systems."],
  // ---------- 1.2 course notes ----------
  ["four-task-chars", "1.2", "Four task characteristics (rules or AI?)", "Predictability, data complexity, decision variability and cost of error. If three of four point to rules, AI adds cost without value."],
  ["vendor-three-q", "1.2", "Three questions for an AI vendor", "Which part is actually AI? What does it learn from? How does it compare with a well-designed rules system on the same task?"],
  ["agent-capabilities", "1.2", "Four agent capabilities", "Autonomy (separates an agent from a GenAI tool), tool use (separates it from a predictive model), agent-to-agent communication and orchestration.", "“GenAI generates content. Agents act.”"],
  ["supervisor-worker", "1.2", "Supervisor-worker pattern", "A supervisor agent routes each request to specialist agents (billing, returns, escalation). Errors at the routing step compound downstream.", "Ask what happens when the supervisor misclassifies, and what the recovery path is."],
  ["performance-drift", "1.2", "Performance drift", "Measured outcomes decline while inputs and model look stable. Often the first visible sign of data or concept drift."],
  ["shadow-ai-cats", "1.2", "Approved, under evaluation, blocked", "Three categories for AI tools. Approved isn’t permanent, evaluation needs a deadline, and blocking needs a documented reason plus an alternative."],
  // ---------- 1.3 course notes ----------
  ["prompt-four", "1.3", "Four prompt principles", "Clarity (one task, plain words), specificity (constraints), context (brand, audience, product, past examples) and structured output (the shape you need)."],
  ["few-shot-course", "1.3", "Few-shot prompting", "Including two or three input and output examples in the prompt so the model copies their style and structure."],
  ["cot-course", "1.3", "Chain-of-thought prompting", "Asking the model to reason step by step before answering, such as “list the three attributes that matter most, then write”."],
  ["ctx-silent", "1.3", "Context window overflow", "When input exceeds the window, the earliest text drops out silently and the output carries on as if it was never there.", "Fix upstream: summarize or send the most recent items. A bigger window costs more and doesn’t fix the prompt."],
  ["token-cost", "1.3", "Tokens and cost", "Brand names, product codes and IDs split into more tokens than common words. Both input and output tokens are billed."],
  ["rag-vs-ft", "1.3", "RAG facts, fine-tuning style", "RAG grounds answers in current company information you can update. Fine-tuning teaches a consistent voice or vocabulary and needs retraining when it changes.", "Fine-tuning on proprietary data needs security approval before a vendor commitment."],
  // ---------- 2.1 course notes ----------
  ["uc-four-tests", "2.1", "Four use-case selection tests", "Business impact, data availability, organizational readiness and strategic alignment. Hidden data problems are the usual cause of poor selection."],
  ["deterministic-cn", "2.1", "Deterministic vs probabilistic", "Deterministic problems have one right answer you can write as steps (use rules). Probabilistic problems involve patterns and uncertainty (consider AI).", "If a decision tree covers 95% of cases, build it. Use AI only if the last 5% holds the value."],
  ["three-sustain", "2.1", "Three kinds of sustainability", "Economic (cost holds at scale), data flywheel (improves with more data) and organizational (survives its creators without heroic effort)."],
  ["pause-rule", "2.1", "A pause needs a condition and a date", "Pausing an AI initiative without a named condition to restart and a deadline turns into drift. Decide on whether the case holds, not on effort spent."],
  ["parallel-running", "2.1", "Parallel running", "Running the old process and the AI side by side until the AI is consistently right. Safest and costliest transition approach.", "Fits zero-tolerance cases like bank fraud monitoring."],
  ["phased-rollout", "2.1", "Phased rollout", "Starting with one line, plant or team, with criteria to advance each phase. Limits the blast radius of a failure."],
  // ---------- 2.2 course notes ----------
  ["launch-test", "2.2", "The launch test", "“If this delivers exactly what we expect, which number changes, and what is that number today?” If you can’t answer both, you’re not ready to launch."],
  ["kpi-baseline", "2.2", "A KPI without a baseline is an opinion", "Record process, customer, operational and financial baselines before launch, and watch for other changes made at the same time."],
  ["roi-four", "2.2", "Four ROI components", "Direct savings, indirect gains, hidden ongoing costs and productivity gains. Most weak cases count only direct savings and upfront costs."],
  ["payback-formula", "2.2", "Payback period", "One-time investment ÷ (annual direct savings + annual productivity gains − annual operating costs). Count operating costs once."],
  ["leading-four", "2.2", "Four leading indicators", "Adoption, data pipeline health, sponsor engagement and accuracy trajectory. One yellow: monitor. Two yellow: investigate. Two red: escalate.", "Under 40% adoption at 3 months is a warning; under 20% at 6 months with no plan is a stop signal."],
  ["cost-controls", "2.2", "Four AI cost controls", "Right-sizing, data sampling for experiments (10–20%), retention policies (e.g. 90 days) and shared infrastructure (25–35% savings at 3+ models)."],
  // ---------- 3.1 course notes ----------
  ["rai-three-incidents", "3.1", "Three classic RAI incidents", "A recruiting tool that learned gender bias, a hospital algorithm using spending as a proxy for need, and an airline chatbot that invented a policy the airline was held to.", "Common thread: no bias testing, oversight, output checks or accountability."],
  ["rai-reinforce", "3.1", "Dimensions reinforce each other", "Fairness can’t be shown without explainability, and governance can’t be enforced without transparency."],
  ["tradeoff-steps", "3.1", "Resolving a business vs RAI tradeoff", "Surface it early, weigh and document both sides, look for a creative path, and escalate with a risk assessment if stuck.", "A documented decision beats an undocumented default."],
  ["oversight-triggers", "3.1", "When human oversight is required", "High-stakes domains, outputs that affect rights or safety, novel cases outside the training data, and low-confidence outputs."],
  ["escalation-criteria", "3.1", "Escalation criteria", "Rules set in advance that route cases to people, such as claims over $50K, filers under 18 or disputed claim types."],
  ["anchoring", "3.1", "Anchoring on AI output", "Reviewers who accept the model’s number by default give oversight in name only. Target known weak segments and check override rates."],
  // ---------- 3.2 course notes ----------
  ["four-pillars", "3.2", "Four pillars of AI governance", "Policies and standards, organizational structure, processes and technical controls.", "Policies without technical enforcement are aspirational; controls without owners are unmanageable."],
  ["hard-soft-law", "3.2", "Hard law vs soft law", "Hard law is binding with enforcement (EU AI Act, CCPA). Soft law is voluntary guidance (OECD AI Principles, NIST AI RMF)."],
  ["reg-triggers", "3.2", "Regulatory triggers", "Rules apply because of how AI is used: personal data (privacy), consequential decisions (AI-specific), credit or hiring (financial, employment), consumers, regulated sectors, cross-border data."],
  ["ml-lineage", "3.2", "SageMaker ML Lineage Tracking", "Records the chain of datasets, transformations, training jobs, model versions and endpoints so you can trace any model’s provenance."],
  ["access-vs-datasec", "3.2", "Access controls vs data security", "Access controls decide who is allowed in. Data security protects the data once they’re in. A public, unencrypted bucket fails both."],
  ["risk-tiers-score", "3.2", "Risk score tiers", "Likelihood × severity (1–25). Low 1–4, Medium 5–9, High 10–15, Critical 16–25 (escalate, fix in days)."],
  // ---------- 3.3 course notes ----------
  ["defense-depth", "3.3", "Defense in depth (AI)", "Layering controls at data ingestion, model, application and output delivery, so a failure at one layer is caught by the next."],
  ["guardrails-decouple", "3.3", "Why guardrails sit outside the model", "Bedrock Guardrails applies content filters, denied topics and PII redaction between model and user, so safety rules can change across apps without changing models."],
  ["privacy-monitor", "3.3", "Privacy monitoring trio", "GuardDuty (suspicious access, compromised credentials), KMS (encryption keys and key-use logs) and Macie (finds and classifies PII in S3)."],
  ["bias-drift-drivers", "3.3", "Four drivers of bias drift", "Data drift, feedback loops, concept drift and upstream changes. A model fair at launch can become unfair with no code change."],
  ["graceful-degradation", "3.3", "Graceful degradation", "A tiered response when data quality drops: fall back to a simpler model, alert a person or pause automated decisions, depending on severity."],
  ["drift-detect-three", "3.3", "Three model-drift checks", "Prediction distribution (fastest, no labels), input distribution such as PSI (early warning, diagnosis) and performance against ground truth (confirms harm, arrives late).", "Set thresholds by business impact, not just statistics."],
  ["ip-indemnity", "3.3", "IP indemnity", "A provider’s promise to cover certain copyright claims over AI outputs, such as AWS for some Amazon Bedrock outputs. Know the conditions."],
  // ---------- 4.1 Readiness and maturity ----------
  ["readiness", "4.1", "AI readiness assessment", "Checking whether the organization has the strategy, data, skills, technology and governance to adopt AI."],
  ["maturity", "4.1", "AI maturity", "How far along an organization is: from experimenting, to running pilots, to operating AI at scale and transforming the business."],
  ["caf", "4.1", "AWS Cloud Adoption Framework for AI (CAF-AI)", "AWS guidance for AI adoption organized into six perspectives: business, people, governance, platform, security and operations.", "Business, people and governance are the business side. Platform, security and operations are the technical side."],
  ["gaps", "4.1", "Capability gap", "The difference between the capabilities a use case needs and what the organization has today."],

  ["six-ready", "4.1", "Six readiness dimensions", "Leadership alignment, data quality, culture, technical infrastructure, governance and financial readiness.", "Culture touches all the others and is the one most often skipped."],
  ["blocking-gap", "4.1", "Blocking gap vs enabling gap", "A blocking gap has no workaround and stops everything after it. An enabling gap slows progress but can be worked on in parallel.", "Fix the blocker first, even if it costs the most."],
  ["mat-four", "4.1", "Four AI maturity stages", "Envision, Experiment, Launch, Scale. Classify each initiative by evidence, not by announcements.", "One pilot and nothing in production = Experiment."],
  ["mat-mistakes", "4.1", "Typical mistake at each maturity stage", "Envision: jump to a pilot. Experiment: scale one success. Launch: treat production as a bigger pilot. Scale: assume it transfers to every unit."],
  ["gap-four", "4.1", "Four capability gap dimensions", "People, process, technology and governance. Trace the symptom to one of these before spending.", "AI output nobody acts on = process gap."],
  ["prereq-first", "4.1", "Prerequisite sequencing", "Fund the gap that unlocks the others first. Governance runs in parallel.", "Training people before the tools can run means paying for training twice."],
  ["five-vs", "4.1", "AWS Five V’s", "Value, visualize, validate, verify, venture: a sequence for taking AI from idea to production."],
  ["cfo-framing", "4.1", "Three ways to frame AI for a CFO", "Payback period, risk of not investing and opportunity cost of waiting. Use all three together."],

  // ---------- 4.2 Data and infrastructure ----------
  ["datastrategy", "4.2", "Data strategy", "How the company collects, stores, governs and shares data so it's usable for analytics and AI."],
  ["datagov", "4.2", "Data governance", "Rules for data ownership, quality, access, privacy and lifecycle."],
  ["datalake", "4.2", "Data lake", "A central store for structured and unstructured data at any scale, often on Amazon S3."],
  ["silo", "4.2", "Data silo", "Data locked in one team's system where others can't find or use it.", "Silos are a top blocker for scaling AI."],
  ["mlops", "4.2", "MLOps", "Practices and tooling to deploy, monitor and update ML models reliably, like DevOps for models."],
  ["managed", "4.2", "Managed vs self-managed", "Managed services (Bedrock, SageMaker AI) handle infrastructure for you. Self-managed gives control but needs more skills and effort.", "Limited ML staff? Managed services."],

  ["data-three", "4.2", "Three dimensions of data readiness", "Quality (inside one system), accessibility (reachable and traceable within the rules) and integration (joined across systems).", "“Clean” is usually only a quality claim. Clean isn’t the same as ready."],
  ["data-lineage", "4.2", "Data lineage", "Being able to trace a figure back to its source. Needed to debug wrong output and to satisfy auditors."],
  ["data-residency", "4.2", "Data residency", "Rules that keep data within a country or region. They can limit where an AI workload may run."],
  ["latency-gap", "4.2", "Data latency", "The time data takes to get from source to model. Accurate data that arrives too late still fails a real-time use case."],
  ["ds-order", "4.2", "Order for a data strategy", "Name an owner, then define governance, then set up the sharing framework.", "If two people say they own the data, no one does."],
  ["data-contract", "4.2", "Data contract", "An agreement between data producers and users on format, quality, freshness and notice of changes."],
  ["infra-three", "4.2", "Three infrastructure pillars for AI", "Compute, data pipeline and security posture. Test each at production volume, not pilot volume."],
  ["stale-pred", "4.2", "Stale predictions", "When a pipeline can’t keep up, the model predicts from old data that still looks valid. A load test before launch catches it."],

  // ---------- 4.3 Change and workforce ----------
  ["change", "4.3", "Change management", "Helping people adopt new ways of working: communication, training, support and clear reasons why.", "Low adoption of a working tool is a change management problem."],
  ["literacy", "4.3", "AI literacy", "A basic understanding across the workforce of what AI can and can't do and how to use it safely."],
  ["upskill", "4.3", "Upskilling and reskilling", "Upskilling improves skills for a current role. Reskilling trains people for a different role."],
  ["coe", "4.3", "AI Center of Excellence (CoE)", "A central team that sets standards, shares best practices and helps business units deliver AI."],
  ["opmodel", "4.3", "AI operating model", "How AI work is organized: centralized, decentralized, or hub-and-spoke (a central team supporting embedded teams)."],
  ["champions", "4.3", "AI champions", "Enthusiastic staff in each team who model good AI use and help colleagues adopt it."],

  ["active-sponsor", "4.3", "Active sponsorship", "Public commitment, protected resources and removing barriers. An announcement alone isn’t sponsorship."],
  ["champ-charter", "4.3", "What an AI champion needs", "A charter, budget rights and direct escalation to the sponsor. Credibility without authority can persuade but not unblock."],
  ["stl", "4.3", "Single-threaded leader", "One leader focused on one initiative, with decision rights and sole accountability for the result."],
  ["acct-control", "4.3", "Accountability needs control", "Don’t hold a team accountable for results it can’t influence, such as data scientists for plant adoption."],
  ["barrier-risk", "4.3", "Barrier: risk aversion", "“We can’t afford to fail.” Respond with small safe-to-fail experiments and an agreed failure budget."],
  ["barrier-resist", "4.3", "Barrier: resistance to change", "“The old way works”, or saying yes and doing nothing. Respond by involving people in the design."],
  ["barrier-fear", "4.3", "Barrier: fear of failure", "One bad experiment and nobody tries again. Respond by redefining success as learning."],
  ["barrier-incent", "4.3", "Barrier: misaligned incentives", "Targets punish people for adopting AI. Reward adoption and relax the old targets during the transition.", "More training won’t fix this."],
  ["tasks-not-jobs", "4.3", "AI replaces tasks, not jobs", "Break a role into tasks and decide which go to AI, which stay human and which are shared."],
  ["training-landed", "4.3", "Training happened vs training landed", "Completion measures activity. Changed decisions and behavior show capability."],

  // ---------- 4.4 Scaling pilots ----------
  ["purgatory", "4.4", "Pilot purgatory", "When AI pilots succeed but never reach production or scale.", "Common causes: no business owner, no production plan, unclear value, missing data or MLOps."],
  ["scaling", "4.4", "Scaling criteria", "Evidence needed before scaling: measured value against the baseline, acceptable risk, an owner, budget and an operating plan."],
  ["reuse", "4.4", "Reusable AI platform", "Shared components (data pipelines, guardrails, prompts, evaluation) that new use cases can reuse to go faster and stay consistent."],
  ["mvp", "4.4", "Minimum viable product (MVP)", "The smallest version that delivers real value to users and lets you learn from real use."],
  ["qw-three", "4.4", "Three tests for a quick win", "Visibility, value and scalability. A win that leaves nothing reusable is a dead end."],
  ["cost-spike", "4.4", "AI cost curve when scaling", "Low in the pilot, a spike while scaling, then steady state below the pilot’s cost per outcome.", "Explains why a $50K pilot becomes $800K, not $150K, for three departments."],
  ["coe-models", "4.4", "Three CoE models", "Centralized (early maturity), federated (mature, varied needs) and hybrid (most enterprises at scale).", "In a hybrid CoE, set up the shared platform first."],
  ["lead-scale", "4.4", "Leading metrics when scaling", "Adoption, cost per unit, data quality trend, model drift and time to value per deployment."],
  ["adopt-acc", "4.4", "High adoption, falling accuracy", "More dangerous than low adoption, because people act on bad output without knowing. Read the two together."],
  ["three-bridges", "4.4", "Three bridges from pilot to production", "Readiness checklist (governance), embedded rotation (operations) and load testing (pipeline)."],
  ["embed-rotation", "4.4", "Embedded rotation", "Operations staff help run the AI system during the late pilot, so they have already operated it before they take over."],
  ["circuit-breaker", "4.4", "Circuit breaker (AI rollout)", "An automatic pause when a leading indicator passes a set limit."],
  ["local-calib", "4.4", "Local calibration", "One central model tuned with each region’s own data. Try it before building separate models for each region."],
];

// ---------- flashcard page ----------
function initFlashcards() {
  const app = document.querySelector("#fc");
  if (!app) return;
  const $ = s => app.querySelector(s);
  const status = id => store.get("card:" + id);
  const setStatus = (id, v) => v ? store.set("card:" + id, v) : store.del("card:" + id);
  const domainOf = c => c[1][0];
  const LESSON_TITLES = Object.fromEntries(NAV.filter(n => /^\d\.\d$/.test(n.id)).map(n => [n.id, n.title]));

  const deckSel = $("#fc-deck"), showSel = $("#fc-show"), flipBtn = $("#fc-dir");
  const stack = $("#fc-stack");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const EASE = "cubic-bezier(.2,.8,.2,1)";
  const anim = (el, frames, ms, opts = {}) => calm.matches || !el.animate ? null : el.animate(frames, { duration: ms, easing: EASE, ...opts });
  let card = null;      // the card on top of the stack
  let round = {};       // id -> mark given since this deck was started
  let reverse = store.get("fc:reverse", false);
  let order = [], pos = 0;

  // Fill the lesson options for the deck menu.
  for (const d of ["1", "2", "3", "4"]) {
    const g = deckSel.querySelector(`optgroup[data-d="${d}"]`);
    [...new Set(CARDS.filter(c => domainOf(c) === d).map(c => c[1]))].forEach(l => {
      const o = document.createElement("option"); o.value = "l" + l; o.textContent = `${l} ${LESSON_TITLES[l] || ""}`; g.appendChild(o);
    });
  }
  const params = new URLSearchParams(location.search);
  const hasDeck = v => v && [...deckSel.options].some(o => o.value === v);
  if (hasDeck(store.get("fc:deck"))) deckSel.value = store.get("fc:deck");
  if (params.get("deck") && deckSel.querySelector(`option[value="${params.get("deck")}"]`)) deckSel.value = params.get("deck");

  const inDeck = c => {
    const v = deckSel.value;
    if (v === "all") return true;
    if (v.startsWith("d")) return domainOf(c) === v.slice(1);
    return c[1] === v.slice(1);
  };
  const matchesShow = c => {
    const s = status(c[0]), v = showSel.value;
    return v === "all" || (v === "learning" && s === "learning") || (v === "new" && !s) || (v === "notknown" && s !== "known");
  };

  // remember the place in each deck, so you can leave and pick it up again
  function savePlace() {
    const all = store.get("fc:place", {});
    if (pos > 0 && pos < order.length) all[deckSel.value] = { ids: order.map(c => c[0]), pos, show: showSel.value, round };
    else delete all[deckSel.value];
    store.set("fc:place", all); store.set("fc:deck", deckSel.value);
  }
  function resume() {
    const p = store.get("fc:place", {})[deckSel.value];
    const byId = p && new Map(CARDS.map(c => [c[0], c])), cards = p ? p.ids.map(i => byId.get(i)) : [];
    if (!p || cards.some(c => !c) || !cards[p.pos]) return build(false);
    showSel.value = p.show; order = cards; pos = p.pos; round = p.round || {};
    trail(); render("deal"); stats();
  }
  function build(shuffle) {
    order = CARDS.filter(c => inDeck(c) && matchesShow(c));
    if (shuffle) for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    pos = 0; round = {}; trail(); render("deal"); stats();
  }

  function stats() {
    const deck = CARDS.filter(inDeck);
    const known = deck.filter(c => status(c[0]) === "known").length, learning = deck.filter(c => status(c[0]) === "learning").length;
    $("#fc-stats").textContent = `${known} known · ${learning} still learning · ${deck.length - known - learning} not seen, out of ${deck.length}`;
    Focus.update({ title: deckSel.selectedOptions[0].textContent, text: `${known} of ${deck.length} known`, pct: known / deck.length * 100 });
  }

  function face(c, side) {
    const [, lesson, term, def, tip] = c;
    const meta = `<div class="fc-meta">${lesson} ${esc(LESSON_TITLES[lesson] || "")}</div>`;
    const pic = iconFor(term);
    const termHtml = `${pic ? icon(pic, "ic-c") : ""}<div class="fc-term">${esc(term)}</div>`;
    const defHtml = `<div class="fc-def">${esc(def)}</div>${tip ? `<div class="fc-tip"><b>On the exam.</b> ${esc(tip)}</div>` : ""}`;
    const showTerm = (side === "front") !== reverse;
    return meta + (showTerm ? termHtml : defHtml) + (side === "front" ? `<div class="fc-hint">Click or press Space to flip</div>` : "");
  }

  // One tick per card in this round, colored by its mark.
  function trail() {
    $("#fc-trail").innerHTML = order.map(() => "<i></i>").join("");
    $("#fc-trail").classList.toggle("dense", order.length > 60);
    order.forEach((_, i) => tick(i));
  }
  function tick(i) {
    const el = $("#fc-trail").children[i];
    if (el) el.className = (order[i] && status(order[i][0]) || "") + (i === pos ? " now" : "");
  }

  function makeCard(c) {
    const el = document.createElement("button");
    el.type = "button"; el.className = "fc-card";
    el.innerHTML = `<span class="fc-tilt"><span class="fc-inner">
        <span class="fc-face fc-front">${face(c, "front")}</span><span class="fc-face fc-back" aria-hidden="true">${face(c, "back")}</span>
      </span></span>
      <span class="fc-stamp known" aria-hidden="true">Got it</span><span class="fc-stamp learning" aria-hidden="true">Still learning</span>`;
    wireCard(el); watchIcons(el);
    return el;
  }

  // enter: "deal" (new deck), "next" (rises from the stack), "known" / "learning" / "skip" (comes back from that side)
  function render(enter) {
    const done = pos >= order.length, hadFocus = card && card === document.activeElement;
    card?.remove(); card = null;
    $("#fc-stage").hidden = done; $("#fc-done").hidden = !done;
    savePlace();
    if (done) return finish();
    const c = order[pos], left = order.length - pos - 1;
    card = makeCard(c);
    stack.appendChild(card);
    if (hadFocus) card.focus({ preventScroll: true });
    stack.querySelector(".g1").hidden = left < 1; stack.querySelector(".g2").hidden = left < 2;
    if (enter === "next") {
      anim(card, [{ transform: "translateY(12px) scale(.965)" }, { transform: "none" }], 340);
      anim(stack.querySelector(".g1"), [{ transform: "translateY(24px) scale(.93)" }, {}], 340);
      anim(stack.querySelector(".g2"), [{ opacity: 0, transform: "translateY(30px) scale(.9)" }, {}], 340);
    } else if (enter === "deal") {
      [stack.querySelector(".g2"), stack.querySelector(".g1"), card].forEach((el, i) =>
        anim(el, [{ opacity: 0, transform: `translateY(-46px) rotate(${[-3, 3, -1.5][i]}deg)` }, {}], 460, { delay: i * 80, fill: "backwards" }));
    } else if (enter) {
      const side = enter === "known" ? 1 : -1;
      anim(card, [{ opacity: 0, transform: `translateX(${side * 70}%) rotate(${side * 10}deg)` }, { opacity: 1, transform: "none" }], 380);
    }
    const s = status(c[0]), run = streak();
    $("#fc-pos").textContent = `Card ${pos + 1} of ${order.length}` + (run >= 3 ? ` · ${run} in a row` : s ? ` · marked ${s === "known" ? "known" : "still learning"}` : "");
    $("#fc-prev").disabled = pos === 0;
    counts();
  }

  // the next lesson after a lesson deck, the next domain after a domain deck
  function nextDeck() {
    const same = [...deckSel.options].filter(o => o.value[0] === deckSel.value[0] && o.value !== "all");
    return same[same.findIndex(o => o.value === deckSel.value) + 1] || null;
  }
  function streak() {
    let n = 0;
    for (let i = pos - 1; i >= 0 && round[order[i][0]] === "known"; i--) n++;
    return n;
  }
  function counts() {
    const v = Object.values(round);
    $("#fc-n-known").textContent = v.filter(x => x === "known").length;
    $("#fc-n-learning").textContent = v.filter(x => x === "learning").length;
  }

  function finish() {
    const deck = CARDS.filter(inDeck), learning = deck.filter(c => status(c[0]) === "learning").length;
    const known = deck.filter(c => status(c[0]) === "known").length, pct = Math.round(known / deck.length * 100);
    const marked = Object.values(round), got = marked.filter(x => x === "known").length;
    $("#fc-done-title").textContent = !order.length ? "Nothing to show" : learning || known < deck.length ? "Round finished" : "You know this whole deck";
    $("#fc-done-text").textContent = order.length
      ? `${marked.length ? `You got ${got} of ${marked.length} this time. ` : ""}You know ${known} of the ${deck.length} cards in this deck.${learning ? ` ${learning} still ${learning === 1 ? "needs" : "need"} work.` : ""}`
      : "No cards match. Try another deck or show all cards.";
    $("#fc-again").hidden = !learning;
    const nd = nextDeck(); $("#fc-next-deck").hidden = !nd; if (nd) $("#fc-next-deck").textContent = `Next deck: ${nd.textContent}`;
    const ring = $("#fc-ring-v"), num = $("#fc-ring-n");
    ring.style.strokeDasharray = `${pct} 100`;
    num.textContent = pct + "%";
    if (calm.matches || !order.length) return;
    anim(ring, [{ strokeDasharray: "0 100" }, { strokeDasharray: `${pct} 100` }], 900);
    const t0 = performance.now();
    (function step(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / 900));
      num.textContent = Math.round(pct * (1 - Math.pow(1 - k, 3))) + "%";
      if (k < 1) requestAnimationFrame(step);
    })(t0);
    if (marked.length >= 5 && got / marked.length >= .8) confetti($("#fc-done"));
  }

  // Send the top card off to one side. It keeps animating while the next card is already usable.
  function throwOff(dir) {
    if (!card || calm.matches || !card.animate) return;
    const old = card, from = getComputedStyle(old).transform;
    const ghost = old.cloneNode(true);
    ghost.classList.add("leaving"); ghost.tabIndex = -1; ghost.setAttribute("aria-hidden", "true");
    ghost.style.transform = "";
    if (dir) ghost.querySelector(dir > 0 ? ".fc-stamp.known" : ".fc-stamp.learning").style.opacity = 1;
    stack.appendChild(ghost);
    ghost.animate([
      { transform: from === "none" ? "translate(0,0)" : from, opacity: 1 },
      { transform: dir ? `translate(${dir * 115}%, 20px) rotate(${dir * 16}deg)` : "translate(0,-60px) scale(.96)", opacity: 0 },
    ], { duration: dir ? 430 : 260, easing: "cubic-bezier(.4,0,.7,.4)" }).onfinish = () => ghost.remove();
  }

  const flip = () => {
    if (!card) return;
    const on = card.classList.toggle("flipped");
    card.querySelector(".fc-front").setAttribute("aria-hidden", on);
    card.querySelector(".fc-back").setAttribute("aria-hidden", !on);
    anim(card.querySelector(".fc-tilt"), [{ scale: 1 }, { scale: 1.035 }, { scale: 1 }], 520);
  };
  const mark = v => {
    if (pos >= order.length) return;
    const i = pos, id = order[i][0];
    setStatus(id, v); round[id] = v;
    throwOff(v === "known" ? 1 : -1);
    pos++; tick(i); tick(pos);
    render("next"); stats(); list();
    if (pos < order.length) anim($(v === "known" ? "#fc-n-known" : "#fc-n-learning"), [{ transform: "scale(1)" }, { transform: "scale(1.5)" }, { transform: "scale(1)" }], 380);
  };
  const move = d => {
    const to = Math.max(0, Math.min(order.length, pos + d));
    if (to === pos) return;
    const i = pos;
    if (d > 0) throwOff(0);
    pos = to; tick(i); tick(pos);
    render(d > 0 ? "next" : round[order[pos][0]] || "skip");
  };

  // Drag to mark, tilt towards the pointer, click to flip.
  function wireCard(el) {
    const tilt = el.querySelector(".fc-tilt"), yes = el.querySelector(".fc-stamp.known"), no = el.querySelector(".fc-stamp.learning");
    let x0 = null, dx = 0, moved = false;
    el.addEventListener("pointerdown", e => { if (e.button) return; x0 = e.clientX; dx = 0; moved = false; });
    el.addEventListener("pointermove", e => {
      if (x0 === null) {
        if (e.pointerType !== "mouse" || calm.matches) return;
        const r = el.getBoundingClientRect();
        tilt.style.transform = `rotateX(${(.5 - (e.clientY - r.top) / r.height) * 5}deg) rotateY(${((e.clientX - r.left) / r.width - .5) * 6}deg)`;
        return;
      }
      dx = e.clientX - x0;
      if (!moved && Math.abs(dx) > 6) { moved = true; try { el.setPointerCapture(e.pointerId); } catch {} el.classList.add("dragging"); tilt.style.transform = ""; }
      if (!moved) return;
      el.style.transform = `translateX(${dx}px) rotate(${dx / 28}deg)`;
      const k = Math.min(1, Math.abs(dx) / 110);
      yes.style.opacity = dx > 0 ? k : 0; no.style.opacity = dx < 0 ? k : 0;
    });
    const end = ok => {
      if (x0 === null) return;
      x0 = null; el.classList.remove("dragging");
      if (!moved) return;
      if (ok && Math.abs(dx) > 110) return mark(dx > 0 ? "known" : "learning");
      const from = el.style.transform; el.style.transform = ""; yes.style.opacity = no.style.opacity = 0;
      anim(el, [{ transform: from }, { transform: "none" }], 320);
    };
    el.addEventListener("pointerup", () => end(true));
    el.addEventListener("pointercancel", () => end(false));
    el.addEventListener("pointerleave", () => { tilt.style.transform = ""; if (!moved) x0 = null; });
    el.addEventListener("click", () => { if (moved) { moved = false; return; } flip(); });
  }

  $("#fc-known").onclick = () => mark("known");
  $("#fc-learning").onclick = () => mark("learning");
  $("#fc-prev").onclick = () => move(-1);
  $("#fc-skip").onclick = () => move(1);
  $("#fc-shuffle").onclick = () => build(true);
  $("#fc-restart").onclick = () => build(false);
  $("#fc-again").onclick = () => { showSel.value = "learning"; build(true); };
  $("#fc-over").onclick = () => build(false);
  $("#fc-next-deck").onclick = () => { deckSel.value = nextDeck().value; showSel.value = "all"; resume(); };
  deckSel.onchange = () => { showSel.value = "all"; resume(); };
  showSel.onchange = () => build(false);
  const dirLabel = () => flipBtn.textContent = reverse ? "Show the term first" : "Show the definition first";
  flipBtn.onclick = () => { reverse = !reverse; store.set("fc:reverse", reverse); dirLabel(); render("deal"); };
  $("#fc-reset").onclick = () => {
    if (!confirm("Clear known and still-learning marks for every card?")) return;
    CARDS.forEach(c => setStatus(c[0], null)); store.del("fc:place"); build(false); list();
  };
  document.addEventListener("keydown", e => {
    const t = e.target instanceof Element ? e.target : document.body;
    if (t.closest("input, select, textarea, a") || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === " " || e.key === "Enter") {
      if (t.closest("button")) return; // a focused button handles its own Space/Enter
      e.preventDefault(); flip();
    }
    else if (e.key === "ArrowRight") move(1);
    else if (e.key === "ArrowLeft") move(-1);
    else if (e.key === "1") mark("learning");
    else if (e.key === "2") mark("known");
  });

  // Searchable glossary of every term.
  const search = document.querySelector("#gl-search"), out = document.querySelector("#gl-list");
  function list() {
    const q = (search.value || "").trim().toLowerCase();
    let html = "", count = 0;
    for (const d of ["1", "2", "3", "4"]) {
      const rows = CARDS.filter(c => domainOf(c) === d && (!q || (c[2] + " " + c[3]).toLowerCase().includes(q)));
      if (!rows.length) continue;
      count += rows.length;
      html += `<h3>${esc(document.querySelector(`#fc-deck option[value="d${d}"]`).textContent)}</h3><dl class="defs gl">` + rows.map(c => {
        const s = status(c[0]);
        const mark = s === "known" ? `<span class="gl-mark known">Known</span>` : s === "learning" ? `<span class="gl-mark learning">Still learning</span>` : "";
        return `<dt>${esc(c[2])}${mark}</dt><dd>${esc(c[3])}</dd>`;
      }).join("") + "</dl>";
    }
    out.innerHTML = html || `<p class="muted">No terms match “${esc(q)}”.</p>`;
    document.querySelector("#gl-count").textContent = `${count} term${count === 1 ? "" : "s"}`;
  }
  search.addEventListener("input", list);

  $(".fc-head").append(Focus.button("Full screen", "btn"));
  Focus.setup({ enter: () => card?.focus({ preventScroll: true }) });
  dirLabel(); resume(); list();
}
initFlashcards();
