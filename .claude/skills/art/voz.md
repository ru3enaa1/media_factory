# The recorded voice: from the take to the video

Reference for `/art` and for the shift. It applies when a piece carries the voice of the
owner or of someone from the case. The real voice comes first; a generated or cloned voice
is the exception and the case decides it (section 5). Mixing with the music and the final
loudness are still in `movimiento.md`, section 8, "Sound".

## 1. The script that gets read

- At about 165 words per minute (`../shift/guion.md`, section 3).
- Pauses are marked in the script: `/` is a short pause (about 350 ms) and `//` a
  long one (0.7 to 1 second, between ideas). Mark the whole phrase, not a single
  word. The short pause is also where a subtitle group is cut.
- Figures are written as they are said, with how they look on screen next to them: "one
  hundred sixty-seven thousand (167,000)". That way the reader doesn't hesitate, and the
  subtitles match.
- Whoever is going to record reads it aloud once. What trips them up is rewritten before
  recording, not after.

## 2. Recording with a phone

- With the phone's voice recorder, not with a chat voice note, which compresses it.
- In a dry room: with curtains, clothes, cushions or a bed, no fan, fridge or
  TV. A kitchen or a bathroom sounds echoey.
- The phone a hand's width from the mouth and a little to the side, so the p's and b's
  don't pop. Always at the same distance.
- **Five seconds of silence at the start,** without talking or moving. It is the room
  tone, and it is used to fill the pauses between cuts (section 3).
- Read with the energy you want to hear. A flat take can't be fixed later.
- All in one go. If someone makes a mistake, they pause and repeat the whole sentence;
  the cuts are made later.

## 3. Cleaning and leveling

In this order, on the voice alone and before mixing:

1. **Trim.** Speech ends where the take drops 45 dB below its own peak,
   not at a fixed threshold: a fixed threshold cuts the final s's and the breaths.
   Leave 50 ms before the first word and 150 ms after the last.
2. **Remove the excess low end:** a high-pass at 80 Hz.
3. **Noise and s's, only if you can hear them.** Steady background noise is lowered with
   a gentle reduction; hissing s's, with a de-esser. There are no tested numbers
   yet: adjust by ear and record what works in `caso/ESTILOS.md`.
4. **Level by phrase, not with a fast compressor.** A slow leveling, in
   windows of about 400 ms, that brings each phrase toward the average, with a cap of about
   8 dB. Pauses and breaths are not raised. A fast compressor flattens the
   payoffs and raises the tails.
5. **Add presence, a little:** +1.5 dB on a low shelf at 250 Hz and +2 dB on a high
   shelf at 4 kHz, only if the voice sounds dull.
6. **A limiter at -1 dBFS.**
7. **The pauses between cuts carry the room tone,** with 40 ms fades. Digital
   silence sounds like a cut.
8. **The final loudness is measured in two passes on the finished mix,** from -16 to -14
   LUFS with the true peak at -1 dBTP or lower (`movimiento.md`, section 8). A single
   pass can drift 1 to 4 LU: the first measures and the second applies what was measured.

A starting ffmpeg chain, **to be tested by ear** before it is taken as good:

```
highpass=f=80,dynaudnorm=f=400:m=2.5,lowshelf=f=250:g=1.5,highshelf=f=4000:g=2,alimiter=limit=0.89
```

And the loudness, in two passes on the mix: first
`loudnorm=I=-15:TP=-1:LRA=11:print_format=json` to measure, and then the same with the
measured values (`measured_I`, `measured_TP`, `measured_LRA`, `measured_thresh`,
`offset`) and `linear=true`.

Until this chain lives in the engine's code, it is applied by hand before building
the video. No script promises the owner a cleanup the engine doesn't do. Once it has
been done by hand three times, it moves into the engine's code.

## 4. Subtitles with the voice

- **The text is the script's; only the timings are taken from the transcript.** The two
  sequences are aligned without capitals or punctuation. Words that don't match
  (a figure that was said in words) share their neighbors' time according to their length.
- **Automatic transcription starts words too early** over silence or
  music. Each start is moved to the first sustained stretch of voice, leaving 150 ms
  for the consonant. An adjustment under 150 ms is ignored, and one over 1.5
  seconds is only made if what is skipped is silence. Measure on the voice alone, never
  on the mix.
- In silences it invents words: those that fall in the final silence are removed
  (`movimiento.md`, section 8).
- In pieces that converse or are calm: at most 42 characters per line, two
  lines, 17 characters per second, and each group at least 1.2 seconds on screen.
  In fast ones, the groups of two to three words in `movimiento.md` rule.

## 5. Generated or cloned voice

The real voice is the starting point. Using a generated or cloned voice is decided by the
case in `caso/ESTILOS.md`, just like how much AI goes into the profile, and it is declared
as `caso/REGLAS.md` requires.

- **Only the voice of someone who authorizes it is cloned, and that is recorded:** the
  person reads aloud that it is their voice and that they authorize cloning it. The audio,
  the text and the date are saved. They can withdraw permission whenever they want, and
  then the sample and the cloned voice are deleted.
- **Never:** testimonials, customers' voices, a real person's voice without their
  permission, or impersonating anyone. A generated voice says nothing the person wouldn't say.
- Before cloning, the person has already recorded several pieces by hand: that way it is
  known how it should sound and there is something to compare against.
- **The sample:** 3 to 10 seconds, in the piece's language, dry and with the energy
  you want to hear. The cloner copies the room, and a flat sample clones flat.
  A longer sample isn't always better: each model says.
- **Check the model's license before using it for a business.** Some open voices
  have weights for non-commercial use only.
- If the tool offers an inaudible watermark, it stays on.

**The figure that speaks.** If a series' figure says something, it is animated with the
real recorded voice, from its image and the audio. Lips are never put on a generated human
face. On a real video of a person, only to correct a line, with their permission and
stated in the piece. The same holds for a digital double of a real person, with their face
or body: only with their permission, stated, and never to give a testimonial.
When reviewing: the lips close on p, b and m, the teeth don't smear and the
chin doesn't shake. If it comes out low-resolution, upscale it before using it.

## 6. The voice review

Before mixing, go through the voice track in 100 ms windows. These are flags to
listen at that point, not a grade:

| Flag | When it fires |
|---|---|
| Silence | -50 dBFS or lower for one second or more, outside the marked pauses |
| Too low or too high | 12 dB below or above the speech median for half a second |
| Clipped | Three or more samples stuck at the ceiling within one window |

And with the video built:

- Transcribe the final mix again and compare it with the script. If words get
  lost, the music is covering the voice: lower the bed.
- Listen once through the phone speaker and once with headphones.
- Confirm the file's real duration and format before calling it done.

## Where this comes from

- From VoiceStudio (public repository, AGPL-3.0 license), read in December 2026:
  its voice chain, its trimming, its subtitle alignment, its track review and
  its recorded permission for cloning. The ideas and the numbers were taken; the text is
  the factory's.
- From the public card of its default voice model: the 3-to-10-second sample and
  the non-commercial license of its weights.
- From Open Generative AI (public repository, MIT license): the lip-sync
  modes.
- From recording a case's first script with voice.
