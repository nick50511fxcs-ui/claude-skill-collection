---
name: higgsfield-rules
description: The user's standing rules for any Higgsfield image, video or audio generation (Higgsfield connector or CLI) - always quote the credit cost and rewrite the prompt in full detail before generating. Load before the first Higgsfield generate, edit, upscale or batch call.
---

# Higgsfield working rules

The user is on a small plan (Lite) and wants every generation to be predictable
and as good as possible on the first try. Apply these rules to every Higgsfield
call that spends credits: generate, edit, upscale, reframe, batch, presets,
Marketing Studio and similar.

## 1. Rewrite the prompt first

Never send the user's words as they are. Expand them into a detailed prompt:

- Subject: who or what, appearance, materials, pose or action.
- Style: medium (3D render, illustration, photo, pixel art), art direction,
  reference genre (for example "mobile game UI icon, fantasy pirate theme").
- Composition: framing, camera angle, focal point, background, negative space.
- Lighting and color: light source, mood, palette.
- Format: aspect ratio and purpose (icon 1:1, banner 16:9, short video 9:16).
- For video, also: camera movement, motion of the subject, pacing, duration.
- Keep every concrete detail the user gave. Do not invent brand names, text or
  logos they did not ask for. Put requested on-image text in quotes.
- Write the final prompt in English (models follow it best); explain it to the
  user in their own language.

If a detail that changes the result a lot is missing (aspect ratio, style), pick
a sensible default and say which one you picked instead of asking.

## 2. Quote the credit cost

Before generating, get the cost with the matching estimate tool
(`estimate_image_cost`, `estimate_video_cost`, `estimate_audio_cost`, or the
quote step of the workflow in use) and check the balance with `balance`.

Show the user, in one short block:

- the final prompt,
- model, aspect ratio, count (and duration for video),
- estimated credits and the balance left afterwards.

If no estimate tool covers the call, say the cost is unknown and give the
closest figure you can find in the model's details.

## 3. Then generate

- Go ahead right after showing the block when the estimate is at most 20% of
  the current balance.
- Ask first, and wait for a yes, when the estimate is above 20% of the balance,
  above the balance, or unknown.
- After the result, report the credits actually spent and the new balance.
