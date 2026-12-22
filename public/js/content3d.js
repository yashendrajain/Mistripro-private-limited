/* Anekwa — texts and their places on the timeline.
   Everything a non-developer may want to edit lives in this file.

   `at(id, sec)` is a moment: `sec` seconds into the part called `id`. The parts are
   hero · in (the flight to the frame) · ch1 · ch2 · ch3 · out (back into the hall, now in ruins) · finale · return.
   Seconds are seconds of film, so a text that starts at at('ch2', 5.9) appears on the frame 5.9 s into chapter II. */
export function buildContent(at, end) {
  /* ---- Chapters (card, rail, overlay) ---- */
  const CHAPTERS = [
    {
      start: at('ch1', 0.35), end: at('ch2'),
      cardCaption: 'I/III, Foundation',
      thumb: 'assets/paintings/consummation-thumb.webp',
      overlay: {
        year: 'Chapter I',
        title: 'Foundation',
        label: ['Anekwa', 'Local Workforce', 'Construction & Craft'],
        image: 'assets/paintings/consummation.webp',
        alt: 'A sunlit classical harbour city from Thomas Cole’s public-domain series.',
        text: [
          'Every city and every home starts long before the final reveal. It starts with local people who understand material, proportion, and honest work.',
          'Anekwa was created around a simple idea: skilled hands deserve a clear way to be found, trusted, and hired for the work that matters.',
        ],
      },
    },
    {
      start: at('ch2'), end: at('ch3'),
      cardCaption: 'II/III, In Motion',
      thumb: 'assets/paintings/destruction-thumb.webp',
      overlay: {
        year: 'Chapter II',
        title: 'In Motion',
        label: ['Anekwa', 'On Site', 'Coordination & Timing'],
        image: 'assets/paintings/destruction.webp',
        alt: 'The harbour city under a dramatic storm from Thomas Cole’s public-domain series.',
        text: [
          'When work moves fast, coordination becomes everything. Delays happen when teams cannot find reliable specialists at the moment a site needs them.',
          'Clear discovery turns chaos into rhythm—putting the right craftsperson on the right task before small problems grow heavy.',
        ],
      },
    },
    {
      start: at('ch3'), end: at('out'),
      cardCaption: 'III/III, What Remains',
      thumb: 'assets/paintings/desolation-thumb.webp',
      overlay: {
        year: 'Chapter III',
        title: 'What Remains',
        label: ['Anekwa', 'Built to Endure', 'Mistri Pro'],
        image: 'assets/paintings/desolation.webp',
        alt: 'Quiet overgrown marble ruins under moonrise from Thomas Cole’s public-domain series.',
        text: [
          'Trends fade quickly, but well-built work stays standing. What people remember is the care left inside every joint, surface, and room.',
          'Through Mistri Pro, Anekwa works to make local skilled talent easier to discover, connect with, and hire across communities.',
        ],
      },
    },
  ];

  /* Card is hidden while the camera is between paintings. */
  const CARD_RANGES = [
    [at('ch1', 1.3), at('ch1', 11.8)],
    [at('ch2', 1.3), at('ch2', 8.9)],
    [at('ch3', 5.6), at('ch3', 9.6)],
  ];

  /* Rail is visible from the first painting to the way out. */
  const RAIL_RANGE = [at('ch1', 0.35), at('out', 0.4)];

  /* ---- Scenes (texts over the film) ----
     type 'title'  : small label + big title bottom left, paragraph on the right
     type 'center' : one line in the middle of the screen
     width         : paragraph width in design pixels (1440 grid): 244, the width of the painting card it stands under
     phoneWidth    : its width on a phone (390 grid), where every paragraph sits in the middle of the screen
     <br class="wide"> in a title breaks the line on a computer only */
  const SCENES = [
    {
      id: 'hero', type: 'title', ranges: [[0, at('in', 1.6)], [at('return', 4.84), end + 1]],   // also on at the very end, so the wrap to the top changes nothing
      label: 'Anekwa', title: 'Built by<br>Skilled Hands',
      body: 'One story. Three chapters. Scroll to step inside Anekwa.', width: 244, phoneWidth: 220,
    },
    {
      id: 'ch1', type: 'title', range: [at('ch1', 1.3), at('ch1', 3.8)],
      label: 'Chapter I', title: 'Foundation',
      body: 'Every structure begins with people who know stone, timber, and time.', width: 244, phoneWidth: 308,
    },
    {
      id: 'conqueror', type: 'title', range: [at('ch1', 4.9), at('ch1', 7.3)],
      label: 'Chapter I', title: 'The craft',
      body: 'Behind every finished wall is steady hands, clear timing, and local pride.', width: 244, phoneWidth: 308,
    },
    { id: 'sky', type: 'center', range: [at('ch1', 12.5), at('ch2', 0.5)], text: 'Then the work accelerates.', phoneWidth: 308 },
    {
      id: 'ch2', type: 'title', range: [at('ch2', 1.3), at('ch2', 4.3)],
      label: 'Chapter II', title: 'In Motion',
      body: 'Same site. Rising weight. Good work holds when teams find each other fast.', width: 244, phoneWidth: 335,
    },
    {
      id: 'statue', type: 'title', range: [at('ch2', 5.9), at('ch2', 8.9)],
      label: 'Chapter II', title: 'The weight<br>of building',
      body: 'Without the right hands in place, even strong plans stand unfinished.', width: 244, phoneWidth: 308,
    },
    { id: 'water', type: 'center', range: [at('ch2', 9.9), at('ch3', 3.4)], text: 'And then, only the work built well remains.', phoneWidth: 220 },
    {
      id: 'ch3', type: 'title', range: [at('ch3', 5.6), at('ch3', 7.3)],
      label: 'Chapter III', title: 'What Remains',
      body: 'Trends fade. Crowds move on. Solid structure is still standing.', width: 244, phoneWidth: 320,
    },
    {
      id: 'column', type: 'title', range: [at('ch3', 7.6), at('ch3', 9.6)],
      label: 'Chapter III', title: 'The last column',
      body: 'What is built with care becomes the anchor for whatever comes next.', width: 244, phoneWidth: 308,
    },
    {
      id: 'finale', type: 'title', range: [at('out', 3.9), at('return', 0.55)],
      label: 'Anekwa', title: 'Every city remembers <br class="wide">who built it well.',
      body: 'Anekwa brings skilled local talent closer to the work that matters.', width: 244, phoneWidth: 320,
      bodyRange: [at('out', 3.9), at('finale', 3.1)],   // paragraph gives way to the button
    },
  ];

  /* "Watch again" is offered in the ruined hall. Scrolling on does the same as the button. */
  const AGAIN_RANGE = [at('finale', 3.1), at('return', 0.55)];

  /* How long the button takes to play the return to the first hall, in milliseconds. */
  const AGAIN_MS = 5200;

  /* The scroll hint reads "watch again" from the way out of the last painting until the first hall is back. */
  const HINT_AGAIN_RANGE = [at('out', 3.9), at('return', 4.84)];

  /* The painting may not be touched: where the cursor says so (the two halls at rest). */
  const TOUCH_RANGES = [[0, at('in', 1.2)], [at('out', 4.2), at('return', 0.9)], [at('return', 4.84), end + 1]];

  return { CHAPTERS, CARD_RANGES, RAIL_RANGE, SCENES, AGAIN_RANGE, AGAIN_MS, HINT_AGAIN_RANGE, TOUCH_RANGES };
}
