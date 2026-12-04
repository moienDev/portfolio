---
title: "Designing systems that fail gracefully"
description: "A practical checklist for teams building products on top of flaky models, APIs, and third-party services."
pubDate: 2026-12-02
updatedDate: 2026-12-03
tags: ["Engineering", "Reliability", "AI"]
---

Every dependency you add is a future incident. When that dependency is a model that can hallucinate or an API that can rate-limit you, failure isn't an edge case — it's the default.

## Assume every call can fail

Wrap external calls with timeouts, retries with backoff, and a clear fallback. Then test the fallback on purpose.

```ts
async function withFallback<T>(call: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await call();
  } catch (error) {
    console.warn("falling back", error);
    return fallback;
  }
}
```

## Make degradation visible

Silent fallbacks are worse than loud failures. If the product is running in a degraded mode, say so — in logs, in metrics, and where appropriate, in the UI.

## Write the runbook before launch

If you can't describe how the system behaves when its dependencies fail, you're not ready to ship it.
