# CUFFED FILES — TikTok police case videos

This repo holds everything for the CUFFED FILES channel (US police / raid case videos).
The user speaks Arabic (Algerian darija): always reply in Arabic, short and clear.

## What to do
- When the user says **new video / نيو فيديو / فيديو جديد / فيديو شديد**, or attaches a video, or puts a video in `inbox/`:
  follow `.claude/skills/raid-case-video/SKILL.md` exactly (v4: ≤ 90 s, light design at the top, big video, very strong hook, empty TikTok zone at the bottom).
- If the clip is long with several stories: split it and make one video per story (SKILL.md section 2b), one after another.
- If he says "new video" without a file: ask him in one line to send the clip (3–4 min).
- Base code is in `template/` (Pawn.jsx = video, Thumbs.jsx = thumbnail, cuffed_logo.png = channel logo).
- Work in `work/` and put finished files in `output/CASE-NN/` (both git-ignored: videos are not committed). Send the MP4 + JPG to the user.
- Case number = last number in `cases.md` + 1. After delivery add a line to `cases.md` (number · date · title) and commit + push it, so the next session continues the count.

## Google Drive archive (do this automatically after every delivery)
The owner posts from his phone using Google Drive. After sending him the MP4 and texts:
1. List the CUFFED FILES folder `1F3_ztl9MgNByYD5jCOSyPFyNNvvYVdY2` with the Google_Drive search_files tool
   (query `parentId = '1F3_ztl9MgNByYD5jCOSyPFyNNvvYVdY2' and mimeType = 'application/vnd.google-apps.folder'`).
   N = highest X in folder titles `CUFFED_FILES_vX` + 1 (1 if none). NAME = `CUFFED_FILES_vN`.
2. Create folder NAME there (contentMimeType `application/vnd.google-apps.folder`) and put in it:
   - `NAME - thumbnail.jpg`: copy the rendered thumbnail to `/home/claude/`, `sha256sum` it, create_file with base64Content
     `sha256:<hex>:/home/claude/<file>.jpg`, contentMimeType `image/jpeg`, disableConversionToGoogleType true (file reference, never real base64).
   - `NAME - TikTok.txt`: only the TikTok caption (textContent, contentMimeType `text/plain`, disableConversionToGoogleType true).
   Do NOT upload the video (the connector carries only ~7.5 MB; never compress it): the owner downloads it from the chat and puts it in the folder himself.
3. Tell him in one line: «📁 Drive: CUFFED FILES / NAME — ارفع الفيديو في هذا المجلد».

## Usage
Keep usage low: read the transcript before images, few frames, one render, short replies.
