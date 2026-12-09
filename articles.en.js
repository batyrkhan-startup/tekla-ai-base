// English texts of the articles in articles.js, by id. The app overlays them when the language is en.
window.ARTICLES_EN = {
'leaks': {
  pain: "You work more than before, but it doesn't bring in more money",
  title: '5 places where a business loses money on routine',
  lead: "Leaks that don't show up in reports. And which agent plugs each one.",
  body: `
<p>In a small business, money rarely disappears loudly. It leaks a little every day, wherever the work is done by a tired person.</p>
<h3>1. Slow replies</h3>
<p>A client wrote in the evening and got an answer in the morning. By then they had written to three other companies and bought from the first one that replied.</p>
<p>Fixed by: <button class="inl" data-agent="seller">seller in WhatsApp / Telegram →</button></p>
<h3>2. Forgotten clients</h3>
<p>A deal stalled because the manager never followed up. A client bought once and vanished because nobody reminded them you exist.</p>
<p>Fixed by: <button class="inl" data-agent="followup">deal follow-up →</button> <button class="inl" data-agent="reactivate">customer base reactivator →</button></p>
<h3>3. The owner's paperwork</h3>
<p>Proposals, contracts, reports. An hour each, and all of it in the evening when you have no energy left.</p>
<p>Fixed in 15 minutes by: <button class="inl" data-agent="kp">proposal generator →</button> <button class="inl" data-agent="contract">contract check →</button></p>
<h3>4. Unclear numbers</h3>
<p>You have the bank statement, but where the money goes is unclear. Forgotten subscriptions and extra costs get charged for months.</p>
<p>Fixed by: <button class="inl" data-agent="bank">bank statement review →</button></p>
<h3>5. Everything depends on one person</h3>
<p>An employee left and the process stopped, because it all lived in their head.</p>
<p>Fixed by: <button class="inl" data-agent="salesdept">digital sales team →</button></p>
<div class="note">Start with the leak that hurts most. Three agents from this article can be built in an evening without code: the recipes are inside, free.</div>`
},
'what-is-agent': {
  pain: 'Everyone talks about AI agents, but nobody really explains what they are',
  title: 'What an AI agent is, in plain words',
  lead: 'How an agent differs from an ordinary chatbot, and why everyone is talking about it.',
  body: `
<p>An ordinary AI chat answers a question. You ask, it answers, and then it's your move again.</p>
<p>An <b>AI agent</b> gets not a question but a <b>goal</b>. And it decides on its own which steps to take to reach it.</p>
<h3>Example</h3>
<p>Chat: "Write a reply to a client asking about delivery."</p>
<p>Agent: "Answer clients in WhatsApp. If they ask about delivery, check the order status in the spreadsheet and give the date."</p>
<p>In the second case the agent reads the message, goes to the spreadsheet and writes the reply by itself. The person only set the rules.</p>
<h3>What every agent is made of</h3>
<ul>
<li><b>Brain</b>: a language model (ChatGPT, Claude, Gemini and others). It understands text and decides what to do.</li>
<li><b>Instruction</b>: who it is, what its goal is and what it must not do.</li>
<li><b>Tools</b>: what it can use: a spreadsheet, email, CRM, search, calendar.</li>
<li><b>Memory</b>: what it knows about your business and past conversations.</li>
</ul>
<h3>How it works</h3>
<p>An agent runs in a simple loop: <b>look → think → take a step → check the result</b>. Over and over, until the goal is reached or it hits the rule "ask a human".</p>
<div class="note">The key point: an agent is not magic but an employee with a clear instruction and access to the right tools. The clearer the instruction, the better it works.</div>`
},
'agent-vs-automation': {
  pain: "You're afraid to spend money on AI where a simple spreadsheet would do",
  title: 'Agent or ordinary automation: which to choose',
  lead: 'Not every task needs AI. Sometimes a simple workflow is enough.',
  body: `
<p>There are two kinds of automation, and people often mix them up.</p>
<h3>1. Workflow (no AI)</h3>
<p>It follows a fixed rule: "when a lead comes from the website, add a row to the spreadsheet and send an email". The same thing every time.</p>
<p>Pros: cheap, fast, makes no mistakes. Con: it doesn't understand meaning. If a lead arrives in an unusual form, the workflow breaks.</p>
<h3>2. Agent (with AI)</h3>
<p>It understands meaning. It can read a messily written email, understand that the client wants to return an item, and start the right process.</p>
<p>Pros: it copes with "live" tasks. Cons: it costs more and sometimes makes mistakes, so it needs oversight.</p>
<h3>A simple rule</h3>
<ul>
<li>The data always comes in one format and the decision is obvious → <b>workflow</b>.</li>
<li>You need to understand text, choose an option, write a reply → <b>agent</b>.</li>
</ul>
<p>The best systems combine both: the workflow handles the routine, and the agent steps in where some "thinking" is needed.</p>
<div class="note">In my window business I automated 90% of operations. My advice from that experience: first see what a simple workflow can handle, and only then bring in AI.</div>`
},
'first-task': {
  pain: 'You want to automate everything at once, and in the end nothing gets done',
  title: 'How to choose the first task for an agent',
  lead: 'Four questions that save weeks. And a list of good tasks to start with.',
  body: `
<p>The most common beginner mistake is to start with a big task like "the agent will run the whole sales team". Start small.</p>
<h3>Four questions to ask about a task</h3>
<ul>
<li><b>Frequent?</b> The task repeats every day or every week.</li>
<li><b>Clear?</b> You can explain it to a new employee in 10 minutes.</li>
<li><b>Time-consuming?</b> It takes hours, not minutes.</li>
<li><b>Safe to get wrong?</b> If the agent makes a mistake, you can calmly fix it.</li>
</ul>
<p>Four "yes" answers make a great candidate.</p>
<h3>Good first tasks</h3>
<ul>
<li>Sorting incoming inquiries into categories.</li>
<li>Drafting replies to frequent client questions.</li>
<li>Putting together a weekly report from several spreadsheets.</li>
<li>Summarising long documents and calls.</li>
</ul>
<h3>Bad first tasks</h3>
<ul>
<li>Anything involving money and payments.</li>
<li>Replies to clients without a human check.</li>
<li>Tasks you can't explain in words yourself.</li>
</ul>
<div class="note">As a startup tracker I saw the same thing hundreds of times: the winner is not the one who builds something big, but the one who quickly tests something small.</div>`
},
'prompt-role': {
  pain: 'You tried ChatGPT, but the answers come out generic and useless',
  title: 'An instruction for an agent: 6 parts',
  lead: 'What a good instruction is made of, and why "be helpful" does not work.',
  body: `
<p>An agent knows exactly as much as you wrote for it. A good instruction looks like a job description for a new employee.</p>
<h3>Six parts</h3>
<ul>
<li><b>Role.</b> Who it is. "You are a support manager for an online store."</li>
<li><b>Goal.</b> What counts as good work. "The client gets an accurate answer in one message."</li>
<li><b>Context.</b> What it needs to know: prices, delivery times, return rules.</li>
<li><b>Tools.</b> What to use and when. "Check the order status in the spreadsheet."</li>
<li><b>Limits.</b> What it must not do. "Don't promise discounts. Don't give dates that aren't in the spreadsheet."</li>
<li><b>Format.</b> How to answer. "Briefly, politely, no emojis, 3 sentences at most."</li>
</ul>
<h3>Why vague instructions don't work</h3>
<p>"Be polite and help clients" makes the agent improvise. It fills the gaps with guesses. Specifics remove the guesses.</p>
<p>A ready-made template is in the "Templates" section: copy it and fill in your own details.</p>
<div class="note">A test: give the instruction to a real person. If they still have questions, so does the agent.</div>`
},
'tools-api': {
  pain: 'You hear "API" and think you can\'t do without a programmer',
  title: 'Tools and APIs without programming',
  lead: 'How an agent "presses buttons" in your tools.',
  body: `
<p>On its own, a language model can only write text. To make it <b>do</b> something, you give it tools.</p>
<h3>What an API is</h3>
<p>An API is a "window" through which one program talks to another. Google Sheets, amoCRM, Telegram and email all have such windows.</p>
<p>Through them an agent can read a row in a spreadsheet, create a deal in a CRM or send a message.</p>
<h3>How an agent uses a tool</h3>
<ul>
<li>You describe the tool: "find an order by number, input: order number".</li>
<li>Reading the client's message, the agent decides: "I need the status of order 1542".</li>
<li>The system calls the tool and returns the answer to the agent.</li>
<li>The agent replies to the client with accurate data.</li>
</ul>
<h3>It works without code too</h3>
<p>Builders like n8n, Make and Zapier already have ready-made blocks for AI agents and hundreds of connections to services. You connect blocks with the mouse instead of writing code.</p>
<div class="note">Start with one tool. An agent with three tools gets confused less often than one with twenty.</div>`
},
'team': {
  pain: 'One agent gets confused when you pile everything on it',
  title: 'A team of agents and an orchestrator',
  lead: 'When one agent is not enough, and how to split the roles.',
  body: `
<p>One agent that "does everything" works worse than several narrow ones. Just like with people.</p>
<h3>How it works</h3>
<p>The <b>orchestrator</b> is the main agent. It receives a task, splits it into parts and hands them out to the others.</p>
<p>For example, the task "launch an ad campaign":</p>
<ul>
<li>The <b>analyst</b> studies the audience and its pains.</li>
<li>The <b>copywriter</b> writes texts for each segment.</li>
<li>The <b>designer</b> prepares ideas for the creatives.</li>
<li>The <b>orchestrator</b> puts the result together and hands it to a person for review.</li>
</ul>
<h3>When you don't need a team</h3>
<p>If the task fits in a one-page instruction, one agent is enough. A team adds complexity and cost.</p>
<div class="note">The order is: first one agent does one task well. Then you add a second. Never the other way round.</div>`
},
'safety': {
  pain: "You're afraid to let AI near clients and money",
  title: 'Safety: what not to give an agent',
  lead: 'Five rules so the agent does no harm.',
  body: `
<p>An agent acts quickly and confidently. Even when it's wrong. That's why we set the limits in advance.</p>
<h3>Five rules</h3>
<ul>
<li><b>Minimum access.</b> If it needs to read a spreadsheet, give it read-only access, not editing.</li>
<li><b>Money only through a person.</b> The agent prepares payments, refunds and discounts; a person approves them.</li>
<li><b>Drafts, not sending.</b> At the start the agent writes drafts and you press "send". Trust grows gradually.</li>
<li><b>Don't trust other people's text.</b> A client's email or a web page may contain "commands" for the agent. The agent must treat them as data, not as orders.</li>
<li><b>Action log.</b> Everything the agent does is recorded. If something goes wrong, you'll find the cause.</li>
</ul>
<h3>Personal data</h3>
<p>Before giving client data to any AI service, check its data storage terms and the laws of your country.</p>
<div class="note">A good question before launch: "What is the worst this agent could do with these permissions?" If the answer is scary, cut the permissions.</div>`
},
'economy': {
  pain: "It's unclear whether an agent will pay off or is just another toy",
  title: 'How to tell whether an agent will pay off',
  lead: 'A simple formula instead of "wow". A product manager\'s approach.',
  body: `
<p>An agent is an investment. We assess it the same way as any other purchase for the business.</p>
<h3>The formula</h3>
<p><b>Value per month</b> = hours saved × cost of an employee's hour.</p>
<p><b>Cost per month</b> = service subscriptions + model fees + time spent on maintenance.</p>
<p>If the value is greater than the cost, the agent pays off.</p>
<h3>Example</h3>
<ul>
<li>A manager spends 2 hours a day answering standard questions.</li>
<li>The agent handles half: 1 hour a day saved, about 22 hours a month.</li>
<li>Say a manager's hour costs 3,000 ₸ → about 66,000 ₸ of value per month.</li>
<li>Say the services and the model cost 25,000 ₸ → the agent pays off.</li>
</ul>
<p>The numbers in the example are made up. Use your own.</p>
<h3>What else to consider</h3>
<ul>
<li>Response speed: the client gets an answer at night, not in the morning.</li>
<li>The cost of a mistake: how much one wrong answer costs.</li>
<li>Launch time: in the first weeks the agent needs its instruction "fine-tuned".</li>
</ul>
<div class="note">If you can't calculate the value, the task is most likely too vague. Go back to the article about the first task.</div>`
},
'start-plan': {
  pain: "You've read ten articles, and there's still no first agent",
  title: 'A plan for the first week',
  lead: 'Seven steps from zero to your first working agent.',
  body: `
<ul>
<li><b>Day 1.</b> Write down 10 recurring tasks. Mark the one that passed the four questions from the article about the first task.</li>
<li><b>Day 2.</b> Describe the task in words, as if for a new employee. This is your future instruction.</li>
<li><b>Day 3.</b> Collect 10–20 real examples: emails, inquiries, questions. You'll test the agent on them.</li>
<li><b>Day 4.</b> Build the agent right in a chat with Claude, with no connections. Ready-made recipes are in the agent menu. Run the examples through it.</li>
<li><b>Day 5.</b> Fix the instruction where the agent made mistakes. Run the examples again.</li>
<li><b>Day 6.</b> Connect one tool: a spreadsheet or a messenger. Drafts-only mode.</li>
<li><b>Day 7.</b> Work out how much time you saved. Decide what to automate next.</li>
</ul>
<div class="note">A week is normal. Your first agent teaches you more than ten videos about agents.</div>`
},
'glossary': {
  pain: "Half the words in articles about AI don't make sense",
  title: "A beginner's glossary",
  lead: '10 words that make articles about AI understandable.',
  body: `
<ul>
<li><b>LLM</b> (language model): the "brain" of AI: ChatGPT, Claude, Gemini.</li>
<li><b>Prompt</b>: the instruction text you give the model.</li>
<li><b>Token</b>: a piece of text, roughly a syllable or a short word. Pricing and memory size are counted in tokens.</li>
<li><b>Context</b>: everything the model "sees" right now: the instruction, the conversation, the documents.</li>
<li><b>Hallucination</b>: a confident but made-up answer. Cured by a precise instruction and fact-checking.</li>
<li><b>Tool</b>: an action the agent can perform: find, record, send.</li>
<li><b>API</b>: the way programs talk to each other.</li>
<li><b>RAG</b>: when the agent searches your documents before answering instead of answering from memory.</li>
<li><b>Orchestrator</b>: the main agent that hands out tasks to the others.</li>
<li><b>No-code</b>: building without programming, with blocks and a mouse.</li>
</ul>`
},
'tpl-prompt': {
  title: 'Template: an instruction for an agent',
  lead: 'Copy it, replace the text in [brackets] and paste it into your agent.',
  body: `
<pre>Role: you are [who it is, e.g. a support manager for the store "..."].

Goal: [what "well done" means, e.g. the client gets an accurate answer in one message].

What you need to know:
- [prices, delivery times, return rules]
- [opening hours, address, contacts]

Tools:
- [tool name]: use it when [situation].

You must not:
- promise anything that is not in the data above;
- [discounts, deadlines, other clients' personal data].
If you don't know the answer, say that you'll pass the question to a manager.

Answer format: [polite, brief, up to 3 sentences, no emojis].</pre>`
},
'tpl-checklist': {
  title: 'Checklist before launching an agent',
  lead: 'Go through it before you let an agent near clients.',
  body: `
<pre>[ ] The task repeats and can be explained in 10 minutes
[ ] There are 10–20 real examples to test on
[ ] Instruction: role, goal, context, tools, limits, format
[ ] Minimal access (read-only where writing isn't needed)
[ ] A person approves money and discounts
[ ] At the start the agent writes drafts instead of sending
[ ] All of the agent's actions are logged
[ ] Value and cost per month are worked out
[ ] It's clear who checks the agent and how often</pre>`
},
};
