# Updating the LPC website (for church volunteers)

The website is plain HTML — no database, no admin login to break, nothing to update for security.
You edit pages directly in **Hostinger → File Manager** (or hPanel → Files), change the text, and save.
Every page is a single file you can open and read.

## Where things live

| File | Page |
|---|---|
| `index.html` | Homepage |
| `about.html` | About Us |
| `ministries.html` | Ministries |
| `branches.html` | Our Churches (hub) |
| `media.html` | Media / live streams |
| `events.html` | Events |
| `give.html` | Give |
| `contact.html` | Contact + form |
| `branches/basildon.html` | BPC Basildon page |
| `branches/chelmsford.html` | CPC Chelmsford page |
| `branches/harlow.html` | HPC Harlow page |
| `branches/south-london.html` | SLPC Bexleyheath page |
| `assets/css/style.css` | Colours & styling (edit the `:root` block to change colours) |
| `assets/js/main.js` | Menu + YouTube settings |
| `assets/logos/` | The five church logos |
| `assets/img/` | Put photos here (e.g. `hero.jpg` for the homepage banner) |

## The 5 most common jobs

1. **Change text on a page** — open the file in File Manager, find the text (Ctrl+F), edit it, save.
   Don't touch anything inside `<` … `>` brackets unless you know what it is.

2. **Update the "latest service" video** — open `assets/js/main.js`. At the top is `YT_CONFIG`.
   Copy the 11-character code from the YouTube link (e.g. `youtube.com/watch?v=`**`T5pvi10FWRY`**)
   and paste it into `videoId` for the right church. Leave it `""` to show a "Watch on YouTube" panel instead.

3. **Add a news item or event** — in `index.html` (news section) or `events.html` there are comments like
   `<!-- VOLUNTEERS: copy a card block… -->`. Copy one whole `<a class="card news-card">…</a>` block,
   paste it next to the others, and edit the text inside.

4. **Add a homepage photo** — upload a wide photo named `hero.jpg` into `assets/img/`.
   It appears automatically behind the homepage banner. (Use a photo from the church's
   Facebook/Instagram — around 1920px wide, under 400KB if possible.)

5. **Edit a branch page** — each branch file has a marked section:
   `<!-- VOLUNTEERS: this is your branch's editable area -->`. Add paragraphs, copy card blocks,
   or paste in the venue address. Yellow dashed boxes on the live site are reminders of
   missing info — delete the `<p class="placeholder-note">…</p>` once you've filled it in.

## Uploading to Hostinger (first time)

1. In hPanel, open **File Manager** for your domain and go to `public_html`.
2. Upload **the contents of the `site/` folder** (not the folder itself) — all the
   `.html` files, `contact.php`, `.htaccess`, `robots.txt`, `sitemap.xml` and the `assets/` folder.
3. Visit your domain — the site is live. The contact form works automatically (it uses PHP,
   which Hostinger includes; messages go to office@londonpentecostalchurch.org —
   change the `$to` address at the top of `contact.php` if needed).

## Things to finish (marked with yellow dashed boxes on the site)

- Branch venue street addresses (branch pages)
- Bank details for giving (`give.html`)
- Review/expand the statement of faith (`about.html`)
- Event dates (`events.html`)
- A real homepage photo (`assets/img/hero.jpg`)
