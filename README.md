# Young Pugwash: the website

https://youngpugwash.org

This folder is the whole website. It has no database and no build step. If you can change a text, you can change this website.

## Change something in five steps

1. Open the file here on GitHub, for example `events.html`.
2. Click the pencil ("Edit this file").
3. Change the text. Do not change the parts between `<` and `>`.
4. Click "Commit changes".
5. Wait two minutes and look at the website.

Did something go wrong? Click "History" above the file. Every old version is there.

## Where is what?

| I want to change | File |
| --- | --- |
| a group, or add a group | `groups.html`, then the map and the list in `index.html` |
| an event | `events.html`, and `index.html` for our own dates |
| a book, a film, a podcast, a game | `library.html` |
| the eight open questions | `topics.html` |
| a case | `nights.html` (recent) and `older.html` |
| the history | `history.html` |
| our results, the rules, the questions, the files | `about.html` |
| a language | for example `de.html` |
| colours and typefaces | the first lines of `style.css` |

## Add a group, an event or a book

Look for a comment like this and copy everything between the two comments:

```
<!-- GROUP: START. To add a group, copy from here ... -->
...
<!-- ... to here. GROUP: END -->
```

Paste it below and change the texts. For a new group, also add one window to the map: look for "THE WORLD" and copy one `<a ...></a>`. The two numbers are the place on the map in percent, from the left and from the top.

An event has `data-until="2027-03-25"`. After this day it disappears by itself. Our calendar file is `files/young-pugwash-2027.ics`. The dates of governments are in `events.html` too, between the comments GOVERNMENTS. Their calendar file is `governments-2027.ics`.

## Four rules for texts

1. Short sentences and simple words. Many readers learn English.
2. Every fact needs a source that a reader can open.
3. No names and no faces without a yes from the person.
4. We stay neutral between countries. In `topics.html`, both sides must be able to say: yes, this is our position.

## Languages

There are 20 languages. They include the six of the United Nations, the official languages of all countries with nuclear weapons, and an official language of every place that has a group. The 19 short versions do not have dates of events, so they stay correct for a long time. Is a sentence wrong? Change it in the file of the language.

## Two people should have the keys

At least two members should be owners of this GitHub organisation. If one person leaves, the website stays.

## Good to know

- The stars on the first page are true: the sky over Pugwash on the evening of 7 July 1957 (01:00 world time on 8 July). They come from the Hipparcos catalogue.
- The two lamps on the first page send the letter P in Morse code: short, long, long, short.
- The website uses no cookies, no trackers and no files from other servers.
- It follows the rules for people with disabilities (WCAG 2.2, level AA). Please keep the texts in `alt="..."`.
- Files that begin with `head-` are typefaces for headings in eight languages. They have only the signs of our headings. When you change a heading there, a typeface of the visitor's device fills the gaps.

Idea and website: [Joel Naoki Christoph](https://www.linkedin.com/in/joelchristoph). Typefaces: Literata, Sofia Sans and Noto (SIL Open Font License). Towns on the map: GeoNames (CC BY 4.0).
