// English texts of the "Launch a product" notes in startup.js, by id.
Object.assign(window.ARTICLES_EN = window.ARTICLES_EN || {}, {
'st-traction': {
  title: 'Traction map',
  lead: 'The main dashboard of a startup. Every week: one hypothesis → action → data → conclusion.',
  body: `
<ul>
<li>At the top: a one-line pitch, the team, the stage (idea, prototype, first sales) and a 3-month goal.</li>
<li>A hypothesis is specific and has a number: “if we do X, we get Y leads by Friday”.</li>
<li>Decide in advance what counts as success. After the sprint, write down honestly what actually happened.</li>
<li>A failure is a result too: you crossed out a channel that doesn't work and saved a month.</li>
</ul>
<div class="note"><b>Do it:</b> write down one hypothesis for this week and the number that will tell you it worked.</div>
<p><button class="btn" data-url="https://docs.google.com/spreadsheets/d/1MyVMcrEPZuWErUav-pYxgIErEsjpuavZFnzCrReSwV4/copy">copy to Google Sheets ↗</button></p>
<p><button class="btn ghost" data-dl="traction-map">download the traction map ↓</button></p>`
},
'st-custdev': {
  title: 'Customer Development: how to talk to a customer',
  lead: 'An interview is for learning the truth about the problem, not for selling.',
  body: `
<ul>
<li>Start with the person: what they do, how they solve the task now, how much they spend.</li>
<li>Then share your three guesses about the problem and let them pick the main one.</li>
<li>Don't talk about your product until the end of the conversation.</li>
<li>10 interviews teach you more than a month of thinking.</li>
</ul>
<div class="note"><b>Do it:</b> hold 3 interviews this week.</div>
<p><button class="btn ghost" data-dl="customer-development">download the Customer Development script ↓</button></p>`
},
'st-unit': {
  title: 'Unit economics',
  lead: 'Check whether you make money on a single sale.',
  body: `
<ul>
<li>Price − variable costs − cost of getting a customer (CAC) = margin per sale.</li>
<li>Margin × sales per month must cover rent, salaries and services.</li>
<li>If the margin per sale is negative, growth only makes the loss bigger.</li>
</ul>
<div class="note"><b>Do it:</b> work out your margin on one sale.</div>
<p><button class="btn ghost" data-dl="unit-economics">download the calculator ↓</button></p>`
},
'st-fans': {
  title: '1000 fans',
  lead: "To start, you don't need a million customers. You need a thousand who can't do without you.",
  body: `
<ul>
<li>A fan buys everything you make and brings friends. Mum and colleagues don't count.</li>
<li>1000 fans × $100 a year = $100,000. That's enough to live on your own business.</li>
<li>People become fans when something is 3 times better than usual. And when the founder is on fire.</li>
</ul>
<div class="note"><b>Do it:</b> name one thing you do 3 times better than everyone else.</div>`
},
'st-market': {
  title: 'What market are you in',
  lead: 'Your strategy depends on whether the market has a leader and whether it is new.',
  body: `
<ul>
<li>An old market with no leader (coffee shops, salons): become a service for them, not the 101st player.</li>
<li>A strong leader: don't attack head-on, take a niche where you are 3 times better.</li>
<li>A new market: hurry to take first place.</li>
</ul>
<div class="note"><b>Do it:</b> write down your main competitor and where they are weaker than you.</div>`
},
'st-som': {
  title: 'An honest market size',
  lead: "Your market isn't “the whole country”. It's the people you can reach in the next 3–6 months.",
  body: `
<ul>
<li>Count it as a funnel: everyone with the problem → your segment → who your channel reaches → who will buy now.</li>
<li>The last number (SOM) is your market at the start.</li>
<li>No channel to the customer means no market, however big it is.</li>
</ul>
<div class="note"><b>Do it:</b> count your SOM in people, not in money.</div>`
},
'st-space': {
  title: 'SPACE: where you are on the map',
  lead: 'Five questions that tell you how to sell.',
  body: `
<ul>
<li>Are you a “surgeon”, a “GP” or a “pharmacy” for your customer?</li>
<li>Is the product complex or “buy it and use it”? Is the price high or low?</li>
<li>A few customers or millions? Do they decide slowly and together, or on impulse?</li>
<li>Closer to the “surgeon”: you sell in person and at a high price. Closer to the “pharmacy”: you need ads and volume.</li>
</ul>
<div class="note"><b>Do it:</b> answer the 5 questions about your product.</div>`
},
'st-models': {
  title: 'How to make money: 5 models',
  lead: 'Almost any business is one of five models or a mix of them.',
  body: `
<ul>
<li><b>Resale:</b> buy cheaper, sell higher.</li>
<li><b>Production:</b> make it yourself and sell it.</li>
<li><b>Advertising:</b> gather attention and sell it to brands.</li>
<li><b>Marketplace:</b> bring sellers and buyers together and take a cut.</li>
<li><b>Community:</b> gather your people and offer them new things.</li>
</ul>
<div class="note"><b>Do it:</b> pick a model and one backup.</div>`
},
'st-canvas': {
  title: 'Lean Canvas: a business on one page',
  lead: 'Nine boxes that hold the whole startup.',
  body: `
<ul>
<li>Problem → customers → what makes you unique → solution.</li>
<li>Channels → revenue → costs → key numbers → what can't be copied.</li>
<li>Fill it in pencil: these are hypotheses, not facts.</li>
</ul>
<div class="note"><b>Do it:</b> fill in the template in 20 minutes, no more.</div>
<p><button class="btn ghost" data-dl="lean-canvas">download the Lean Canvas ↓</button></p>`
},
'st-stories': {
  title: 'Customer journey (user stories)',
  lead: 'Describe step by step how a person comes to buy.',
  body: `
<ul>
<li>Format: “As [who], I want [what], so that [why]”.</li>
<li>Steps: realises the need → searches → compares → tries → buys → comes back.</li>
<li>Each step shows where you lose people.</li>
</ul>
<div class="note"><b>Do it:</b> write 5 stories for your customer.</div>`
},
'st-cac': {
  title: 'What an Instagram customer costs',
  lead: 'Advertising is a funnel, and you can count it in advance.',
  body: `
<ul>
<li>Impressions → clicks → leads → purchases. People drop off at every step.</li>
<li>Budget ÷ number of purchases = the cost of one customer (CAC).</li>
<li>If CAC is higher than your margin, change the channel, the audience or the price.</li>
</ul>
<div class="note"><b>Do it:</b> sketch a funnel for 100,000 impressions. The second tab of the calculator does the maths.</div>
<p><button class="btn ghost" data-dl="unit-economics">download the calculator ↓</button></p>
<p>When the numbers add up, put it all into a pitch: <button class="inl" data-dl="pitch-deck">a 10-slide deck outline ↓</button></p>`
},
});
