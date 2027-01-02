# Pop-up Book: a 3D portfolio for writers

**[Try it live](https://blvckmen.github.io/popup-portfolio/)**, on a phone or a computer.

A free portfolio website that opens like a pop-up book. Each piece of writing has its own page, and a paper scene unfolds from it as the page turns.

![An open pop-up book: a paper street at night, with a lit bakery and a black cat](images/preview.jpg)

![A page turning, with one paper scene folding flat as the next one rises](images/preview-turn.jpg)

- **Real paper folding.** Every layer is hinged to both pages. As a page moves, the site works out where the paper has to go, so scenes rise and flatten as they do in a real book.
- **Turn it by hand.** Drag a page slowly, let it go halfway, or drag it back.
- **Pull the tabs.** Each scene does something: a lighthouse lights up, a street wakes, an owl comes out of its tree.
- **Made for reading.** The words open on a plain, comfortable sheet beside the scene. Poems keep their line breaks.
- **One file to edit.** Your writing goes in `content.js`. You don't need to know any 3D.
- **Made for thumbs.** A short swipe turns the page, and a tap opens the words.
- **Everyone can use it.** It works on phones and with a keyboard, and respects reduced motion. People without 3D get the same writing on a well-made ordinary page.
- **No build step, no tracking**, and nothing loaded from other sites.

Tilda Marrow, the writer in the example, is made up. So are her writing, the people in it and the places that published it.

## Make it yours

1. Press **Use this template** at the top of this page, or download the ZIP.
2. Open `content.js` in any text editor. Change the name and the words, and add your writing.
3. Change the marked lines at the top of `index.html`. Search engines and shared links read those. One of them is the picture people see when your link is shared: put your own address there, and your own picture in `images/preview.jpg`.
4. Double-click `index.html` to see it.

If the page says there's a mistake in `content.js`, undo your last change. It's nearly always a missing comma or quote.

**If something's wrong,** a yellow box tells you what: a picture that can't be found, a misspelt word, or a name left over from the example. Only you see it, on your own computer. With Node installed, `node check.js` gives the same list.

### Or let an AI assistant do it

Open the project in any AI assistant that can edit files, and paste this. It has its own guide in `AGENTS.md`.

```
Read AGENTS.md in this project, then help me make this portfolio mine.
Ask me for what you need, a few questions at a time. Use only what I tell you: don't invent clients, numbers, quotes or awards.
When you've finished, run the checker and tell me what's still sample text.
```

### Add a piece

```js
{
  id: 'my-story', scene: 'forest', title: 'My Story', kind: 'Short story', note: 'Where it appeared, 2026',
  line: 'A short line for|the bottom of the page',
  text: ['First paragraph.', 'Second paragraph.'],
  link: { name: 'Read the rest', url: 'https://example.com' }
},
```

- For a poem, add `verse: true`. Each item in `text` is a verse, and `\n` starts a new line.
- `link` is optional.
- Every piece has its own address, such as `yoursite.com/#my-story`. Add `/read` to open straight on the words.

The scenes are `harbour`, `street`, `forest`, `mountain` and `garden`. You can use one more than once.

### Use your own pictures

Give a piece two to four PNG pictures with see-through backgrounds, from the back of the scene to the front. They fold like the others.

```js
scene: { pictures: ['images/sky.png', 'images/town.png', 'images/people.png'], paper: '#F4F1FA', table: '#B7C4F0' },
```

Make them about 1600 pixels wide, with the scenery touching the bottom edge. Pictures at the back can be tall, and those at the front should be low. `paper` is the page colour and `table` is the colour behind the book.

Browsers block pictures in 3D scenes when you open a page from a folder. To check yours, run this in the folder and open http://localhost:8000:

```sh
python -m http.server
```

### Make a new paper scene

If you're comfortable with a little JavaScript, copy a scene in `scenes.js`. Each layer is a list of shapes with a colour. `paper.js` explains what they can do. Add your scene's name to the `known` list in `reader.js`.

### Letters in your name

The pop-up name covers most Western European letters. If yours has one it doesn't, such as ő, the pop-up shows the plain letter, and the rest of the site shows your name correctly.

## Put it online for free

**GitHub Pages:** in your copy, open Settings, then Pages. Under "Deploy from a branch", choose `main` and save. Your address appears there after a minute or two.

**Netlify, Vercel or Cloudflare Pages:** connect your copy. There is no build command, and the folder to publish is the main one.

## The files

| File | What it does |
| --- | --- |
| `content.js` | Everything you write. The only file you need to edit |
| `check.js` | Finds mistakes in `content.js` while you're editing |
| `AGENTS.md` | A guide for AI assistants |
| `index.html` | The page, and the text search engines read |
| `style.css` | Words, buttons and the reading sheet |
| `reader.js` | The controls, links and the page version |
| `book.js` | The book, light and camera |
| `scenes.js` | The pop-up scenes |
| `paper.js` | Cutting and folding |
| `lib/` | three.js and the letter outlines |

On slower devices the book lowers its own quality. To test one level, add `?quality=0`, `1` or `2` to the address. To see the page version, add `?page`.

## Licence

The code and paper scenes are MIT. Use them for anything, paid work included, and keep the `LICENSE` file with them. You can remove the "Design by" link: set `credit: false` in `content.js`.

It includes [three.js](https://threejs.org), under the MIT licence in `lib/three-LICENSE.txt`, and the [Caprasimo](https://github.com/docrepair-fonts/caprasimo-fonts) and [Literata](https://github.com/googlefonts/literata) typefaces, under the SIL Open Font License in `fonts/LICENSE.txt`.

Designed and made by [Daniel Obeng](https://danielobeng.dev).
