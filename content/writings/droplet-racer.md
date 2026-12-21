---
title: Building Droplet Racer with Claude Code
description: How I rebuilt the rainy backseat of an R19 in the browser with Claude Code (and two other agents), plus the full conversation - every prompt and every reply.
date: 2026-12-21
language: English
label: AI-written, supervised
poster: /writings/droplet-racer/poster.jpg
video: /writings/droplet-racer/droplet-racer.mp4
videoCaption: 20 seconds of the live site, rendered frame by frame. Sound is all generated in code.
---

Everyone has played this game. You're a kid in the back seat, it's raining, and you pick a drop and root for it until it merges with another one and wins (or disappears). I wanted to see how close I could get to that feeling in a browser - ideally close enough that it looks like real video.

[Droplet Racer](https://backseat.gulipad.com) is the result: the rear right window of a 1990s Renault 19 on a rainy Spanish motorway. Lorries overtake you and throw spray at the glass, overpasses stop the rain for a moment, and a late-90s radio plays from the dash. It's a single HTML file with WebGL2, no game engine and no libraries. Every sound except the radio is generated in code (yes, even the rain).

It took about two days, on and off, with 139 prompts and ~1,400 tool calls. Some things that worked for me:

## Make the agents compete

Claude orchestrated two other agents, Astra and Neon. For the hard parts (the cars, the interior, the lighting) both built a version, I picked, and then each one reviewed the other's work. The cross-reviews caught real bugs neither had found on its own.

## Ask for papers, not vibes

"It looks like a really high-end game" is honest feedback, but it doesn't tell anyone what to change. What moved the needle was asking for research first: perception studies on what makes a render read as real, and then real-time lighting papers to replace the hand-tuned light with actual physics.

## Sound design is (kind of) solved

This is the part that surprised me most. I think sound design for this kind of project is basically solved, because the models can now *listen*. Astra 6.3 takes audio as a native input, so Claude set up a loop: Astra gathered real recordings (rain on a roof, tyres on wet asphalt, wipers, and a YouTube clip of an actual R19 cabin at motorway speed), we rendered the game's own sound to a file with a fixed, repeatable scenario, and Astra listened to both side by side and told us what was off. Then it changed the code and listened again, for a dozen rounds or so.

The fun part is that nothing it hears ends up in the game. There are no samples at all (except the radio): every sound is white noise and a few oscillators, shaped in code. The engine is a ~3,240 rpm firing pattern in fifth gear, tuned by ear against that R19 recording, and a lorry passing is filtered noise moved around your head with distance and Doppler. Pretty cool.

## If it looks scripted, it probably is

The water pooling in the corner of the window was a keyframed animation at first, and it was obvious. The fix was always the same: make it part of the same simulation - same drops, same air, same gravity - and let the behaviour come out of it.

## Let it work while you sleep

A lot of this ran overnight. I'd leave instructions, go to bed and wake up to merged results with before/after screenshots.

Below is the full conversation, every prompt and every reply. I only redacted a few local addresses and references to other projects.
