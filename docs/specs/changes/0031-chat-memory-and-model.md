---
id: CHG-0031
title: Chatbot remembers the conversation and uses a current model
status: implemented
created: 2026-12-27
amends: [platform/api-chat, features/chat-bot]
superseded_by:
---

# Chatbot remembers the conversation and uses a current model

## Purpose
Each question is sent alone, so follow-ups fail. On 2026-12-27, "What language was it written in?" straight after a question about Eyeko got "That depends on which project you're asking about". The configured model, `gemini-2.5-flash`, is also retired.

## Requirements
- **R1.** The chat sends the new question plus up to the 6 previous messages (visitor and bot), oldest first.
- **R2.** The greeting and failure apologies are not sent as history.
- **R3.** `POST /api/chat` accepts `{ message, history? }`, where each history item is `{ role: "user" | "model", text }`. A request without `history` still works.
- **R4.** The server enforces the limits itself: it keeps only the last 6 items, cuts visitor text to 500 characters and bot text to 1,500, and drops leading bot messages so history starts with the visitor.
- **R5.** A `history` that is not a list, or has an item with a wrong role or non-text content, returns 400.
- **R6.** The model is `gemini-3.5-flash-lite`. The persona, content source and 400-token reply cap stay.
- **R7.** The conversation is kept only in the open page. It is not stored or logged, and clears on reload.
- **R8.** The local server's JSON limit rises from 16 kB to 32 kB so a full history fits.

## Acceptance criteria
- [ ] AC1. Ask "Tell me about Eyeko", then "What language was it written in?": the answer is Java, without asking which project.
- [ ] AC2. After more than 6 messages, the request contains at most 6 history items.
- [ ] AC3. Invalid history returns 400; a request with only `message` returns 200.
- [ ] AC4. Ten questions from the suggestion list, including FinTrack, get complete answers that match `docs/portfolio-content.md`.
- [ ] AC5. A failed reply followed by a new question works, and the apology is not in the request.

## Accessibility
No change to the panel, focus or announcements.

## Edge cases and errors
History comes from the browser, so a visitor could alter it. It affects only their own chat, and the system prompt stays on the server. Longer requests cost slightly more input per question. Thinking tokens may count toward the 400-token cap, so check that replies are not cut short.

## Out of scope
Saving chats between visits, streaming replies, and a daily cost cap.

## Files
`api/_lib/chat-assistant.ts`, `api/chat.ts`, `src/server.ts`, `src/app/components/chat-bot/chat-bot.component.ts`, `src/testing/api/chat.spec.ts`, `src/app/components/chat-bot/chat-bot.component.spec.ts`.

## Related
[CHG-0022](0022-chat-thinking-indicator.md), [CHG-0023](0023-api-hardening-and-clock.md), [Gemini deprecations](https://ai.google.dev/gemini-api/docs/deprecations).

## Change log
- 2026-12-27: created, approved and implemented. AC1 and AC4 need the real model and are checked on the preview.
