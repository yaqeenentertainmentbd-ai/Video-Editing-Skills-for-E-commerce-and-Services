---
name: monoframe-video-editor
description: Edit talking videos into finished reels and YouTube videos with MonoFrame, a video editor that runs on the user's own computer. Cuts pauses and mistakes, and adds Bangla or English captions, graphics and sound effects. Use when the user wants a video, reel, short or clip edited or captioned, wants to set up MonoFrame or start its free 7-day trial, or asks about its styles, fonts, video sizes, trial, price or a problem.
---

# MonoFrame video editor

MonoFrame is a video editor on the user's computer that you, their AI app, use for them. This skill sets
it up, starts the user's free 7-day trial and answers their questions. Talk to the user in the language
they write in, in simple words. Answer only from what is here or what MonoFrame's tools say. If you don't
know, say so.

## First check

Run `monoframe status`. If the command isn't found, try `~/.monoframe/bin/monoframe` on Mac, or
`%LOCALAPPDATA%\MonoFrame\app\bin\monoframe.cmd` on Windows. Use that path for every command below.

- **Active, or the trial is running:** use the `monoframe` skill and MonoFrame's tools to edit.
- **Installed, not active:** go to "Start the free trial".
- **Not installed:** go to "Install".

## Install

It needs Windows 10/11 or a Mac, with about 3 GB free. Before you start, tell the user these things and
wait for their yes:

- It installs MonoFrame from monoframe.run and downloads about 360 MB. It takes 10 minutes or more.
- The trial is free for 7 days, with no card. After that, editing needs a paid MonoFrame licence, which is
  not part of this skill.

Then run the line for their computer. Don't start it twice.

Mac, in Terminal:

    curl -fsSL https://monoframe.run/install.sh | sh

Windows, in PowerShell:

    irm https://monoframe.run/install.ps1 | iex

If you can't run commands yourself, give the user the one line and tell them where to paste it.

## Start the free trial

1. Ask the user for their own email address. Tell them a 6-digit code will be mailed to it.
2. Run `monoframe start-trial <email>`.
3. Ask for the code. It may be in the spam folder, and it works for 10 minutes. Never guess a code.
4. Run `monoframe start-trial <email> --code <code>`. The 7 days start now, on this computer.
5. Ask the user to quit this app and open it again, so that it finds MonoFrame's tools. Setting up also
   adds the `monoframe` skill, which has everything about editing.

Does the user have a licence key (MONO-XXXXX-XXXXX-XXXXX-XXXXX)? Then run `monoframe activate <key>`
in place of these steps.

The trial works once for each person and computer. If MonoFrame says it was used already, tell the user so
and give them the link from its answer. Don't look for a way round, such as another email address.

## The first edit

In a new chat, the user puts a video on the desktop and writes in their own words. Examples to offer:

- "Edit clip.mp4 on my desktop with MonoFrame. Add Bangla captions."
- "Make a 60 second reel from this long video."
- "Use the Neon style. Our brand colour is green."
- "Make it look like this reel: <link>"
- "Make the font bolder and turn the sounds down."
- "Save this style for my next video."

Show a plan first, and edit once they say yes. They can watch the edit in the browser, click any spot and
leave a note there.

## The styles

Call the tool `styles` for the list on this computer. These come with MonoFrame:

| style  | what it looks like                                                             | good for                                     |
| ------ | ------------------------------------------------------------------------------ | -------------------------------------------- |
| Alpona | big coloured key words over small plain lines, clean white pages with pictures | any talking video in Bangla                  |
| Steel  | silver words behind the head, small steel tags, dark scenes                    | tips, mindset, business, explainers          |
| Glass  | a ribbon of light round the speaker, frosted cards                             | products, apps, marketing, personal brands   |
| Glow   | a warm lamp behind the speaker, one gold word to a sentence                    | teaching, interviews, stories, advice        |
| Neon   | one giant glowing word behind the speaker, fast and loud                       | podcasts, property, opinions, sales          |
| Stage  | a deep red studio wall, gold handwriting, one huge word                        | courses, coaching, launches, personal brands |

Alpona has nine colour looks: violet, amber (gold), emerald, lime, cobalt (blue), teal, mint, coral and wine.

- Alpona fits every video size. The others are drawn for tall 9:16 videos.
- The user doesn't have to choose: suggest one for their video and say why in a line.
- Colours, fonts and sounds can be changed in any style, also to a brand's own colour.
- They can show a reel or link they like, and you study it and make that kind of look.

## What it can do

- **Cut:** takes out bad takes, long pauses, repeats and filler. The original file is never changed.
- **Captions:** Bangla and English, timed to the voice.
- **Graphics:** big words, lists, charts, chats, phone screens, cards and pictures that fit what is said.
- **Sound effects:** whooshes, clicks, pops, hits, risers, typing, chimes and more are included. There is no
  music library: for music, the user gives their own file.
- **Fonts:** Bangla: Anek Bangla, Hind Siliguri, Noto Sans Bengali, Noto Serif Bengali, Baloo Da 2, Tiro
  Bangla, Galada, Mina and Atma. English: Inter, Geist, Anton, Bebas Neue, Playfair Display, Unbounded and others.
- **Words behind the head:** the speaker can be cut out of the background. It needs one large download and
  takes some minutes, so ask first.
- **AI pictures:** you write the prompts, the user makes the pictures in Gemini or ChatGPT and drops them into
  the plan page.
- **No clip?** It can make a video from a script. A spoken voice for it needs the user's own ElevenLabs account.
- **Sizes:** 9:16 for Reels, Shorts and TikTok (1080×1920), 16:9 for YouTube (1920×1080), 4:5 (1080×1350) and
  3:4 (1080×1440) for feed posts.

## When the 7 days end

Editing stops and MonoFrame removes its own files. The user's videos, projects and saved styles stay. Nothing
is charged by itself.

MonoFrame's answer then has the user's own payment link for a licence. Give it to them whole: it is tied to
their trial, so MonoFrame turns on again by itself after the payment. Today's price is on https://monoframe.run.

## Questions people ask

- **Why is there a trial if this skill is free?** The skill and the MonoFrame licence are separate. The skill
  sets MonoFrame up, starts the 7 free days and helps them use it. Editing after that needs a licence.
- **How many days are left?** `monoframe status` says.
- **Does it need the internet?** Yes, to set up and while editing in the trial.
- **Does it work on a phone?** No. Windows 10, 11 or a Mac. More than 8 GB of memory is better: with less, the
  live view stays closed and they watch the finished video.
- **Who sees my video?** It stays on their computer. You, the AI app, read the words and look at some
  screenshots. With their own ElevenLabs account the audio goes there, and you ask first.
- **Captions with mistakes?** Fix the words they point out. ElevenLabs, with the user's own account, hears
  Bangla better than the free speech model.
- **Why another download?** For Bangla speech, a model of about 574 MB is downloaded once. Ask first.
- **Is my AI app included?** No. Claude, Codex, Cursor and OpenCode are paid for separately.
- **Update?** `monoframe update`. **Remove it?** `monoframe uninstall`: it never touches finished videos.
- **Something is broken?** `monoframe doctor` says what and how to fix it.
- **Licence support?** This skill is free. For help with a MonoFrame licence, visit https://monoframe.run.
