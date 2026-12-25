# Why is this workflow still waiting?

**An Elsa Studio feature for three founding sponsors**  
Discussion draft · 23 December 2026 · No order or payment is being requested with this draft

A customer calls. They approved an order an hour ago, but nothing has happened since. You open the workflow in Elsa Studio. It says *Suspended*. Is it waiting for something else, or does someone need to look into it?

I’d like to make that question easier to answer without having to bring in the developer who built the workflow.

## What you’d see in Elsa Studio

Open a workflow instance and select **Why is it waiting?** A read-only view would bring together the last recorded progress, what the workflow is waiting for, any evidence that the wait should have ended, and what to check next.

> **Order 4711 · Investigate**  
> **10:02** The order workflow started the credit check and paused until it finished.  
> **10:07** The linked credit check completed.  
> **10:22** The order still shows the same wait. Its journal has no later entry. The agreed five-minute grace period has passed.  
> **Next check** Check the resume queue for a message linked to this order. A gap in the journal alone doesn’t prove that the message was lost.

*Illustrative example. The report would only use information your operator is allowed to see.*

A future timer would show what the workflow is waiting for and when it is due. If the evidence is incomplete, the view would say what’s missing. It would never retry, cancel or change a workflow.

## How we’d share the cost

I’m exploring a first round of **three companies at €2,000 each**. We’d agree on the same Elsa 3 version, scope, examples and delivery date before anyone commits. If the three companies don’t come together, no one pays.

Each sponsor would get a tested, installable version for the agreed configuration, a private session to check it against one of their cases, and a short operator guide. I’d make the shared work available as open source. Inclusion in an official Elsa release would follow the usual review process.

## Would this have helped your team?

Think of the last time you had to find out why a workflow hadn’t progressed. Could we spend 20 minutes walking through what you checked and how long it took? A verbal account or a redacted timeline is enough. Please keep production data and credentials in your environment.

If this would save you enough time to justify €2,000, I’d also like to understand who would approve it and what they’d need to see first.

Sipke
