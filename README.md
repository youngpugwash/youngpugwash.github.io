# Young Pugwash website

https://youngpugwash.org

Plain HTML and CSS, hosted with GitHub Pages. There is no build step.

## Search engines

Every page asks search engines not to list it for now: `<meta name="robots" content="noindex">`. To open the website to them, delete this tag on every page except `404.html`, `join.html` and `contact.html`. Then add `Sitemap: https://youngpugwash.org/sitemap.xml` to `robots.txt` again.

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

For talks and posters, there are two short addresses: `youngpugwash.org/join` leads to the page of the groups, `youngpugwash.org/contact` to the ways to contact us.

Messages to ISYP open the contact form on [isyp.org/get-involved](https://isyp.org/get-involved/). The links contain the number 473, which is the number of that page on isyp.org. If ISYP replaces the page, the links still open its website, but the form is empty. Then please replace `473` in all files.

## Credits

Website: [Joel Naoki Christoph](https://www.linkedin.com/in/joelchristoph). Typefaces: Literata, Sofia Sans and Noto (SIL Open Font License). Towns on the map: GeoNames (CC BY 4.0). Stars: Hipparcos catalogue.
