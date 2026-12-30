# ps-video-player

**Your own design on the browser's own `<video>`**, or on a jPlayer you already have. Chapters, playlists, captions and eight looks. Nothing else to install.

**▶ [Use it live in your browser](https://app.p-stevenson.com/dev-tools/video-player/)** on app.p-stevenson.com. No sign-up, and nothing to install.

[Download](https://app.p-stevenson.com/dev-tools/video-player/#download) · [Examples](examples) · [All options](#all-options)

![A video with an orange play button, a dark bar under it and a list of four chapters](screenshots/basic.jpg)

- **It's still a real `<video>`.** Your captions, sources and tracking keep working
- **A second life for an old jPlayer.** Your jQuery and your playlist stay as they are
- **Chapters with pictures**, drawn from the video by itself
- **Eight finished looks**, and more than 50 settings to make it yours
- **Keyboard and screen reader support**
- One file, 53 KB (18 KB gzipped), with types for TypeScript

## Contents
[Quick start](#quick-start) · [On a jPlayer](#on-a-jplayer) · [The eight looks](#the-eight-looks) · [Examples](#examples) · [Playlists](#playlists) · [Functions](#functions) · [The player it gives back](#the-player-it-gives-back) · [All options](#all-options) · [Keyboard](#keyboard) · [React](#react) · [Security policy](#content-security-policy) · [Browsers](#browsers-and-testing) · [Questions](#questions)

## Quick start
The tag you already have, the script, and a few lines:

```html
<video id="tour" src="files/big-buck-bunny.mp4" poster="files/big-buck-bunny.jpg" preload="metadata" controls></video>
<script src="https://cdn.jsdelivr.net/gh/pstevenson-tools/ps-video-player@1.3.2/dist/ps-video-player.min.js" integrity="sha384-ukgJWbIi1JX1ho5N5fj8+4+oauvU7p/s8QswZRqJ0JPsOk+ejAwIfVXQ6fGG5DC6" crossorigin="anonymous"></script>
<script>
const player = PSVideoPlayer.skinVideo('#tour', {
  title: 'Big Buck Bunny',
  color: '#ff7a1a',
  chapters: '0:05 The big tree\n0:10 One big rabbit\n0:14 Three rodents\n0:20 One giant payback',
});
</script>
```

**Keep the word `controls` in there.** If the script ever fails to load, people still get the browser's own buttons.

**Rather keep the file on your own site?** Take `ps-video-player.min.js` from [`dist`](dist) and point the script tag at it. The [Video Player Maker](https://app.p-stevenson.com/dev-tools/video-player/) writes the whole snippet while you try colors.

| File in `dist` | For |
|---|---|
| `ps-video-player.min.js` | A normal script tag. Adds one global, `PSVideoPlayer` |
| `ps-video-player.js` | The same thing, readable. Works with `require`, too |
| `ps-video-player.mjs` | `import { skinVideo } from './ps-video-player.mjs'` |
| `ps-video-player.d.ts` | Types for TypeScript |

## On a jPlayer
[jPlayer](https://github.com/jplayer/jPlayer) hasn't had an update in years, but it still plays. If yours works, you don't have to tear it out today. Wait until it's ready, then put the skin on:

```js
$('#jquery_jplayer_1').on($.jPlayer.event.ready, function () {
  $(this).jPlayer('setMedia', { title: 'Big Buck Bunny', m4v: 'files/big-buck-bunny.mp4', poster: 'files/big-buck-bunny.jpg' });
  window.player = PSVideoPlayer.skinJPlayer(this, { color: '#ff7a1a', title: 'Big Buck Bunny' });
});

$('#jquery_jplayer_1').jPlayer({ supplied: 'm4v', solution: 'html', size: { width: '100%', height: 'auto' } });
```
![A jPlayer with the new skin: an orange play button and a dark bar](screenshots/jplayer.jpg)

The old buttons step aside, and come back if you call `stop()`.

- **Stay on jQuery 3.** jPlayer leans on parts that [jQuery 4 took out](https://jquery.com/upgrade-guide/4.0/). I test with jPlayer 2.9.2 on jQuery 3.
- **Set `solution: 'html'`** and delete the .swf file. Nothing plays Flash anymore.
- **Your jPlayer playlist still works**, and the skin follows along. Or hand the list to the skin, with the names jPlayer knows: `playlist: [{ title: 'The shop', m4v: 'shop.mp4' }]`.
- **Only sound?** Add `stage: false`.
- **More than one jQuery on the page?** Hand over the right one: `jQuery: jq3`.

**Starting a new page?** Skip jPlayer. Every browser has a video tag of its own now.

## The eight looks
Set `look` to a name. Any setting next to it wins.

<table>
<tr><td width="50%" valign="top"><img src="screenshots/look-classic.jpg" alt="dark, with one bright color"><br><b>classic</b>: dark, with one bright color</td><td width="50%" valign="top"><img src="screenshots/look-cinema.jpg" alt="black and gold, like a movie poster"><br><b>cinema</b>: black and gold, like a movie poster</td></tr>
<tr><td width="50%" valign="top"><img src="screenshots/look-paper.jpg" alt="cream, with bookish letters"><br><b>paper</b>: cream, with bookish letters</td><td width="50%" valign="top"><img src="screenshots/look-glass.jpg" alt="light blue, soft corners, a floating bar"><br><b>glass</b>: light blue, soft corners, a floating bar</td></tr>
<tr><td width="50%" valign="top"><img src="screenshots/look-comic.jpg" alt="yellow, with thick black lines"><br><b>comic</b>: yellow, with thick black lines</td><td width="50%" valign="top"><img src="screenshots/look-classroom.jpg" alt="white, with the list on the side"><br><b>classroom</b>: white, with the list on the side</td></tr>
<tr><td width="50%" valign="top"><img src="screenshots/look-bare.jpg" alt="no panel at all, so your page shows through"><br><b>bare</b>: no panel at all, so your page shows through</td><td width="50%" valign="top"><img src="screenshots/look-neon.jpg" alt="purple, with a pink and blue glow"><br><b>neon</b>: purple, with a pink and blue glow</td></tr>
</table>

## Examples
Each one is a working page in [`examples`](examples). To try them, run `npx serve` in this folder and open `/examples/`.

### A playlist with the list on the side
```js
const player = PSVideoPlayer.skinVideo('#series', {
  look: 'classroom',
  playlistName: 'Films',
  tab: 'playlist',
  playlist: [
    { src: 'files/big-buck-bunny.mp4', title: 'Big Buck Bunny', poster: 'files/big-buck-bunny.jpg', length: '0:33', chapters: '0:10 One big rabbit\n0:14 Three rodents' },
    { src: 'files/sintel.mp4', title: 'Sintel', poster: 'files/sintel.jpg' },
  ],
});
```
![The classroom look: the video on the left and a list of two films on the right](screenshots/playlist.jpg)

On a phone, the list moves under the video by itself:

<img src="screenshots/phone.jpg" width="320" alt="The same player on a phone, with the list of films under the video">

### A picture on every chapter
Cinema and Comic show the moment each chapter starts. For any other look, turn on `chapterStills`.

```js
const player = PSVideoPlayer.skinVideo('#film', {
  look: 'cinema',
  title: 'Big Buck Bunny',
  chapters: '0:05 The big tree\n0:10 One big rabbit\n0:14 Three rodents\n0:20 One giant payback',
});
```
![The cinema look: black and gold, with a picture from the film on each chapter](screenshots/tiles.jpg)

The player draws them once the list is nearly on screen. Rather pick your own? End the line with it: `1:12 The big idea | idea.jpg`.

### Buttons on the picture
```js
const player = PSVideoPlayer.skinVideo('#film', { title: 'Big Buck Bunny', bar: 'over', barStyle: 'float' });
```
![A film with a floating bar of buttons on top of the picture](screenshots/over.jpg)

### A design of your own
Start from the look that's closest.

```js
const player = PSVideoPlayer.skinVideo('#film', {
  look: 'paper',
  title: 'Sintel',
  color: '#1f5f4a',
  panel: '#eef3ea',
  borderColor: '#b9c9b4',
  goText: 'Watch the film',
  goAt: 'bottom',
  controls: 'play time gap rate sound full',
});
```
![A pale green player with a wide button that says Watch the film](screenshots/own-design.jpg)

## Playlists
**As a list.** Each video can have `src`, `title`, `chapters`, `poster`, `length` (seconds or `10:34`), `captions` (a .vtt file) and `language`.

```js
playlist: [
  { src: 'shop.mp4', title: 'The shop', poster: 'shop.jpg', chapters: '0:00 The door\n0:40 The saw' },
  { src: 'yard.mp4', title: 'The yard', poster: 'yard.jpg', captions: 'yard.vtt', language: 'en' },
]
```

**As text**, if that's easier to keep in a form or a CMS field:

```text
shop.mp4 | The shop | shop.jpg
0:00 The door
0:40 The saw
yard.mp4 | The yard | yard.jpg
```

## Functions
Everything is on `PSVideoPlayer`, or comes in with `import`.

| Function | What it does |
|---|---|
| `skinVideo(at, options)` | Puts the skin on a `<video>` or an `<audio>`: a selector or the element. Gives back [the player](#the-player-it-gives-back) |
| `skinJPlayer(at, options)` | Puts it on a jPlayer that's already running |
| `playerLooks` | The settings behind the eight looks |

## The player it gives back

```js
const player = PSVideoPlayer.skinVideo('#tour', { title: 'A walk through the shop' });
player.seek(72);
player.play();
```

| | What it does |
|---|---|
| `play()` `pause()` | Starts and stops it |
| `seek(seconds)` | Goes to a moment |
| `pick(index)` | Plays one from the playlist. The first is 0 |
| `set(options)` | Changes settings while it's running, such as `set({ color: '#1b6b4a' })` |
| `stop()` | Takes the skin off and leaves things as they were |
| `index` | Its place in the playlist |
| `element` | The tag underneath, for your own events |

Starting one player pauses the others on the page.

## All options
**None of them is required.** An empty default means it's worked out from the other settings.

### The video
| Option | Takes | Default | What it does |
|---|---|---|---|
| `title` | `string` |  | What the video is called. People who listen to the page hear it, so always fill it in. |
| `chapters` | `Chapters` |  | Lines like `1:12 The big idea`, or a list of `{ at, name, still }` with `at` in seconds. A line can end in a picture of yours: `1:12 The big idea \| idea.jpg`. |
| `playlist` | `Playlist` |  | More than one video: a list, or lines of text. See [Playlists](#playlists). |
| `tab` | `'chapters'` \| `'playlist'` | `'chapters'` | With chapters and a playlist, which tab is open first. |
| `next` | `boolean` | `true` | `false` stops the next video from starting when one ends. |
| `list` | `boolean` | `true` | `false` leaves the list of chapters out. The marks on the progress line stay. |
| `speed` | `boolean` | `true` | `false` leaves the speed button out. |

### Look and colors
| Option | Takes | Default | What it does |
|---|---|---|---|
| `look` | `'classic'` \| `'cinema'` \| `'paper'` \| `'glass'` \| `'comic'` \| `'classroom'` \| `'bare'` \| `'neon'` | `'classic'` | A finished design to start from. Any setting next to it wins. |
| `color` | `string` | `'#ff7a1a'` | The accent: the play button and the part already played. |
| `color2` | `string` |  | A second accent. It makes a blend with `color`. |
| `panel` | `string` | `'#0e0d10'` | The background. `transparent` for none. |
| `panel2` | `string` |  | A second background color, for a blend. |
| `ink` | `string` |  | Words and icons. Left empty, it turns black or white to suit the panel. |
| `on` | `string` |  | What's drawn on top of the accent. Left empty, it turns black or white. |
| `line` | `string` |  | The thin lines between the parts. |
| `track` | `string` |  | The part of the progress line that hasn't played. |
| `barColor` | `string` |  | Behind the buttons. |

### Words and frame
| Option | Takes | Default | What it does |
|---|---|---|---|
| `font` | `string` | `'system'` | `system`, `serif`, `slab`, `heavy`, `mono`, `rounded`, `narrow`, `page` (the font around it), or any CSS font. |
| `size` | `number` | `15` | Size of the words in px, up to 30. |
| `caps` | `boolean` | `false` | Capital letters. |
| `round` | `number` | `14` | Corners in px. |
| `border` | `number` | `0` | Border in px. |
| `borderColor` | `string` |  | Its color. |
| `shadow` | `'none'` \| `'soft'` \| `'deep'` \| `'hard'` \| `'glow'` | `'none'` | The shadow around it. |
| `inset` | `number` | `0` | Space around the picture in px, up to 80. |
| `pictureRound` | `number` | `0` | The picture's own corners in px. |
| `shape` | `string` | `'16/9'` | Shape of the picture, such as `16/9`, `4/3` or `9/16`. |
| `maxWidth` | `number` | `0` | Widest it gets in px. `0` fills the space. |
| `className` | `string` |  | A class of your own on the player, for your own CSS. |
| `fit` | `'contain'` \| `'cover'` | `'contain'` | `cover` fills the shape and trims the edges. |

### Before it plays
| Option | Takes | Default | What it does |
|---|---|---|---|
| `go` | `'circle'` \| `'soft'` \| `'square'` \| `'ring'` \| `'bare'` | `'circle'` | Shape of the big play button. |
| `goSize` | `number` | `84` | Its size in px, 44 to 200. |
| `goAt` | `'center'` \| `'bottom'` \| `'corner'` | `'center'` | Where it sits on the picture. |
| `goText` | `string` |  | Words in it, such as `Watch the film`. |
| `goColor` | `string` |  | Its color, if it shouldn't be the accent. |
| `goImage` | `string` |  | A picture of your own for a button. |
| `pulse` | `boolean` | `false` | A slow ring around the button. It stays still for people who asked for less motion. |
| `tint` | `string` | `'#000000'` | A color over the still picture. |
| `tintBy` | `number` | `0` | How strong the tint is, 0 to 100. |
| `still` | `'plain'` \| `'gray'` \| `'warm'` \| `'soft'` | `'plain'` | How the still picture is treated. |
| `cover` | `boolean` | `false` | Shows the title on the still picture. |

### The buttons
| Option | Takes | Default | What it does |
|---|---|---|---|
| `bar` | `'under'` \| `'over'` \| `'above'` | `'under'` | Where the buttons are. `over` puts them on the picture, and they step aside while it plays. |
| `barStyle` | `'flat'` \| `'float'` | `'flat'` | Flat, or a floating strip. |
| `controls` | `string` \| `string[]` | `'play seek time rate words sound volume full'` | Which buttons, in your order: `play` `back` `on` `prev` `next` `title` `time` `seek` `rate` `words` (captions) `sound` `volume` `full`, and `gap` for a space. What you leave out isn't there. |
| `buttons` | `'plain'` \| `'round'` \| `'square'` \| `'outline'` | `'plain'` | Shape of the buttons. |
| `buttonSize` | `number` | `44` | Their size in px, 36 to 64. Keep it at 44 or more for thumbs. |
| `playButton` | `'plain'` \| `'filled'` | `'plain'` | `filled` gives the play button the accent color. |
| `icons` | `'solid'` \| `'line'` \| `'bold'` \| `'sharp'` \| `{ [name: string]: string }` | `'solid'` | A set, or drawings of your own on a 24 by 24 grid: `{ play: 'M8 5v14l11-7z' }`. |
| `progress` | `'inline'` \| `'edge'` \| `'row'` | `'inline'` | The line that fills up: between the buttons, along the edge, or in a row of its own. |
| `thick` | `number` | `5` | How thick that line is in px, up to 40. |
| `ends` | `'round'` \| `'flat'` | `'round'` | Its ends. |
| `knob` | `boolean` | `false` | A round handle on it. |
| `time` | `'both'` \| `'now'` \| `'left'` | `'both'` | Time played and the length, only the time played, or the time left. |

### Chapters and playlist
| Option | Takes | Default | What it does |
|---|---|---|---|
| `lists` | `'under'` \| `'side'` \| `'left'` | `'under'` | Where chapters and the playlist go. Beside the video needs room, so on a phone they go under it. |
| `rows` | `'lines'` \| `'cards'` \| `'strip'` \| `'grid'` \| `'pills'` | `'lines'` | How the lists are laid out. |
| `tabs` | `'line'` \| `'pill'` \| `'block'` | `'line'` | Style of the two tabs. |
| `numbers` | `boolean` | `false` | Numbers the rows. |
| `stills` | `boolean` | `true` | Small pictures in the playlist. |
| `chapterStills` | `boolean` | `false` | Small pictures on the chapters: your own, or that moment drawn from the video. Cinema and Comic have them on. |
| `listHeight` | `number` | `280` | Tallest the list gets in px. `0` shows all of it. |
| `chaptersName` | `string` | `'Chapters'` | What the chapters tab is called. |
| `playlistName` | `string` | `'Playlist'` | What the playlist tab is called. |

## Keyboard
These work while the focus is in the player.

| Key | What it does |
|---|---|
| Space or K | Play and pause |
| J, L | Ten seconds back, ten seconds ahead |
| M | Sound off and on |
| F | Full screen |
| Arrow keys on the progress line | Five seconds back or ahead |
| Page Up, Page Down on the progress line | Thirty seconds ahead or back |
| Home, End on the progress line | The start, the end |

## React
Put it on when the component shows up, and `stop()` it when it leaves. This assumes you put `dist` where your build can find it.

```jsx
import { useEffect, useRef } from 'react';
import { skinVideo } from './ps-video-player.mjs';

export function Video({ src, poster, title }) {
  const video = useRef(null);
  useEffect(() => {
    const player = skinVideo(video.current, { title });
    return () => player.stop();
  }, [title]);
  // The extra <div> is for the player to move around in
  return <div><video ref={video} src={src} poster={poster} controls /></div>;
}
```

## Content Security Policy
If your site has one, it needs `media-src 'self'` for videos from your own site and `img-src 'self'` for their still pictures. If you load the player from jsDelivr, add `https://cdn.jsdelivr.net` to `script-src`. The [security policy maker](https://app.p-stevenson.com/dev-tools/security-policy-maker/) can write the whole line for you.

## Browsers and testing
Made for current versions of Chrome, Edge, Firefox and Safari. The styles use container queries and `color-mix()`, so a browser from before 2023 won't show it right.

- **Tested in:** Chrome on Windows, at desktop and phone sizes, and with jPlayer 2.9.2 on jQuery 3.
- **Not tested on:** a real iPhone. If something's off there, [open an issue](https://github.com/pstevenson-tools/ps-video-player/issues).

## Questions

### Is this the old Vintage Wine skin?
No. That was a free download of mine years ago, corks and all. This is a new one with a cleaner look.

### Does it need jQuery?
Only for jPlayer, which needs it anyway.

### How do I add captions?
Put a `<track kind="captions" src="tour.vtt" srclang="en">` inside your video tag, the normal way. A captions button shows up by itself.

### What about sound files?
Give it an `<audio>` tag, and it's only the bar. For something prettier, see the [Audio Player Maker](https://app.p-stevenson.com/dev-tools/audio-player/).

## Help and changes
Found a mistake? [Open an issue](https://github.com/pstevenson-tools/ps-video-player/issues), with a link to a page that shows it if you can. I answer when I'm able to.

These files are built from the source of my website, so I carry fixes over by hand instead of merging them here.

## More like this
- [Video Player Maker](https://app.p-stevenson.com/dev-tools/video-player/): set up this player on a page and copy the code
- [YouTube Player Maker](https://app.p-stevenson.com/dev-tools/youtube-player/) and [Audio Player Maker](https://app.p-stevenson.com/dev-tools/audio-player/): the same looks for YouTube and for sound
- [All the free developer tools](https://app.p-stevenson.com/dev-tools/) and [free courses](https://app.p-stevenson.com/courses/)

## License
[MIT](LICENSE). **Free for any project, paid client work included.** Keep the comment at the top of the file. That's my credit, and you don't have to show it on your page.

The license covers the code. jPlayer and jQuery belong to their own makers.

**The two films aren't mine.** They're trailers for *Big Buck Bunny* ((c) copyright 2008, Blender Foundation / [www.bigbuckbunny.org](https://peach.blender.org/about/)) and *Sintel* (© copyright Blender Foundation | [durian.blender.org](https://durian.blender.org/sharing/)), shared under [Creative Commons Attribution 3.0](https://creativecommons.org/licenses/by/3.0/). I made the files smaller. The screenshots show moments from them. Details are in [`examples/files/CREDITS.md`](examples/files/CREDITS.md).

Made by [Peter Stevenson](https://app.p-stevenson.com/).
