# Young Pugwash website

https://youngpugwash.org

Plain HTML and CSS, hosted with GitHub Pages. There is no build step.

## Edit a page

Open the file on GitHub, click the pencil, change the text and click "Commit changes". The website is updated after two minutes. Older versions are under "History".

| Content | File |
| --- | --- |
| Groups | `groups.html`, also the map and the list in `index.html` |
| Events | `events.html`, `index.html`, calendar files in `assets` |
| Topics | `topics.html` |
| Cases | `nights.html` (recent), `older.html` |
| Library | `library.html` |
| History | `history.html` |
| Rules, questions, downloads | `about.html` |
| Other languages | for example `de.html` |
| Colours and typefaces | `style.css` |

## Add an entry

Copy everything between two comments, paste it below and change the texts:

```
<!-- GROUP: START. To add a group, copy from here ... -->
...
<!-- ... to here. GROUP: END -->
```

For a new group, also copy one `<a ...></a>` after the comment "MAP". The two numbers are the position on the map in percent, from the left and from the top.

An event disappears after the date in `data-until`.

For talks and posters, there is a short address that leads to the page of the groups: `youngpugwash.org/join`.

## Credits

Website: [Joel Naoki Christoph](https://www.linkedin.com/in/joelchristoph). Typefaces: Literata, Sofia Sans and Noto (SIL Open Font License). Towns on the map: GeoNames (CC BY 4.0). Stars: Hipparcos catalogue.
