# Clive Davies, Guitarist: guide for agents

A static website in English about Clive Davies, a fingerstyle guitarist in Montefrio, Spain. It came from Weebly as an export. We repaired it to work on GitHub Pages without Weebly.

The aim is a site that works, not a perfect copy of the old one. There is no build step and no server code.

## Folders

| Path | Content |
|---|---|
| `docs/` | The site. GitHub Pages publishes this folder from `main`, thus its name must stay `docs`. |
| `docs/*.html` | The pages. `index.html` is the home page. |
| `docs/uploads/1/1/9/6/11968525/` | All images. Many are not in use. |
| `docs/files/site.css`, `site.js` | Our own code: site title, version, desktop submenus, image pop-up. Put new styles and scripts here. |
| `docs/files/main_style.css`, `docs/files/theme/files/` | The theme. The pages load `main_style.css` from `docs/files/`, not the copy in the theme folder. |
| `docs/files/weebly/` | Local copies of Weebly's base styles, jQuery and fonts. Do not edit them. |
| `docs/llms.txt`, `robots.txt`, `sitemap.xml` | Information for AI agents and search engines |
| `maps/PAGE-map.md` | A map of each page |

## Find something in a page

The HTML is long and hard to read. Do not read a full page.

1. Read `maps/PAGE-map.md`. It lists the line range, the content and an anchor text for each part, and the images and links.
2. If the map has an `## Addendum`, apply its entries from top to bottom: each edit moves the lines below it.
3. Read only those lines of `docs/PAGE.html`. If they do not match, search for the anchor with `grep -nF`.

## Edit a page

- Change only the necessary lines. Do not reformat the HTML.
- Use LF line endings.
- Use relative links between pages and files (`gallery.html`, `uploads/...`). The site must work in a subfolder and at its own domain.
- Use `https://` for external resources. Do not load files from Weebly (`editmysite.com`, `weebly.com`).
- Forms, accounts and other functions that need a server cannot work here.
- Keep `referrerpolicy="strict-origin-when-cross-origin"` on YouTube iframes.
- Some pages have inline styles with `!important` in the head. They have priority over `main_style.css`.

### Record the edit in the map

Append to the map. You do not have to read it. Add the heading `## Addendum` one time, then one line for each edit, in the order of the edits:

```
- <lines before the edit> | <what changed> | later lines move by <+n or -n>
```

Write `no move` if the number of lines did not change. When a set of changes is final, merge the addendum into the map, correct the line numbers, and remove the addendum.

### Menu

Each page has its own copy of the menu, two times: `desktop-nav` and `mobile-nav`. If you change the menu, change both copies on all pages, preferably with a script.

```
HOME
LOCATION (no page)
  WHERE WE ARE
  MONTEFRIO
  CLIVE DAVIES
GALLERY
TESTIMONIALS
CONTACT US
```

`id="active"` marks the item of the current page in the top menu.

The site title is also in each page. The header is fixed and must stay about 65 px high on a desktop screen. If the menu wraps, the header covers the content.

### Add, rename or remove a page

1. Change the menu on all pages, and all links to the page.
2. Add, rename or remove its map.
3. Update `docs/sitemap.xml` and `docs/llms.txt`.

To add a page, copy an existing one, so that you keep the head, menus and end scripts.

## Content rules

- Clive no longer offers workshops or accommodation. Do not add an offer, prices or travel arrangements. Past workshops are in the past tense.
- Testimonials are quotes. Do not change their words, although some mention workshops, meals and the cottage.
- There are no Spanish pages, no logo image and no contact form. Visitors write to `clidaco@gmail.com`.
- `photo-album.html` has no link that leads to it.

## Check before a commit

Run this from the root of the repository. It must print only `done`:

```
python3 - <<'PY'
import re, pathlib, urllib.parse as u
D = pathlib.Path('docs')
for p in sorted(D.glob('*.html')):
    s = p.read_text()
    for a in re.findall(r'''(?:href|src)\s*=\s*["']([^"']+)["']''', s):
        if re.match(r'(https:|mailto:|tel:|#|javascript:)', a): continue
        f = u.unquote(re.split(r'[?#]', a)[0])
        if a.startswith(('/', 'http:')) or not (D / f).exists(): print(p.name, 'bad link:', a)
    for t in ('div', 'ul', 'li', 'a', 'table'):
        if len(re.findall(rf'<{t}\b', s)) != s.count(f'</{t}>'): print(p.name, 'tags do not balance:', t)
print('done')
PY
```

If you changed JavaScript, run `node --check` on the file.

To look at the site, run `python3 -m http.server 8000 -d docs` and open `http://localhost:8000`. Do not open the pages as files: YouTube then shows error 153.

## Version and commits

- The version is in the first rule of `docs/files/site.css` and shows in the top bar. Before each commit, increase the third number. Change the others only if the user says so.
- Commit only when the user tells you to. The user pushes.
- Use Conventional Commits with a scope, for example `fix(navigation): ...`. Describe the intent, not the changed files.

## Publish

- GitHub: Settings > Pages > Deploy from a branch > `main`, `/docs`.
- Current address: https://www.clivedavies.cc/
- Browsers can keep a page for 10 minutes. If you see an old version, do a hard refresh.

The custom domain is set in `docs/CNAME`. Do not delete it.
