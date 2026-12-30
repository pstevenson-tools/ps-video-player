/** Everything about how a video player looks. Leave out what you like as it is. */
export type VideoLook = {
  /** A finished design to start from. The settings next to it win. */
  look?: 'classic' | 'cinema' | 'paper' | 'glass' | 'comic' | 'classroom' | 'bare' | 'neon';
  /** The accent: the play button and the part already played. Any color. color2 makes a blend with it. */
  color?: string;
  color2?: string;
  /** The background, "transparent" for none. panel2 makes a blend with it. */
  panel?: string;
  panel2?: string;
  /** Words and icons. Black or white to match the panel, unless you say so. */
  ink?: string;
  /** What's drawn on top of the accent */
  on?: string;
  /** Thin lines between the parts */
  line?: string;
  /** The part of the progress line that hasn't played */
  track?: string;
  /** Behind the buttons */
  barColor?: string;
  /** system, serif, slab, heavy, mono, rounded, narrow, page (the font around it), or any CSS font */
  font?: string;
  /** Size of the words in px */
  size?: number;
  caps?: boolean;
  /** Corners in px */
  round?: number;
  /** Border in px */
  border?: number;
  borderColor?: string;
  shadow?: 'none' | 'soft' | 'deep' | 'hard' | 'glow';
  /** Space around the picture in px, and the picture's own corners */
  inset?: number;
  pictureRound?: number;
  /** Shape of the picture, such as "16/9", "4/3" or "9/16" */
  shape?: string;
  /** cover fills the shape and trims the edges. Not for YouTube. */
  fit?: 'contain' | 'cover';
  /** Widest it gets in px. 0 fills the space. */
  maxWidth?: number;
  /** The big play button */
  go?: 'circle' | 'soft' | 'square' | 'ring' | 'bare';
  goSize?: number;
  goAt?: 'center' | 'bottom' | 'corner';
  /** Words in it, such as "Watch the film" */
  goText?: string;
  goColor?: string;
  /** Your own picture for a button */
  goImage?: string;
  pulse?: boolean;
  /** A color over the still picture, 0 to 100 strong */
  tint?: string;
  tintBy?: number;
  still?: 'plain' | 'gray' | 'warm' | 'soft';
  /** Shows the title on the still picture */
  cover?: boolean;
  /** Where the buttons are. "over" isn't possible on YouTube, so there it means "under". */
  bar?: 'under' | 'over' | 'above';
  barStyle?: 'flat' | 'float';
  /** Which ones, in which order: play back on prev next title time seek rate words sound volume full, and gap for a space */
  controls?: string | string[];
  buttons?: 'plain' | 'round' | 'square' | 'outline';
  buttonSize?: number;
  playButton?: 'plain' | 'filled';
  /** Or your own drawings on a 24 by 24 grid: { play: 'M8 5v14l11-7z' } */
  icons?: 'solid' | 'line' | 'bold' | 'sharp' | { [name: string]: string };
  /** The line that fills up: between the buttons, along the edge, or in a row of its own */
  progress?: 'inline' | 'edge' | 'row';
  thick?: number;
  ends?: 'round' | 'flat';
  knob?: boolean;
  time?: 'both' | 'now' | 'left';
  /** Chapters and playlist: under the video, or beside it when there's room */
  lists?: 'under' | 'side' | 'left';
  rows?: 'lines' | 'cards' | 'strip' | 'grid' | 'pills';
  tabs?: 'line' | 'pill' | 'block';
  numbers?: boolean;
  /** Small pictures in the playlist */
  stills?: boolean;
  /** Pictures on the chapters, too: your own ("1:12 The big idea | idea.jpg"), or that moment drawn from the video. YouTube only takes your own. */
  chapterStills?: boolean;
  /** Tallest the list gets in px. 0 shows all of it. */
  listHeight?: number;
  chaptersName?: string;
  playlistName?: string;
  /** A class of your own on the player, for your own CSS */
  className?: string;
};
/** The finished designs by name, to look at or to build on */
export const playerLooks: Record<NonNullable<VideoLook['look']>, VideoLook>;
/** A list, or lines of text like "1:12 The big idea". A line can end in a picture: "1:12 The big idea | idea.jpg" */
export type Chapters = string | { at: number; name: string; still?: string }[];
/** A list, or lines of text: "talk.mp4 | The title | talk.jpg", and under it its chapters, such as "1:12 The big idea" */
export type Playlist = string | {
  /** The file */
  src: string;
  title?: string;
  chapters?: Chapters;
  poster?: string;
  /** Shown in the list: seconds, or "10:34" */
  length?: number | string;
  /** A .vtt file */
  captions?: string;
  language?: string;
}[];
/** For a jPlayer: the names setMedia takes, such as { title, m4v, poster } */
export type JPlaylist = string | { title?: string; chapters?: Chapters; poster?: string; length?: number | string; [format: string]: unknown }[];
export type VideoOptions = VideoLook & {
  title?: string;
  chapters?: Chapters;
  /** More than one video */
  playlist?: Playlist;
  /** Which tab is open first. "chapters" unless you say so. */
  tab?: 'chapters' | 'playlist';
  /** false: don't start the next one when a video ends */
  next?: boolean;
  /** false hides the list of chapters under the bar */
  list?: boolean;
  /** false hides the speed button */
  speed?: boolean;
};
export type Player = {
  play(): void;
  pause(): void;
  seek(seconds: number): void;
  set(options: Partial<VideoOptions>): void;
  /** Takes the skin off and leaves things as they were */
  stop(): void;
  /** Plays one from the playlist. The first is 0. */
  pick(index: number): void;
  readonly index: number;
  element: HTMLElement;
};
/** Puts the skin on a <video> or <audio> tag */
export function skinVideo(at: string | HTMLMediaElement, options?: VideoOptions): Player;
/** Puts the skin on a jPlayer that's already running. stage: false for one that only plays sound. */
export function skinJPlayer(at: string | HTMLElement, options?: Omit<VideoOptions, 'playlist'> & { playlist?: JPlaylist; stage?: boolean; jQuery?: unknown }): Player;
