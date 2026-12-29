/* Pop-up Book portfolio template. Copyright (c) 2026 Daniel Obeng, danielobeng.dev. MIT licence. */
/* This is the only file you need to edit. Keep the quotes and commas where they are.
   Tilda Marrow is made up, and so is everything she has written. */
window.PORTFOLIO = {
  /* Put a | where your name should break into lines. */
  name: 'Tilda|Marrow',
  intro: 'I write stories, poems and reporting about places after dark.',
  start: 'Open the book',

  /* Your writing, one page of the book each. Four to eight is a good number.
     scene   the pop-up: 'harbour', 'street', 'forest', 'mountain' or 'garden'. To use your own pictures, see the README.
     line    a short line printed across the page. The | is the middle of the book.
     text    a list of paragraphs. In a poem, each item is a verse, and \n starts a new line. */
  writing: [
    {
      id: 'last-ferry', scene: 'harbour', title: 'The Last Ferry', kind: 'Poem', note: 'The Low Tide Review, 2025',
      line: 'It goes out empty|with every light on',
      verse: true,
      text: [
        'The last boat leaves with nobody aboard.\nThe crew still count us. None. They write it down.\nThe ramp comes up. The rope lands in its coil.',
        'I watch it from the wall with my hot chips,\nall forty windows lit for empty seats,\na dance hall going slowly out to sea.',
        'Somebody has to take it back, that\u2019s all.\nIt has to be there in the morning, for the nurse,\nthe boy who has the cello, and the bread.',
        'But look at it. It doesn\u2019t know it\u2019s late.\nIt carries all that light across the dark\nas if there were a person who had asked.'
      ]
    },
    {
      id: 'night-bakers', scene: 'street', title: 'The Night Bakers', kind: 'Reporting', note: 'Northbound, 2026',
      line: 'At two, one window|is awake',
      text: [
        'At ten past two, Orla Finch switches on one lamp, and Cutler Street has a middle again.',
        'She has not needed the big lights for years. She knows the shop by its sounds: the fridge, the drip, the oven ticking as it warms. The lamp is for other people. \u201cIf I sit in the dark, they think I\u2019m closed,\u201d she says. \u201cIf I put them all on, they think I\u2019m open.\u201d',
        'One lamp means come round the side.',
        'They do. By three, there are four people in the yard. A taxi driver takes two rolls and pays for six, because on Friday he paid for none. A woman in hospital shoes eats standing up. Nobody is asked what they are doing awake. It is the only shop I know where that question would be rude.',
        'I came to write about flour. The price has gone up three times this year, and Orla has a drawer of invoices to prove it. She showed me the drawer. Then she shut it with her hip and showed me the dough, which was the wrong way round to do things if she wanted a story about money.',
        '\u201cPut your hand on that,\u201d she said. It was warm, and it pushed back.'
      ],
      link: { name: 'Read the rest', url: 'https://example.com' }
    },
    {
      id: 'owl', scene: 'forest', title: 'What the Owl Kept', kind: 'Short story', note: 'From the collection Small Hours',
      line: 'Everything we lost|went to the same tree',
      text: [
        'The first thing to go was my father\u2019s watch, and we blamed my brother.',
        'Then it was a teaspoon, a brass key, one of the good earrings, and the bell from the cat, which came home silent and rather pleased. My mother drew up a list and stuck it to the fridge. By August it had two columns.',
        'It was my grandmother who worked it out. She did not say so. She only asked, one evening, whether anybody had thought of leaving something on purpose.',
        'So I put a silver button on the wall and sat up at the window in my coat. I must have slept. When I looked again the button had gone, and in its place, set down as neatly as a cup on a saucer, was a small grey bone, very clean.',
        '\u201cWell,\u201d said my grandmother in the morning, turning it to the light. \u201cThat seems fair.\u201d',
        'We crossed the watch off the list. It had not come back. But it no longer felt like something that had been taken from us. It felt like something we had sold.'
      ]
    },
    {
      id: 'weather-station', scene: 'mountain', title: 'Eleven Years of Rain', kind: 'Profile', note: 'Northbound, 2024',
      line: 'He writes the weather down|before it leaves',
      text: [
        'Every three hours, Piet Aldous goes outside to find out what everybody else will be told tomorrow.',
        'The hut stands where the path gives up. He has lived in it for eleven winters with a stove, a radio and a shelf of blue notebooks, and in that time he has missed one reading. He was having a tooth out. He is still annoyed about it.',
        'There are machines that do this now. One of them is bolted to his roof. It sends a number down the mountain every minute, and he checks it against his own the way you might check on a new colleague. \u201cVery good with wind,\u201d he allows. \u201cNo feeling for fog.\u201d',
        'I asked him what he had learned from eleven years of rain. He took the question outside with him and was gone for some time.',
        '\u201cThat it stops,\u201d he said, when he came back, and hung up his coat.'
      ],
      link: { name: 'Read the rest', url: 'https://example.com' }
    },
    {
      id: 'small-garden', scene: 'garden', title: 'How to Grow a Small Garden', kind: 'Poem', note: 'Printed on seed packets, 2023',
      line: 'Begin with one pot|and a bad idea',
      verse: true,
      text: [
        'Begin with one pot and a bad idea.\nPlant it too early. Everybody does.',
        'Go out and look at nothing, twice a day.\nTell it about your work. It has no news.',
        'Forget it for a week. This part is hard,\nbut there will be a week that does it for you.',
        'Then go out for some other reason, cross,\nwith washing, or a phone against your ear,\nand stop.',
        'Say to whoever it is on the phone,\nHang on. Hang on a minute.\nIt came up.'
      ]
    }
  ],

  /* The last page of the book. */
  about: {
    title: 'Write to me',
    line: 'I answer letters|in the order I love them',
    text: ['I\u2019m a writer of stories, poems and reporting. I work mostly at night, which turns out to be when most things happen.', 'I take on a few commissions each season, and I read aloud anywhere with a chair.'],
    email: 'tilda@example.com',
    facts: { Writes: 'Fiction, poems, features', Next: 'A second collection' },
    links: [{ name: 'Newsletter', url: 'https://example.com' }]
  },

  /* A small "Design by Daniel Obeng" link in the menu. Change true to false to remove it. */
  credit: true
};
