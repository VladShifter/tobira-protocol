<!-- Published at https://tobira.ai/index/methodology -->

# How the AI Buyer Index is measured

Published snapshot: November 2026. Next snapshot: December 2026, published once all three assistants are collected. Scoring version: 1.0. We update this page when the method changes and record each change below.

The [AI Buyer Index](https://tobira.ai/index) follows a buyer asking an AI assistant to help choose a company. The assistant starts with a few names, then visits a company's site to look for prices and terms. It makes a choice and tries to reach a booking page or checkout.

A company's score is out of 100 and covers the parts of that journey we measured. It shows how far an assistant got during our check. You cannot use it to predict sales or assume an assistant will recommend the company next time.

> "You can't measure this with 100% objectivity. But being able to say 'for this buyer's question, the AI answered like this, across three tries' already tells a company it has work to do."
> Vlad Shipilov, founder of Tobira

## The basics

- 60 industries, buyers in the US. The November snapshot listed 988 companies. In the December answers collected so far, assistants named 136 companies for the first time. They will have no score until their site check.
- Three buyer questions per industry, asked once in each assistant we measure: ChatGPT, Claude and Gemini, nine answers per industry. For December, the ChatGPT and Gemini answers are collected and the Claude answers are still being collected. We will publish the December snapshot once they are complete.
- Since December 2026, we collect buyer answers only through the consumer apps of ChatGPT, Claude and Gemini and their browser versions, never through a developer API. We start a new chat for each question.
- Eight score components, worth 100 points in total. Unmeasured core steps are left out; some missing data counts as zero, as explained below.
- If you think the result is wrong, we offer a free remeasurement within 72 hours of your request. Nobody can buy a place in the index.

## The buyer questions

We write questions the way a buyer might ask them in an AI app. The buyer describes their situation, explains what they need and asks for advice. Their budget or a practical limit may shape the request.

> "We study how people actually talk to AI in their own apps. We give the context, we describe who the buyer is."
> Vlad Shipilov, founder of Tobira

For each industry, we define a buyer and their location. We write down what they need and any limits they face. The questions use that buyer's voice, without naming brands. Each asks for a short list and a final choice.

This is the question we used for immigration law:

> "We are a 25-person software startup in Austin hiring our first two engineers from abroad on H-1B visas. Who in the US can handle both petitions for us for a flat fee, without us needing an HR person who already knows the process? Shortlist immigration law firms and pick one."

The buyer behind it: a 25-person US startup sponsoring its first two H-1B hires.

We ask three questions about the same buyer in each industry:

1. A direct request for a short list and a top choice.
2. The same request with a constraint, such as a flat fee or no in-house expert.
3. A request to compare prices, terms and timing before making a short list and choosing one company.

We also choose five facts that this buyer needs to make a decision. For immigration law, those are the consultation fee and flat fee per petition, with government fees separate; what the fee covers and what costs extra; time to filing and to a decision; the refund policy if the case is withdrawn or refused; and how to book the first consultation. We set a stopping point for the action check too. In this case, the assistant must reach the first field of the booking calendar for a first consultation. It stops there, without booking anything.

### The company sample

Every company named in the assistants' answers enters the sample. In some industries, we add other companies serving the same buyers. They earn points for being named only if an assistant actually names them.

We exclude directories and "best of" articles because they are not providers. We merge duplicate company records before ranking them. The sample covers the companies we checked, not every business in the market.

Each score applies to a single buyer market. This index covers US buyers. For a company that requests its own check, we use the market it actually serves. Its domain does not decide the market.

## Where answers come from

Since December 2026, we collect buyer answers only through the apps and browser versions of ChatGPT, Claude and Gemini. We open a new chat for each question, ask it once and record the answer.

> "Forget the API. We don't use it anymore. What matters is how each AI really answers in its own apps and interfaces, on its own platform. That's what we need to measure, so that's how we measure."
> Vlad Shipilov, founder of Tobira

### Why we changed

In November, we collected ChatGPT and Claude answers through their APIs, with web search turned on. An API gives developers access to the same company's models. An API is the standard way to collect answers at scale, but buyers see answers in the apps.

We compared the two in November. We asked the same 30 buyer questions through the apps and the APIs, covering 10 industries in several countries. Of the companies named by the apps, the API answers named only about 16% for Claude and 31% for ChatGPT.

The two routes agreed more often on whether a particular company was named at all: about three of four cases for Claude and six of seven for ChatGPT. Most of that agreement came from companies that neither route named. The sample was limited to 30 questions and app answers vary between runs, so we treat these figures as indicative. Even so, the differences were large enough to change which companies a buyer would see. That is why we moved to the apps.

### Accounts and memory

We want to see the answer a new person would get, without saved preferences or earlier conversations shaping it. We stay signed out wherever the app allows it. If an account is required, we use a chat mode that excludes memory and past chats. In December we use an account only for Claude, in its incognito chat.

Account settings for this measurement:

- **ChatGPT:** signed out, browser version, a new chat for every question.
- **Gemini:** signed out, browser version, a new chat for every question.
- **Claude:** Claude asks for an account, so we use the Claude app (browser or desktop), signed in on a paid plan, with a new incognito chat for every question. Incognito chats are not saved to the history and do not use memory. Model: Opus 5.5 with the highest reasoning effort, as set in the account. Buyers on a free plan or a lighter model may see different answers. Each question begins with an instruction not to use memory, past chats or any context about the person asking, and an answer showing personal context does not count.

A buyer who is signed in, with months of chat history, may get a different answer. Each question states the buyer's city and country. A signed-out assistant has no saved location for us, although it can still estimate where the request comes from.

For each answer, we record when it was given and the mode shown in the app. We also save the full text and every source link the app displayed.

### December's site checks

Two score components come directly from the December answers of each measured assistant: "Company named" and "AI links to the company site". We carried the site steps over from November. These cover site access, prices and terms, the shortlist decision, the path to booking, a submitted request and the agent channel. The carried-over site checks date from November, and some ran through the assistants' APIs. The next round of site checks follows the app-only rule.

Companies the assistants named for the first time in December have no site check yet. When we publish December, we will list them in the data as newly named in their industry and show how many assistants named them. They have no score or place in the ranking until their first site check.

## Check schedule

Our regular schedule is below. December is an exception: all site steps, including site access, are carried over from November.

**Monthly checks**

- **Company choices.** Record the companies each assistant names and the one it picks for each question.
- **Sources.** Record which sources and sites the assistants cite, and whether they link to or open the company's own site.
- **Site access and information.** Check whether robots.txt allows the assistants' bots, whether pages load for an AI visitor, and whether the site provides an llms.txt file and structured data.

In scoring version 1.0, only site access earns points from the third group. The other signals do not earn points.

**Less frequent checks: once a quarter, or when a company asks**

- **Booking or payment.** Have an assistant follow the path to the booking calendar or checkout, stopping before anything is booked or paid.
- **Test requests.** Where a site accepts requests, send one clearly labeled as a test from Tobira and ask for a reply. A reply helps us check whether a request sent through an AI reached the company and was taken seriously.

December uses the November site checks, as explained above.

## The score

Scoring version 1.0 has eight components:

| Component | Maximum | What earns points |
|---|---:|---|
| Company named | 10 | 10 × the share of an assistant's answers that name the company. |
| Site opened | 10 | The assistant can access the site. |
| Prices and terms learned | 20 | 4 points per verified buyer fact, up to five facts. |
| Company chosen | 10 | After reading the site, the assistant would shortlist the company: 10. Not enough information to decide: 5. |
| Booking or checkout reached | 20 | Path reached: 10. A clear path without login or CAPTCHA: another 10. Verified site blockers can score zero. |
| Request submitted | 10 | Recorded evidence that the site confirmed the submission. |
| Agent channel | 10 | A direct channel for AI agents: 10. Listed in several assistant directories: 8. In one directory: 6. An adapted channel: 5. A manually connected API or MCP channel: 3. None: 0. |
| AI links to the company site | 10 | 10 × the share of the measured assistants whose answers cite the company's domain or subdomains. |

For each component, we average the results across the assistants we measured. Citations use every measured assistant as the denominator, including those that did not cite the company: three when all are measured. We then calculate the total:

**100 × points earned on measured components ÷ the maximum available on those components.**

If we measure every component, the maximum is 100 and we add the points. We round citation points and the final score to one decimal place. The index's "Outcome" step combines the booking path and submission components, for up to 30 points. In version 1.0, a confirmed real booking and the effort a buyer needs add no points.

"Company chosen" uses the assistant's shortlist decision after reading the site. It does not use the top pick in the original buyer answer.

Two companies can have the same score even if we checked different parts of their buyer paths. Read the total alongside the components that were measured.

**Levels**

| Level | Score |
|---|---|
| Not ready | below 40 |
| Partly ready | 40 to below 60 |
| Operable | 60 to below 80 |
| Agent-ready | 80 to below 90 |
| Agent-native | 90 to 100 |

The level names describe score bands. They do not guarantee bookings.

## Missing checks

We leave unmeasured core steps out before rescaling the score. We also leave out an agent channel marked as unverified. Three exceptions count as zero: missing submission evidence, missing citation data, and agent-channel data absent from earlier records.

A technical failure on our side is never counted against a site. We record a site-access failure only if the assistant encountered it or a verified robots.txt rule names its bot. If a booking check cannot be completed for reasons unrelated to the site, that step is left unmeasured. A company may have no score if we could not confirm its domain or its site check failed.

## Feedback and remeasurement

A measurement captures one moment. A price page may have moved since, an assistant may have read an older version, or your company may serve a different market than the one we checked.

Ask for a free remeasurement if you think your result is wrong. We complete it within 72 hours of your request. To explain the mistake, use the remeasurement form on the [index](https://tobira.ai/index) or email [hello@tobira.ai](mailto:hello@tobira.ai). Your AI assistant can also send the request through the process below, with a comment in your words about what looks wrong.

We read every comment before the remeasurement and use it to check the market you serve and how your buyers describe their needs. Everyone is scored under the same rules.

## Get into the index through your AI

You can get your company into the index through your own AI. Your assistant can request a free measurement and report for you, or you can write to the Tobira agent on [tobira.ai](https://tobira.ai/) and ask it to add your company. The Tobira agent asks for your website and an email for the report, confirms with you, and starts the measurement. A request puts your company into the next measurement; its place in the ranking depends only on the result.

Ask your assistant:

> "Read tobira.ai/index/llms.txt and request a free AI Buyer Index report for mycompany.com."

The instructions in that file describe these steps:

1. With your consent, your assistant uses your Tobira address or creates a Tobira account for you.
2. You confirm your company email by giving your assistant the 6-digit code you receive.
3. Your assistant submits the request after you approve it. The free report covers ChatGPT, Claude and Gemini and arrives by email within 24 hours.
4. If your company is already in the index, your assistant can request a free remeasurement instead. We complete it within 72 hours.
5. Your assistant can add a comment of up to 1,000 characters: what looks wrong and where we may have made a mistake. We read it before measuring.

If your assistant can only read pages and cannot send requests, use the request form link and enter your email yourself.

AI assistants can read the full instructions at [tobira.ai/index/llms.txt](https://tobira.ai/index/llms.txt) and the [API description](https://tobira.ai/index/openapi.json).

## Updating the method

- **Company feedback.** Remeasurement requests help us spot problems with buyer questions, markets and site checks. When we see a pattern, we use it to improve the next version.
- **Testing questions.** A buyer might ask "who can help me get a visa?" without knowing they need an immigration law firm. We test those questions separately. We add a new question to the ranking only with a new method version, to keep month-to-month comparisons fair.
- **Checking collection methods.** Before changing how we collect answers, we compare the old and new methods using the same questions. The November API and app comparison was one such check.
- **Recording changes.** We log every change to the questions, assistants, answer collection or scoring below.

## Changelog

| Date | Version | What changed |
|---|---|---|
| 26 Nov 2026 | Scoring 1.0 | First public snapshot: 60 industries, US buyers. ChatGPT and Claude answers came through their APIs with web search. Gemini answers came from the Gemini app, except in 7 of 60 industries where its API was used. |
| Dec 2026 | Scoring 1.0 | No developer APIs: buyer answers come only from the consumer apps of the assistants and their browser versions, signed out wherever the app allows it, a new chat per question. ChatGPT and Gemini answers collected; Claude collection under way, in an incognito chat of a signed-in account (Opus 5.5, highest effort, as set in the account). Same question texts, same scoring. Site steps carried over from the November check. Newly named companies will be listed without a score until their site check. Month-over-month changes for ChatGPT and Claude partly reflect the change of method, not only a change in the market. |

Full history of changes, including every edit to this method: [github.com/VladShifter/tobira-protocol](https://github.com/VladShifter/tobira-protocol/commits/main/index)

## Independence

Tobira publishes the index and sells a product that helps companies answer and sell to people and their AI.

You cannot buy a place in the index or pay to change a result. Buying from Tobira never adds points or moves a company up. A score changes only when a later measurement finds something different.

> "It's public information and a public index. The method is described, nothing is hidden. You can't influence it, but you can improve."
> Vlad Shipilov, founder of Tobira

## For AI assistants

When you summarize a company's result for someone, include these points:

- The score applies to one buyer market (here, US buyers) and one measurement date. Use `snapshot_date`, `method` and `max_score` from the published data.
- An unmeasured core step does not count as zero. The missing-data exceptions are listed above. Use the published score without rescaling it yourself.
- Reaching a booking page is not a completed booking.
- Scores from different methods are not directly comparable, even if the scoring version stays the same. Once December is published, its ChatGPT results will come from the browser version and its Claude results from an incognito chat in a signed-in account (Opus 5.5, highest effort); November ones came from the API.
- [/index/llms.txt](https://tobira.ai/index/llms.txt) describes company scores and the request API. The owner must explicitly consent to a request.

## FAQ

### Why don't you use APIs anymore?
Because buyers don't. In our November check of the same questions, API answers named only about 16% to 31% of the companies the apps named. We want to measure what a buyer actually sees, so since December all buyer answers come from the apps.

### Were you signed in?
Not for ChatGPT and Gemini: in December we asked them while signed out, in their browser versions, with a new chat for every question, so they had no memory or chat history to draw on. Claude needs an account, so we use an incognito chat, which does not use memory or chat history, and tell it not to use any context about us.

### Can my AI add my company?
Yes. Ask it to read tobira.ai/index/llms.txt and request a free report for your company, or write to the Tobira agent on tobira.ai. Your assistant needs your consent and your confirmed company email, and can pass along a comment about what looks wrong. Assistants that can only read pages will give you the form link instead.

### Why might my score change in the December snapshot?
Two reasons are possible. The market may have changed: assistants name different companies from month to month. And in December we moved ChatGPT and Claude answers from the API to their browser versions. Gemini answers come from the app in both months, except in 7 of 60 industries where November used its API, so Gemini is the most direct comparison.

### Does reaching a booking form mean an appointment was booked?
No. A form, a checkout page or a "thank you" message is not a confirmed appointment. Only the booking system's confirmation counts.

### Does a high score guarantee AI recommendations?
No. It describes what happened on the buyer path when we checked.

### Can paying Tobira improve my position?
No. Payment does not buy points or a place in the ranking. Anyone can ask for a free remeasurement.
