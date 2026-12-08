---
name: raid-case-video
description: "Edit a short police/raid clip (COPS, bodycam, 3–4 min) into a ≤90 s vertical TikTok case video for CUFFED FILES in the approved RAID style (v4 · light design · big video · strong hook), plus its thumbnail. Use when the user sends a raid/arrest video, or says new video / نيو فيديو / فيديو جديد / فيديو شديد."
---

# RAID case video — v4 (short, light, strong hook)

The user (Arabic speaker, US-market TikTok channel CUFFED FILES) sends a **short** police clip (3–4 min, COPS / bodycam). Claude does everything: picks the moments, cuts, composes, subtitles, light motion graphics, SFX, thumbnail. Reply in Arabic, short. Never ask him to cut by timestamps.

## ★ THE TWO BASICS (owner, 8 Dec 2026 — above everything)
1. **Very strong videos, exactly like the first successful video** (the 1 Dec robbery-truck case: same design, motion graphics, hook, energy). Only changes allowed: shorter length (≤ 90 s) and keeping the TikTok zone empty / elements placed higher.
2. **Save usage** (sections 1 and 1b).

## 0. The four rules of v4 (user's latest orders — they override everything older)
1. **Final video ≤ 90 s** (target 60–85 s, owner 8 Dec 2026). Never longer. One story → one video (a long clip with several stories → several videos, section 2b). Motion graphics clean and excellent but FEW: no extra details, no clutter (the old long, over-detailed videos were wrong).
2. **Light design, at the top only.** No bottom panels, no clue grid, no lifts, no maps, no big polls. Only: background, header at the top, the video with its police light ring, subtitles, a few small stamps. Less design = less usage.
3. **Very strong hook** (section 3).
4. **Bottom = TikTok blind zone.** Nothing important below y = 1480 or right of x = 940 (TikTok writes the caption/username there and puts its buttons on the right). Everything is raised up and the **video is bigger** (section 4).

## 1. Save usage (very important)
- Look at the video **cheaply**: transcript first (faster-whisper `base.en`, word timestamps, pass a numpy array). Then **one** contact sheet (4×4 small frames with timecodes) — open more frames only where the transcript is unclear.
- Read on-screen captions (time/place) from one cropped full-res frame only.
- No FSRCNN upscaling unless the source is below 720p (then FSRCNN x2 on the kept segments only). Otherwise: `hqdn3d=1:1:3:3,scale=…:flags=lanczos,unsharp=5:5:0.8:5:5:0,eq=contrast=1.05:saturation=1.1`, crf 16.
- Test frames: render **4** stills (hook, normal, stamp moment, end card), put them in **one** grid image, look once.
- Single render pass (`--concurrency=2`), quiet logs (`2>&1 | tail -5`). Don't print long outputs.
- Collect the user's notes in one round; don't re-render for each small note. One conversation per video.

## 1b. MAXIMUM usage saving (user's standing order)
- Replies to the user: 1–3 short Arabic lines. No explanations, no progress commentary, no plans unless asked.
- Never open the same image or file twice. Never read big code files fully — edit with targeted replacements.
- Images opened per video: at most 3 (1 contact sheet, 1 test-frame grid, 1 thumbnail check), each small (≤1024 px).
- All commands silent: redirect logs to files, print only a final one-line status.
- Write the Remotion composition in one go from the template, then render; fix only real problems.
- No scheduled check-ins, no subagents, no web searches unless a fact on screen truly needs verifying.
- Don't ask questions unless something is truly blocking; pick the best option and say it in one line.

## 2. Pick the story (≤ 90 s)
Keep only the strong points, but the story must stay **clear** (who, what happened, how it ends). Structure:
- **0–3 s HOOK** (section 3)
- **~3–10 s SETUP**: why police are there (call, stop, warrant) — one sentence.
- **~10–70 s ESCALATION**: the 3–5 strongest moments in order (lie, discovery, run, resist, evidence found).
- **~70–85 s OUTCOME**: arrest / charge / funny last line.
- **last 3 s END CARD**.
Every cut must keep cause → effect. If a jump would confuse, add a small top caption ("MINUTES LATER…", "THEN THEY SEARCHED THE CAR") for 1.5 s. Know exactly what you keep and why — no random compression.

