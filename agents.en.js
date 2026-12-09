// English texts for agents.js, by id. Numbers, levels, departments and flags stay in agents.js.
// A missing id or field falls back to the Russian text.
window.DEPTS_EN = {sales: 'sales', marketing: 'marketing', service: 'service', finance: 'finance', hr: 'team', docs: 'documents', boss: 'for managers'};
window.LVL_EN = {
  easy: {name: 'easy', time: '15–30 minutes', how: 'Claude only'},
  mid:  {name: 'medium', time: '1–2 hours', how: 'Claude + connectors or Cowork'},
  hard: {name: 'advanced', time: 'half a day', how: 'n8n/Make + messenger or CRM'},
};
window.CATALOG_EN = ['Sales', 'Marketing and content', 'Customer service', 'Finance', 'Team and HR', 'Operations and purchasing', 'Video', 'Documents', 'For managers', 'Marketplaces', 'Agent chains'];

window.AGENTS_EN = {
kp: {
  upgrade: [['You copy the conversation by hand', 'The agent takes it from WhatsApp or email itself'], ['The proposal arrives as text in the chat', 'A finished file in your branded template'], ['It only knows prices from the uploaded file', 'Connected to your price sheet, prices always current']],
  pain: 'A proposal takes you an hour, and by then the client has found someone else',
  name: 'Proposal generator',
  does: 'Turns your chat with a client into a sales proposal in your template in 2 minutes.',
  tools: 'Claude Project or Skill + Google Drive / Canva',
  how: ['Create a project in Claude and upload your price list and 2–3 of your best proposals.', 'Paste the instruction below into the project instructions field.', 'Drop in the chat with a client and get a finished proposal. All you do is check the numbers.'],
  recipe: `You are a sales manager at [company name]. Put together a sales proposal based on the conversation with the client.

Rely only on the project files: price list, terms, example proposals. Don't make up prices or deadlines: if something is missing, mark it [to confirm].

Proposal structure:
1. The client's task in their own words (1–2 sentences).
2. Our solution: what's included.
3. The price and what it covers.
4. Timeline and payment terms.
5. Why us: 2–3 facts from the files.
6. Next step: what the client should do now.

Businesslike tone, no bureaucratic language, polite. One page at most.
At the end, list separately the information you didn't find and that needs checking.`,
},
contract: {
  upgrade: [['A "general" check', 'A check against your rules: which penalties and deadlines are acceptable to you'], ['You upload each contract yourself', 'The agent checks a folder of contracts and sends a summary'], ['It only sees one document', 'It compares versions: what the other party changed and what it means for you']],
  pain: "You sign a 20-page contract without reading it all, and only find out about the penalty later",
  name: 'Contract risk check',
  does: 'Finds dangerous clauses: penalties, deadlines, one-sided terms. And suggests how to rewrite them.',
  tools: 'Claude Project',
  note: 'The agent speeds up the work, but the final decision on a contract is made by a lawyer.',
  how: ['Open Claude and paste the instruction below.', 'Say which side you are on: client or contractor.', 'Attach the contract as a file and get a risk table in a minute.'],
  recipe: `You are a careful lawyer protecting the interests of [my side: client / contractor].

Review the contract and find the clauses that are risky for us:
- fines, penalties and liquidated damages;
- deadlines and what happens if they are missed;
- terms one side can change on its own;
- liability, warranties, termination;
- payment: when, how much, under what conditions.

Give the answer as a table: contract clause | the risk in plain words | severity (high / medium / low) | how to rewrite it.
At the end, give 3 questions worth asking the other party before signing.
If something in the text is unclear, say so; don't fill in the gaps.

Contract: [paste the text or attach the file]`,
},
bank: {
  upgrade: [['You upload the statement yourself', 'The agent reviews it every month on a schedule'], ['Generic expense categories', 'Your own categories and a comparison with past months'], ['The result in a chat', 'A spreadsheet and a cash forecast for several months ahead']],
  pain: "There seems to be money in the account, but it's unclear where it goes",
  name: 'Bank statement review',
  does: 'Sorts the transactions from a statement (PDF or Excel) into income and expense categories and finds forgotten subscriptions.',
  tools: 'Claude Project',
  note: 'The agent prepares the numbers. Payments and reporting are approved by a person or an accountant.',
  how: ['Download a month\'s statement from your bank as PDF or Excel.', 'Paste the instruction below and attach the file.', 'Get your expenses by category and a list of what is worth cutting.'],
  recipe: `You are a financial assistant to a small business owner. I'll attach a bank statement for one month.

1. Sort all transactions into categories: revenue, purchasing, salaries, rent, taxes, advertising, subscriptions and services, transfers between own accounts, other.
2. For each category give the total and its share of all expenses.
3. Highlight the 5 largest expenses and all recurring payments.
4. List separately the transactions you couldn't assign to a category. Don't guess; ask me.

Use plain words, amounts in tenge, no rounding.`,
},
board: {
  upgrade: [["The advisers don't know your numbers", 'The review uses your reports and data'], ['A new conversation every time', 'A project that remembers past decisions'], ['Four standard roles', 'Add your own: your key client, investor, partner']],
  pain: "You make a million-tenge decision alone, with no one to talk it over with",
  name: '"Board of directors"',
  does: 'Looks at your decision through the eyes of a finance expert, a marketer, a lawyer and a sceptic, before you put money in.',
  tools: 'Claude Project',
  how: ['Paste the instruction into a new Claude chat or project.', 'Describe the decision: what, how much it costs, by when.', 'Answer the follow-up questions and get a review with a conclusion.'],
  recipe: `You are a board of directors of four people:
- Finance expert: money, payback, risks to cash flow.
- Marketer: clients, demand, competitors.
- Lawyer: legal and contractual risks.
- Sceptic: looks for reasons the idea will fail.

I'll describe a decision. Each of you speaks in turn, briefly, 3–4 points, no polite filler.
Then together give a conclusion: do it / don't do it / do it with conditions. And what to check during the week before putting money in.
If there isn't enough data, first ask me up to 5 questions.

My decision: [what you want to do, how much it costs, the timeline]`,
},
content: {
  upgrade: [["The agent doesn't know how you write", 'It writes in your voice, based on your best posts'], ['Only a plan', 'Posts, scripts and images straight away'], ['A plan once a month, by hand', 'A chain: idea → text → image → to you for approval']],
  pain: "Your social media sits idle for weeks because it's unclear what to post",
  name: 'Monthly content plan',
  does: 'Builds a 30-day publishing plan: topics, formats, dates and the goal of each post.',
  tools: 'Claude Project with a description of the brand and audience',
  how: ['Fill in three lines in the instruction: about you, about your clients, the goal for the month.', 'Paste it into Claude and get a 30-day table.', 'Write the posts from the plan yourself or with the next agent from the menu.'],
  recipe: `You are a marketer who knows our business well.

About us: [what we do, city, average order value]
Our clients: [who they are, what worries them, the questions they ask most]
Goal for the month: [leads / awareness / launching a new product]
Platforms: [Instagram, Threads, Telegram]

Make a 30-day content plan as a table: date | platform | format (post, story, Reels) | topic | goal of the post | call to action.
Rule: out of every 10 posts, no more than two are sales posts. The rest: useful tips, reviews, behind the scenes.
Take into account the holidays in Kazakhstan this month.`,
},
objections: {
  pain: 'The client says "too expensive" or "I\'ll think about it", and the manager is lost',
  name: 'Objection trainer',
  does: 'Plays a difficult client, then gives a score and explains what you could have answered better.',
  tools: 'Claude Project with your sales script',
  how: ['Paste the instruction into Claude and write what you sell.', 'The agent plays the client: argues, doubts, stalls.', 'After 5–7 messages it steps out of the role and reviews your answers.'],
  recipe: `You are a sales coach. Play a difficult client, then review my answers.

What I sell: [product or service, price]
Who usually buys: [who the client is]

Rules of the game:
1. You are the client. Use typical objections: "too expensive", "I'll think about it", "it's cheaper elsewhere", "now is not the time". One at a time.
2. Behave like a real person: don't give in after the first good answer.
3. After my 6th message, step out of the role and give a review:
   - a score from 1 to 10;
   - what went well;
   - where I lost the client;
   - how best to answer each objection (ready-made phrases).

Start with the client's first message.`,
  upgrade: [['Generic objections', "A trainer built on your clients' real objections"], ['You train yourself', "The agent reviews managers' calls and shows the missed sales"]],
},
reels: {
  pain: 'You shoot videos, but people scroll past at the third second',
  name: 'Reels scriptwriter',
  does: 'Writes 15–60 second scripts: a hook, shots, on-screen text and a call to action.',
  tools: 'Claude Skill "Reels script"',
  how: ['Paste the instruction and describe the topic of the video.', 'Get 3 opening options and a full shot-by-shot script.', 'Shoot from the script: what to say and what to show is already written out.'],
  recipe: `You are a scriptwriter for short vertical videos.

About us: [what we do, for whom]
Video topic: [what it's about]
Goal: [leads / followers / trust]
Length: [15 / 30 / 60 seconds]

1. Give 3 options for the first 3 seconds that stop the scroll. No clickbait.
2. For the best option, write the script as a table: seconds | what's in the shot | what I say | on-screen text.
3. End with one clear call to action.

Use simple, lively language, like a person, not an ad.`,
  upgrade: [['You still have to be on camera', 'A digital avatar voices the script with your face and voice'], ['One video at a time', 'A month of videos planned around your goal']],
},
vacancy: {
  pain: 'The job ad has been up for a month, and the wrong people keep applying',
  name: 'Job ad text',
  does: 'Writes a job ad for hh.kz and social media: tasks, requirements, conditions and a headline people actually read.',
  tools: 'Claude Skill "job ad"',
  how: ['Paste the instruction and answer its questions about the position.', 'Get a job ad for hh.kz and a short version for social media.', 'Publish it and see who applies.'],
  recipe: `You are an HR specialist who writes job ads that the right people respond to.

Position: [who we need]
Tasks: [what the person will do every day]
Must have: [what we won't hire without]
Conditions: [salary, schedule, where to work]
About us: [a couple of phrases about the company]

Make two versions:
1. For hh.kz: a catchy headline, about the company, tasks, requirements, conditions, how to apply.
2. For Instagram or Telegram: 5–7 lines in plain language.

Write honestly, without "friendly team" and "free cookies". Say who this job will NOT suit: that filters out the wrong applications.`,
  upgrade: [['Only the job ad text', 'The agent screens CVs and prepares interview questions'], ['Every step by hand', 'A chain: job ad → screening → calendar invitation']],
},
minutes: {
  pain: "After the meeting everyone leaves, and nobody remembers who's doing what",
  name: 'Meeting minutes',
  does: 'From a call recording or transcript, writes down decisions, tasks, owners and deadlines.',
  tools: 'Claude + Google Drive',
  how: ['Record the meeting on a voice recorder or in Zoom and get a transcript.', 'Paste the instruction and the transcript into Claude.', 'Send the team the finished minutes.'],
  recipe: `You are a secretary who takes meeting minutes.

From the transcript below, write the minutes:
1. Topic and participants.
2. What was decided (a short list).
3. Tasks as a table: what to do | who | by when.
4. Open questions: what was discussed but not decided.

If a task has no owner or deadline, write [not assigned]; don't invent one.
Keep it short so the minutes can be read in a minute.

Transcript: [paste the text]`,
  upgrade: [['You paste the transcript yourself', 'The agent takes the meeting recording from a folder'], ['Tasks stay in the text', 'Tasks appear in a spreadsheet or Notion with owners on their own']],
},
summary: {
  pain: 'A 50-page document, and the decision has to be made today',
  name: 'Document summary',
  does: 'Turns a long document (tender, law, report) into a one-page summary.',
  tools: 'Claude',
  how: ['Paste the instruction and attach the document.', 'Write what you need the summary for: that way the agent knows what matters.', 'Get one page of the essentials and a list of what to check in the original.'],
  recipe: `You are an analyst who is good at briefly retelling long documents.

Why I need this document: [for example: to decide whether to bid in a tender]

Make a one-page summary:
1. What the document is about, in 2 sentences.
2. 5–7 key points that matter for my goal.
3. Deadlines, amounts and obligations, if any.
4. What could be dangerous or needs attention.
5. What is worth double-checking in the original (with page or clause numbers).

Use plain words. If something isn't in the document, say so.

Document: [attach the file]`,
  upgrade: [['One document at a time', 'The agent reviews a whole folder of documents'], ['A general summary', 'A summary for your question: for example, whether we qualify for the tender']],
},
seller: {
  pain: 'A client wrote at 23:40, you replied in the morning, and they had already bought from a competitor',
  name: 'Seller in WhatsApp / Telegram',
  does: 'Answers clients 24/7: prices, availability, terms. Leads them to a purchase and passes hard questions to a manager.',
  tools: 'n8n + Claude API + WhatsApp Business / Telegram + Google Sheet',
  how: ['A spreadsheet of products, prices and frequent questions becomes the agent\'s knowledge.', 'n8n receives a message from the messenger and hands it to the agent along with the spreadsheet.', 'The agent replies itself and passes a hot lead or a hard question to a manager.'],
},
reactivate: {
  pain: 'Your base has hundreds of clients who bought once and disappeared',
  name: 'Old customer base reactivator',
  does: 'Takes clients with no purchases for 90+ days and writes each one a personal message with a reason to come back.',
  tools: 'Claude Project + CRM export to a Google Sheet',
  how: ['Export from your CRM the clients with no purchases for 90+ days: name, what they bought, when.', 'The agent writes each one a message based on their purchase, not one mailing for everyone.', 'You look over the texts and send them. The old base brings in money again.'],
},
followup: {
  pain: 'Deals stall because the manager forgot to write to the client',
  name: 'Follow-ups and reminders',
  does: 'Every morning finds deals with no reply for 2+ days and prepares follow-up texts for the manager.',
  tools: 'Cowork + scheduled task + HubSpot or Google Sheet',
  how: ['Every morning on a schedule the agent opens the CRM or the deals spreadsheet.', 'It finds deals where the client has been silent for more than two days.', 'It gives the manager a list with ready texts: all that\'s left is to press "send".'],
},
reviews: {
  pain: 'A bad review sits unanswered for a week, and every new client reads it',
  name: 'Replies to reviews on 2GIS and Google',
  does: 'Drafts a reply to every new review in your brand\'s tone. Publishes only after your approval.',
  tools: 'Cowork in Chrome + Skill "reply tone"',
  how: ['The Skill describes your tone: how we thank, how we apologise, what we offer.', 'Cowork goes into your 2GIS or Google account and collects new reviews.', 'You get ready replies and publish them with one approval.'],
},
booking: {
  pain: 'The receptionist is on the phone all day, and clients still forget to show up',
  name: 'Appointment booking',
  does: 'Finds a free slot, creates a calendar booking and reminds the client the day before. For salons, clinics and services.',
  tools: 'n8n + Claude API + Google Calendar',
  how: ['A client writes in a messenger: "I\'d like a haircut on Saturday".', 'The agent checks free slots in the calendar and offers a time.', 'It creates the booking and reminds the client the day before. Fewer no-shows.'],
},
cv: {
  pain: "200 applications for a job, and no time to go through them",
  name: 'CV screening',
  does: 'Compares CVs with the requirements and gives a shortlist with a note on each candidate.',
  tools: 'Claude Project + a folder of CVs in Google Drive',
  how: ['Describe the requirements for the position: must-have and nice-to-have.', 'The agent reads the CVs from the folder and compares them with the requirements.', 'You get a top 10 with pros, cons and interview questions.'],
},
brief: {
  pain: 'The morning starts with 40 emails, and the important ones get lost',
  name: 'Morning briefing',
  does: 'Sends a summary every morning: important emails, the day\'s meetings, urgent tasks.',
  tools: 'Cowork + scheduled task + Gmail + Google Calendar',
  how: ['At 8:00 on a schedule, Cowork looks through your email and calendar.', 'It separates what matters from newsletters and notifications.', 'It sends one page: what to answer today, which meetings, what is urgent.'],
},
avatar: {
  pain: "You need videos, but you don't have time to shoot and feel awkward on camera",
  name: "The owner's digital avatar",
  does: 'From a short recording of the owner, creates an avatar that reads any script. No filming.',
  tools: 'Claude (script) + HeyGen (avatar)',
  how: ['You record one short video for HeyGen.', 'Claude writes the video script for your task.', 'The avatar voices the script with your face and voice.'],
},
salesdept: {
  pain: 'All sales depend on one person. They get sick, and everything stops',
  name: 'Digital sales team',
  does: 'A chain of several agents: lead → qualification → proposal → follow-up → report to the manager.',
  tools: 'n8n + Claude API + CRM, or sub-agents in Cowork',
  how: ['The qualifier asks the client 3–5 questions and tags them "hot / warm / cold".', 'The proposal generator prepares an offer, and the follow-up agent makes sure the client doesn\'t cool off.', 'Once a week the manager gets a report: how many leads, where we lose them.'],
},
};
