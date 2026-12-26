# Young Pugwash: guide to the website

This website is a shared front door for all Student and Young Pugwash groups in the world. Every group keeps its own name, logo and website. Volunteers from the European network (EuSYP) made this page.

You do not need to know how to code. There are five pages:

- `index.html`: the first page with the groups, the next event and "Who is who"
- `nights.html`: eight new stories, from 2021 to 2026
- `older.html`: eight older stories, from 1925 to 2016
- `history.html`: eleven moments, from 1955 to today
- `links.html`: texts, events, organisations and people

## Where the website is

The address is `https://eusyp.github.io`. The files are on GitHub, in the organisation `eusyp`, in the repository `eusyp.github.io`. GitHub shows a change on the website after a few minutes.

Please invite two people from other groups: open the page of the organisation, "People", "Invite member". Give them the role "Owner". Then the website does not depend on one person.

## When the group has said yes

1. In all five pages, delete the line with `noindex`. Before that, search engines leave the pages out.
2. Is there a shared email address now? Search for `office@isyp.org` in all pages and change it where you want. Until then, these messages go to ISYP. Please ask ISYP first.
3. Do you want an address that fits all groups? On GitHub, the owners can give the organisation a new name, for example `youngpugwash`. Then the repository needs the name `youngpugwash.github.io`. The old address stops working, so do this before you share the page widely. Change the address in the line with `og:image` in all pages too.
4. Or buy your own address, for example one that ends with `.org`. Write it in "Settings", "Pages", "Custom domain". GitHub shows the next steps.

## Change a text

Open the page on GitHub. Choose the pencil. Change only the words between `>` and `<`. Choose "Commit changes".

## Add something: copy one block

Every block begins with `START` and ends with `END`. Copy everything from the first line to the last line. Paste it below the last block. Then change the words and the link.

| What | File | Search for | Good to know |
|---|---|---|---|
| A group | `index.html` | `GROUP: START` | See "The groups and the map" below. |
| The next event | `index.html` | `EVENT: START` | Write the place twice. The second one is its light on the water. Write the number of its letters after `--letters:`. |
| A story | `nights.html` | `STORY: START` | See "The stories" below. |
| An event for the train | `links.html` | `EVENT: START` | Order by date. For a place with more than 7 letters, write `<li style="--letters:9">` with the number of letters. The train has space for five events. |
| A text | `links.html` | `TEXT: START` | The word after `class` gives the colour, for example `ai` or `climate`. `ours` is for our own texts. |
| An organisation | `links.html` | `DOOR: START` | The pictures begin with `door`. |
| A moment | `history.html` | `MOMENT: START` | Write the source below the text. The pictures begin with `room`, `thing` or `way`. |
| A person | `links.html` | `PERSON: START` | Only people from history or with a public prize. No faces, no members of our groups. The pictures begin with `thing`. |

Events leave by themselves: `data-until` is the last day. After this day, the event disappears from the train. On the first page, "Next event" becomes "Last event".

The report from Pisa is ready in `links.html`. Search for `The report from Pisa`. Put the PDF into a new folder `files` with the name `pisa-2026.pdf` and delete the two lines that say so.

Click on all links twice a year. Then change the date at the end of `links.html`, `nights.html`, `older.html` and `history.html`.

## The groups and the map

Every group decides what its window says. Ask the group before you change its text. If you do not know much about a group, write one true sentence and a link.

To add a group:

1. Copy one block `GROUP: START`. Keep the alphabetical order. Then no group comes first by choice. Write one new word after `id=`, for example `id="brazil"`, and the same word after `href="#`.
2. After `data-near=`, write the country, its name in its own language and its big cities. A visitor who types one of them sees the way to this group.
3. Search for `THE WORLD`. Copy one `<a href="#...">`. Write the same word there and the name of the country after `data-name=`. `left` is the way from the left side, `top` is the way from the top. Look at the map and change the two numbers until the window is in the right place.
4. The number of groups is in the text too. Search for `twenty`.
5. In the last scene, add "Good morning" in the new language. Search for `class="greet"`.

On a phone, the page shows only the names of the groups. One tap opens the window. Each group has its own address, for example `eusyp.github.io/#italy`. Its window is then lit.

## The clocks

Six clocks show where the world works on the eight subjects. To change a city, search for `THE CLOCKS`. `data-zone` is the time zone, for example `Asia/Tokyo`. At night, the clock is lit.

## The stories