## 2b. Long clip with several stories (owner, 8 Dec 2026)
The owner may send ONE long video (any length: 1 story or 3–5+ stories, e.g. a COPS episode or a bodycam compilation). Claude splits it himself:
- From the transcript + one contact sheet, list the separate stories (new place / new suspect / new stop = new story). Do NOT message the owner about it: just work and deliver.
- **One video per story**, each a full v4 video (≤ 90 s, own hook, own CASE number, own thumbnail, own TikTok text, own Drive folder). Skip a story only if it is too weak or unsafe (section 8).
- **Parts (only for long or tangled stories that can't fit 90 s clearly):** split into PART 1 / PART 2 (/ PART 3 if needed), each ≤ 90 s. Every part must be strong on its own: its own hook and real action, never a part that is only filler or only the ending. **The ending (arrest/outcome) is never given in PART 1**: PART 1 ends on a cliffhanger + «PART 2 →» in the top zone; the outcome comes in the last part. Short, simple stories stay one video.
- Make them one after another in the same session, delivering each one as soon as it is ready.
- **Clear, not choppy:** the viewer must understand the story without the original. Each kept shot ≥ 3 s, never cut inside a sentence, keep cause → effect, use a 1.5 s top bridge caption for any time jump. Too many cuts = bad; same feel as the approved 8 Dec video (the robbery-truck case), just shorter.
- Same design as that approved video. The TikTok zone (y > 1480, and x > 940 below y 1100) stays EMPTY: no text, no stamps, no motion graphics there.

## 3. The hook (first 3 seconds decide everything)
- **Start in the middle of the most shocking moment** — the line or action that makes people stop (a lie caught live, a reveal, a run, a crazy excuse). No calm setup, no slow intro, first spoken word within 0.3 s.
- 2–3 shots in ≤ 4 s, each a complete short sentence.
- Big hook text at the top (2 lines, Anton, white + one word on a yellow block) that creates an **open question** answered only at the end: e.g. "HE SAID IT WASN'T HIS…" / "WAIT FOR WHAT'S IN THE BAG". Teasing is good; lying is not.
- Optional: a 0.3 s freeze + stamp on the key frame, one low boom SFX.
- Then jump back to the start of the story with a whoosh + flash.
- Write 3 hook options internally and pick the strongest; tell the user in one line which one you chose.

## 4. Layout (1080×1920, Remotion) — v4
- **Background** (fixed identity): royal-blue `GenBG` (gradient #123080→#0b1d52→#081538→#050c24, soft drifting orbs, faint dots, vignette). Pre-render once to a 540×960 loop video.
- **Top zone y 70–430** (one element at a time):
  - after the hook: `CASE #NN` yellow badge (left) · `⏰ time` badge (right) · title (Anton 70 px, max 2 lines) · pills `📍 place` `🚨 crime` (44 px).
  - during the hook: the hook text replaces the header.
  - bridging captions / one short RADIO line can replace the pills briefly.
- **Video (bigger)**: box **1040 × 800 at x = 20, y = 450**, radius 28, with the **rotating red/blue police light ring** (12 px conic-gradient border + soft glow, no flashing). Fill it by cropping the 16:9 source (cover); choose the crop x per shot so the main people/action stay inside. If a crop would cut a key person, show that shot full 16:9 inside the box with a blurred zoomed copy behind it.
- **Subtitles**: just under the video at y ≈ 1275–1440, groups ≤ 3 words, Anton 84 px uppercase, white + 9 px black stroke, current word yellow, small speaker tag above (OFFICER white / SUSPECT orange / WITNESS light blue). Keep them left of x 940.
- **Blind zone**: y > 1480 → background only. Nothing on the right edge x > 940 below y 1100.
- Small extras allowed (keep it light): REC dot + progress bar on the video, 3–4 stamps max per video (top-right of the video, 1.2 s, e.g. CAUGHT!/FOUND IT/LIE!/ARRESTED), white flash 0.12 s on cuts, a status chip in the header (ON SCENE → DETAINED → ARRESTED).
- **No shaking** of anything. Light stabilization only if the clip is very shaky (`vidstabdetect=shakiness=5` / `vidstabtransform=smoothing=12`).

## 5. Style
- Fonts: Anton (big text + labels), Barlow Condensed if needed. Colours: orange #FF6A00, yellow #FFD400, red #FF2D2D, light blue #9AE6FF, green #3DDC84; cards dark #1f1f1f→#0e0e0e.
- Sound: original audio only, **no music**. SFX very low (0.06–0.18): boom at hook and end, whoosh on cuts, one ding on a reveal. loudnorm I=-15 TP=-1.5.

## 6. End card (3 s, top half only)
Story question ("GUILTY OR SET UP?") + "💬 COMMENT" + "FOLLOW CUFFED FILES ➜" + the logo (≈260 px, pop-in). All above y 1480.

## 7. Thumbnail (fixed identity) — "BOOKED mugshot + Story vs Evidence"
Dark #14161b→#0b0c10 with a police height chart; "BOOKED!" yellow Anton 150 px + `CASE #NN` tag; mugshot 780×860 at (150,250) with 12 px white border; name placard (black, white border, −2°) with NAME/label + `PLACE · TIME`; two panels: blue "HIS STORY" + his excuse, red "THE EVIDENCE" + 3 clues, yellow "VS"; orange bottom question ("WHO'S LYING?"). Logo ≈130 px in a top corner. Sharpest suspect frame (Laplacian variance). Base code: `template/Thumbs.jsx` (approved variant index 10).

## 8. Content safety (highest priority — one mistake can kill the account)
Check before choosing and before rendering; when in doubt cut or skip, and tell the user why in Arabic.
- **Islam first:** no sexual topics at all (reject the story), blur immodest images, no alcohol/drug glorification, no music, no mocking religion, cut/mute swearing and never show it in subtitles.
- **TikTok:** no sexual words anywhere, nothing with minors in sensitive situations (blur any child), no gore/blood close-ups, no drug use shown, no weapon glorification, no slurs.
- **Privacy:** blur plates, house numbers, IDs, phone screens, documents, bystanders/victims/children; use "THE SUSPECT / THE DRIVER" unless the name was made public by the show.
- Hide the show's logo and burnt-in captions (blur-mask under our subtitles).

## 9. Zero-error checks (short)
- Never cut mid-sentence or inside a continuous action; snap cut edges to the quietest 10 ms between words; fade audio 0.03 s at edges.
- Print the segment list (words around each edge) and the grouped subtitle list once; fix mishears, merge split tokens (10 -4 → 10-4), hide garbled words, check speaker tags.
- Copy on-screen time/place exactly. Verify any charge/penalty you show.

## 10. Setup in a fresh session
- `npm init -y && npm i remotion@4.0.250 @remotion/cli@4.0.250 react@18 react-dom@18 @fontsource/anton @fontsource/barlow-condensed`; copy fonts to `public/anton.woff2`, `public/f/barlow-condensed.woff2`.
- Starting code: `template/Pawn.jsx` (CASE #01, v3 — keep GenBG, ring, header, subtitles, stamps, end card; **delete** the lifts, bottom challenge/clue grid, maps, polls, law card and apply the v4 layout above) and `template/Thumbs.jsx`. Logo: `template/cuffed_logo.png` → `public/cuffed_logo.png` (never alter it).
- SFX → `public/rsfx/`: `https://remotion.media/{whoosh,vine-boom,ding}.wav`.
- Render: `--browser-executable=/usr/bin/google-chrome --concurrency=2` (or Remotion's own Chrome if that path doesn't exist).
- If ffmpeg / faster-whisper / Chrome are missing, install them first (pip needs `--break-system-packages`).

## 11. Delivery
Send in one go: **MP4 + thumbnail JPG** + ONE ready-to-paste **TikTok caption** (all clean words), in this exact format (owner rule, 8 Dec 2026):
  1. Hook line, max ~80 characters (shows before "more"), with the main search keyword (e.g. "traffic stop", "bodycam", "arrest").
  2. 1–2 short sentences of context with words people search; whole caption ~150–300 characters before hashtags. Tease, never spoil the ending.
  3. A question that makes people comment ("Guilty or set up?").
  4. Last line only: exactly 5 hashtags = 2 broad (#police #bodycam) + 2 case-specific + #cuffedfiles. No random or extra hashtags.
Then save everything to Google Drive as CLAUDE.md says. Then a 2-line Arabic note: hook chosen + length. Save finished files in `output/CASE-NN/` too.
When the user gives a style note he approves, apply it now AND update this file.

## 12. Video tracker (only if the Artifact tools are available in this session)
Shared list: artifact "Cuffed Files – Video Tracker" (slug 2dd0ac74-7f33-4942-81ab-cdd14dd272bd), collection `videos`.
- "new video" without a file → db_query status=="available" orderBy n → reserve the lowest (db_write update + ifVersion {status:"reserved", reservedAt, chatUrl}; if refused take the next) → reply with number + topic + YouTube link only.
- File received → status "making" (or "skipped" + note). Delivered → status "ready", madeAt, caseNo, title, description, hashtags.
- Fewer than 5 "available" → add new safe topics (raw bodycam/COPS, short 3–4 min clips, no facecam/reaction).
If the tools are not available, skip this section and use `cases.md` for the case number.
