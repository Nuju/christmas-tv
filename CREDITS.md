# Credits

## Music

All four recordings are by Kevin MacLeod (incompetech.com).

Licensed under Creative Commons: By Attribution 4.0
https://creativecommons.org/licenses/by/4.0/

License information: https://incompetech.com/music/royalty-free/licenses/

Attribution guidance: https://incompetech.com/music/royalty-free/faq.html

### Wish Background

Kevin MacLeod (incompetech.com)

Track: https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100391

Original MP3: https://incompetech.com/music/royalty-free/mp3-royaltyfree/Wish%20Background.mp3

File name for regeneration: `originals/wish-background.mp3`
(47,129,112 bytes, SHA-256 `6ae97ac914cbb6d25ea5062f9b43fda6828fe5228cae62e27c780f616cf57fec`)

Duration listed by the author: 19 minutes 34 seconds. Accessed 2026-10-06.

### Deck the Halls A

Kevin MacLeod (incompetech.com)

Track: https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100263

Original MP3: https://incompetech.com/music/royalty-free/mp3-royaltyfree/Deck%20the%20Halls%20A.mp3

File name for regeneration: `originals/deck-the-halls-a.mp3`
(9,738,607 bytes, SHA-256 `5db9db19ac2c6ac190e5d26149821107d70e9e035112fe8dcc8b9205a782275e`)

Duration listed by the author: 4 minutes 7 seconds. Solo piano arrangement.
Accessed 2026-10-09.

### It Came Upon a Midnight Clear

Kevin MacLeod (incompetech.com)

Track: https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100191

Original MP3: https://incompetech.com/music/royalty-free/mp3-royaltyfree/It%20Came%20Upon%20a%20Midnight%20Clear.mp3

File name for regeneration: `originals/it-came-upon-a-midnight-clear.mp3`
(9,567,470 bytes, SHA-256 `886c5d63c54163a18f66695996cc5cc6f66450d863db9f4f1c7b4ae15c9b4c2a`)

Duration listed by the author: 4 minutes 26 seconds. Piano, violin and English horn.
Accessed 2026-10-09.

### Angels We Have Heard

Kevin MacLeod (incompetech.com)

Track: https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100329

File name for regeneration: `originals/angels-we-have-heard.mp3`
(4,759,862 bytes, SHA-256 `8d903749ed48fde2f3439d75b734d6ebeff1c99ee9f3893ea3a602e1628c8899`)

Downloaded from the track page above by the site owner and supplied on
2026-11-16. The file's own tags give the title "Angels We Have Heard", artist
Kevin MacLeod, composer Traditional, comment incompetech.com. Measured
duration: 2 minutes 26 seconds. The track page could not be opened from the
environment where this entry was written, so the title and duration here come
from the file itself.

### Original files

Since 2026-12-19 the original MP3 recordings are no longer stored in this
repository, to keep its size down; they remain in its Git history. Download
them from the sources above (Angels We Have Heard from its track page), save
them under `originals/` with the file names above, and run
`python3 scripts/prepare-tv-audio.py` to regenerate the playback files. The
sizes and SHA-256 values above identify the copies the playback files were
made from; a re-download may differ if the author updates a file.

### Playback

The player uses compatibility versions in `assets/tv/`, produced from the
original recordings with `scripts/prepare-tv-audio.py`. These versions have been re-encoded and their
playback levels have been reduced; the music, arrangement and duration have not
been intentionally changed.

Each track has a constant-bitrate MP3 version using 48 kHz stereo, without the
original embedded artwork or legacy metadata. The bitrate targets are 80 kbps
for the long Wish Background recording and 160 kbps for the three shorter
recordings. The smaller Wish version trades some audio fidelity for lower
download size; the full-quality original is available from the source above.

AAC playback files and the format switch were removed after the user reported
audible noise from AAC on their television on 2026-10-10. The player now uses
MP3 only; existing MP3 files are unchanged. On 2026-11-14 the user confirmed
that playback on their television no longer has audible noise.

The playback gains are applied inside the MP3 versions: 35% for Wish
Background, 50% for Deck the Halls A, 75% for It Came Upon a Midnight Clear,
and 25% for Angels We Have Heard, which is a much louder recording.
The audio element uses volume 1 to avoid applying the reduction twice and to
keep these levels on TVs that ignore the element's volume property. The selected
track repeats. Its title, author, source link, CC BY 4.0 link and notice of the
re-encoding/volume adjustments remain visible when the controls fade out.

Track metadata source: https://incompetech.com/music/royalty-free/pieces.json

## Illustration

Background made with the built-in OpenAI image generation tool for this page.
Prompt summary: a warm ivory gouache Christmas card with evergreen branches,
red ribbons, a decorated tree and two cuddling rabbits, with an empty center
for the names. The page displays `assets/christmas-background.jpg`, a JPEG
re-encoding of the generated PNG at the same size (1672 x 941). Since
2026-12-19 the PNG (2,267,736 bytes, SHA-256
`c44b08d5654a7b5283397ef8f2f37756d0dbe1fbcfd3a5cce35552ef3fbefe9c`) is kept
outside this repository by the site owner; it remains in the Git history.

## Font

Delius — Natalia Raices and Igino Marini.
Bundled unmodified under the SIL Open Font License 1.1.
The full copyright notice and license are in assets/fonts/OFL.txt.

Source: https://github.com/google/fonts/tree/main/ofl/delius
