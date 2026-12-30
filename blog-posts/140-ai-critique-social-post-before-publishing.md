---
title: "The Second Opinion: How to Make AI Critique Your Post Before You Publish"
slug: ai-critique-social-post-before-publishing
date: 30 Dec 2026
dateISO: "2026-12-30"
author: Trendly Team
cat: How To
readTime: 7 min read
excerpt: "Almost everyone now uses AI to write social posts. Almost nobody uses it to review them. Here's a ten-minute critique pass that catches the weak draft before your audience does."
metaDescription: "How to use AI to critique your social media posts before publishing: the prompts that produce real criticism, what AI catches, what it misses, and when to ignore it."
targetKeyword: use ai to critique social media posts
gradient: from-indigo-600 via-cyan-500 to-emerald-400
imageUrl: https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=1200&h=750&fit=crop&auto=format&q=80
---

# The Second Opinion: How to Make AI Critique Your Post Before You Publish

Ask a small team how they use AI for social media and you'll hear the same answer: it writes the first draft. Captions, hooks, a script outline, three variations of a headline. That's the obvious job, and it's the one every tool advertises.

Almost nobody uses AI for the other half of the work. The draft gets written in thirty seconds and goes straight into the calendar, lightly edited, because the hard part — the blank page — is over and the post *looks* finished. Looking finished is the problem. AI writes competent, plausible, slightly generic prose faster than you can read it, and competent-and-generic is the most common failure mode in brand social media.

The fix isn't better prompting on the way in. It's a review pass on the way out: deliberately asking a model to attack what you've written, before anyone else sees it.

## Writing and reviewing are genuinely different jobs

When you ask a model to write a post, you're asking it to produce something agreeable. When you ask it to critique a post, you're asking it to find the weakest sentence and say why. Those two requests pull in opposite directions, and if you make them in the same breath — "write this and make it good" — you get the first one only.

There's a practical reason for this. A model continuing its own draft is biased toward defending it: the text is already in the context, phrased the way it phrases things, and the path of least resistance is a polish, not a verdict. Switching the task explicitly — "you are not editing this, you are judging whether it earns a reader's attention" — changes the output far more than adding adjectives to your original prompt. It's the same reason human writers hand drafts to someone else. You can't proofread your own assumptions.

## Use a different model than the one that wrote it

If GPT drafted the caption, have Claude or Gemini review it. If Gemini wrote the script, send it to GPT.

This isn't superstition. Models have different training, different defaults, and different blind spots. The phrase one model reaches for reflexively is a phrase another flags as filler; a structural habit one model can't see because it produced it is obvious to a model that didn't. Asking the author to review itself gets you a cleaner version of the same post. Asking a second model gets you an argument.

This is where having every model in one workspace stops being a feature list and starts being a workflow. If your draft lives in one tab and your second opinion requires logging into a different product, pasting the text, and re-explaining your brand, you'll skip it on a busy Tuesday — which is every Tuesday. In Trendly the models sit side by side in the same chat, over the same post and the same brand context, so the second opinion costs a click instead of a context switch.

## Five prompts that produce real criticism

Generic requests ("what do you think of this post?") produce generic praise. These five are specific enough to force a judgment. Run them against the draft, with your brand context and the platform named.

**1. The scroll test.** *"Here's my post. Read only the first line and the first visual. Would someone scrolling at speed stop? If not, say what the first line is actually doing wrong — vagueness, a slow set-up, an unearned claim — and rewrite only that line three ways."* Most weak posts are fine from the second sentence on. The first is where they die.

**2. The 'so what' pass.** *"For each paragraph, state in one sentence what the reader gains from it. If a paragraph gives the reader nothing, mark it CUT."* This is brutal and extremely effective. It is also the fastest way to find the two sentences you wrote to sound professional rather than to say anything.

**3. The generic check.** *"Which sentences here could appear in any brand's post in this industry with no changes? Quote them."* If half the post could be published by a competitor under their own logo, you haven't written a brand post — you've written a category post. Specifics are what make it yours: a number, a name, an actual thing that happened this week.

**4. The objection pass.** *"You are a skeptical reader in my target audience. What's your first objection to this post? What would you need to believe it?"* Particularly valuable for anything promotional, anything making a claim, and anything you're slightly nervous about. It surfaces the hole in your argument while it's still cheap to fill.

**5. The misread test.** *"How could this be misread? Give the worst reasonable interpretation."* Ten seconds of work that occasionally saves a bad week. This is the one to run on announcements, pricing posts, anything touching a sensitive moment, and any joke.

You don't need all five on every post. One and three are a good default; four and five earn their place on anything with risk attached.

## What AI catches well — and what it doesn't

Be clear-eyed about the division of labour, or you'll trust the wrong half of the output.

**It's good at:** weak openings, structural flab, filler phrasing, clichés, vagueness, unclear antecedents, missing calls to action, accessibility gaps, and obvious misreadings. All of these are patterns in text, which is exactly what a language model is built to see.

**It's unreliable at:** whether this post is *right for your audience right now*. It doesn't know you posted something similar nine days ago, that the announcement is a sore point with your biggest customer, or that your audience finds a format tiresome. It will also invent a confident opinion about what "performs well," which it cannot know for your account.

So treat the critique as a flag-raiser, not a judge. It tells you where to look. You decide what's actually a problem.

## Fit it into ten minutes

A review pass only survives if it's short enough to do every time. Draft the post as you normally would. Paste it into a second model with your brand context and the target platform. Run one or two of the prompts above. Pick the one or two criticisms you agree with, fix those — not all of them — and publish.

The discipline that matters isn't thoroughness. It's the habit of putting one adversarial step between "this is written" and "this is live."

## When to ignore the critique

Models have taste, and their taste is average by construction. They will soften a sharp opinion, round off a joke, and push every post toward the midpoint of everything they've read — which is the midpoint of everything everyone else publishes.

So ignore it when it asks you to be more balanced about something you're deliberately taking a side on. Ignore it when it wants to add a hedge to a sentence that lands because it doesn't hedge. Ignore it when it flattens a line that sounds like a person into a line that sounds like a brand. If you take every suggestion, you'll end up with a post nobody can object to and nobody remembers.

Use the second opinion to find the parts that are weak. Keep the parts that are *yours*, especially the ones the model doesn't like.
