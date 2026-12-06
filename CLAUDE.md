# CUFFED FILES — TikTok police case videos

This repo holds everything for the CUFFED FILES channel (US police / raid case videos).
The user speaks Arabic (Algerian darija): always reply in Arabic, short and clear.

## What to do
- When the user says **new video / نيو فيديو / فيديو جديد / فيديو شديد**, or attaches a video, or puts a video in `inbox/`:
  follow `.claude/skills/raid-case-video/SKILL.md` exactly (v4: ≤ 60 s, light design at the top, big video, very strong hook, empty TikTok zone at the bottom).
- If he says "new video" without a file: ask him in one line to send the clip (3–4 min).
- Base code is in `template/` (Pawn.jsx = video, Thumbs.jsx = thumbnail, cuffed_logo.png = channel logo).
- Work in `work/` and put finished files in `output/CASE-NN/` (both git-ignored: videos are not committed). Send the MP4 + JPG to the user.
- Case number = last number in `cases.md` + 1. After delivery add a line to `cases.md` (number · date · title) and commit + push it, so the next session continues the count.

## Usage
Keep usage low: read the transcript before images, few frames, one render, short replies.