`nights.html` has one new story for each subject. `older.html` has one older story for each subject. Each story has seven parts: the hour, the place, what was known at that hour, one question, two answers, what happened, the sources. Please keep four rules:

1. Every fact is in one of the sources. Read the source yourself. Do not write a number that is not there.
2. Is the case new? Wait for a report from the people who were there, from investigators or from scientists. Leave out everything that a court still has to decide.
3. Before the question, write only what was known at that hour.
4. The question has no easy answer. No country, no company and no group looks stupid.

A new story: copy a whole block from `STORY: START` to `STORY: END`. The drawing is inside. Write a new word after `id=`, for example `id="story9"`. After `data-choose=`, write the two answers with a line between them: `Yes|No`. After `data-they=`, write what the people in the story did, for example `No`. Above, in "The hours", copy one line for it. Change the word "Eight" below the title. At the end of each story, a link leads to the other story about the same subject. Change this link too.

Once a year, look for newer cases. Put the new story into `nights.html`. Copy the block that it replaces to `older.html` and give it a new word after `id=` there. Then check the links in the cards on the first page.

The visitor chooses an answer and the light goes on. At the end, the page shows all decisions. "Ask a friend" makes a link with the answers inside. The friend answers the same questions and sees where they disagree. A second link takes the answers back. The website does not store the answers. They stay in the browser tab. The file `nights.js` does this. If it is missing, the stories still open with "Turn on the light".

The first page shows one story, a different one every day. On the date of a story, it shows this story: `data-day="12-17"` means 17 December. To add your story there, search for `TONIGHT` in `index.html` and copy one `article`. Its two answers are links: `?a` is the first answer, `?b` is the second one.

For a meeting or a lecture, print `nights.html` or `older.html`. The print has all answers and no pictures. Each story has its own address, for example `eusyp.github.io/nights.html#ai`.

## The morning post

Near the end of `index.html`, three letters speak to teachers, experts and funders. Search for `THE MORNING POST` to change them.

## One light, one address

Visitors choose a light. Then the first page and the links show this subject. Each subject has its own address. Use it in posts and in emails to teachers or funders:

`eusyp.github.io/?nuclear` `?ai` `?biology` `?chemistry` `?cyber` `?quantum` `?space` `?climate`

The same works for the links: `eusyp.github.io/links.html?ai`. The file `light.js` does this. It does not store or send any data. If it is missing, the pages still work.

## The night

The first page is one night, from sunset to sunrise. The links are the middle of the night. At their end, the lights go out. The new stories go from one night through a whole day to the next evening. The older stories go from evening to morning. The history goes from the night of 1955 to the morning of today. Please keep the order of the parts, because every part begins with the colour above it. The drawings do not need changes.

The windows in the letters light up by themselves, in all European languages, also in Greek and Cyrillic. Other scripts use the letters of the visitor's device. The letters UK have no window, so please write "United Kingdom".

## Change the subjects

1. Copy one block `SUBJECT: START` in `index.html`. Use the picture `images/window-empty.svg` until there is a drawing.
2. Every subject has a short word, for example `space`. Write your new word after `class`, after `id` and after both `for`. After `value`, write how the subject reads in a sentence.
3. In `style.css`, find `One light`. Copy one line and change the word there too (two times). Give the word a colour in the line `one colour of light`.

## After the next conference: a new street of talks

The street in "What you can do" is a graph. Each house is a subject. Each lit window is one talk. In `index.html`, find `THE STREET`. Change the number in each house and write one `<i></i>` for each talk. A house without a talk gets `<i class="off"></i><i class="off"></i>`. Do not write who said what. The titles of the talks are public, but the discussions followed the Chatham House Rule.

## Add the photo from Pisa

Ask everyone in the photo for consent. Make it 1500 pixels wide and save it as `pisa.jpg` in the folder `images`. In `index.html`, find `PHOTO`. Delete the line above the photo and the line below it. Write after `alt=` what the photo shows.

## Colours, map, languages

- Change colours at the top of `style.css`. Navy `#17163F` is for the houses. Yellow `#FFC75A` is for light and for buttons.
- The map shows no borders and no names of countries, so that every group can use it. The lights are towns from GeoNames (geonames.org, CC BY 4.0). Please keep this note at the end of the page. The coast comes from Natural Earth and is free to use.
- For another language, copy the pages, for example as `de.html`, `de-nights.html`, `de-older.html`, `de-history.html` and `de-links.html`. Change `lang="en"` in the second line to `lang="de"`. Then the browser divides long German words correctly.
