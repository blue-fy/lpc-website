# London Pentecostal Church WordPress Implementation Structure

## 1. Build Summary

This site should be implemented as a custom WordPress block theme using:

- Gutenberg for page assembly
- ACF Pro structured blocks for locked section layouts
- standard WordPress Pages for main navigation pages
- standard WordPress Posts for weekly articles and updates

The design language follows `Concept 2`:

- curvish organic section transitions
- gentle LPC red as the lead accent
- deep navy and warm ivory as structural colors
- restrained branch accents only in branch contexts
- soft pill controls, rounded cards, arched image masks
- mobile-first vertical flow with low-density layouts

## 2. Public Page Architecture

### Main navigation pages

| Page | Slug | Template | Primary goal |
|---|---|---|---|
| Home | `/` | `front-page.html` | orient visitors, surface branches, drive attendance |
| About | `/about/` | `page-about.html` | story, mission, vision, values |
| Ministries | `/ministries/` | `page-ministries.html` | show pathways for belonging and service |
| Youth | `/youth/` | `page-youth.html` | invite youth engagement with reverent energy |
| Branches | `/branches/` | `page-branches.html` | present mother church plus branch network |
| Pastors & Ministers | `/pastors-ministers/` | `page-pastors.html` | show leadership team |
| Watch Sermons | `/watch-sermons/` | `page-watch.html` | feature sermon media and archive links |
| Contact | `/contact/` | `page-contact.html` | contact form, service times, location guidance |
| Plan Your Visit | `/plan-your-visit/` | `page-plan-visit.html` | first-visit guidance and branch finder |

### Secondary pages

| Page type | Slug pattern | Template | Notes |
|---|---|---|---|
| Branch detail | `/branches/{branch-slug}/` | `page-branch.html` | draft pages created from a shared locked template |
| Article archive | `/articles/` or `/category/weekly-read/` | `home.html` or custom archive pattern | uses standard Posts |
| Single article | `/YYYY/MM/post-name/` or custom permalink | `single.html` | includes related posts + share CTA |
| Optional sermon archive | `/sermons/` | `page-watch.html` or CPT later | start with curated links on Watch page |

## 3. Information Architecture Rules

- `Plan Your Visit` is a persistent CTA button, not a normal selected menu tab.
- Header active state is template-controlled and deterministic.
- Home remains selective, not exhaustive.
- Branches are presented as one family under the mother church.
- Weekly editorial publishing stays inside standard Posts.

## 4. Reusable Block System

All public pages should be assembled from approved ACF blocks. Editors can change content fields only; layout and styling remain block-controlled.

### Global presentation rules

- desktop: generous whitespace, 2-column compositions where appropriate
- tablet: reduce width, keep curved image masks, stack grids to 2 columns
- mobile: single-column flow, tap-first CTA order, condensed card counts

### Block inventory

| Block name | Purpose | Safe editor fields | Locked behavior |
|---|---|---|---|
| `lpc/announcement-bar` | top utility bar | short notice text, utility links | height, colors, alignment |
| `lpc/hero-curved` | page-leading hero | eyebrow, heading, highlighted phrase, body, hero image, primary CTA, secondary CTA, optional branch accent | curved mask, split layout, CTA styling |
| `lpc/quick-facts-strip` | service info cards | repeatable icon, title, text, link | card radius, grid behavior |
| `lpc/intro-welcome` | short intro section | heading, body, quote, image | section spacing, curve divider |
| `lpc/icon-pill-grid` | mission/value/ministry cards | repeater items with icon, title, text | card sizes, columns |
| `lpc/branch-selector` | condensed branch navigation | section title, intro, branch references, CTA | branch color inheritance, logo placement |
| `lpc/branch-cards` | full branch listing | branch references, section title, supporting copy | branch card layout and badge styling |
| `lpc/ministry-grid` | ministry overview | title, intro, ministry items, CTA | responsive grid, icon wrappers |
| `lpc/youth-highlight` | youth callout | title, body, image, CTA, optional social link | dark/light treatment, image crop |
| `lpc/team-grid` | pastors/ministers | title, intro, people repeater or relationship field | portrait ratio, role card layout |
| `lpc/sermon-feature` | featured sermon | title, summary, speaker, thumbnail, video URL, CTA | player card, meta layout |
| `lpc/post-feed` | weekly articles | title, intro, category filter, number of posts, CTA | query logic, card styling |
| `lpc/cta-banner` | section-ending CTA | heading, text, CTA, icon, branch accent option | full-width band, spacing, pill buttons |
| `lpc/visit-info-panel` | visit guidance | heading, text, service times, what to expect items, CTA | card composition, sequence |
| `lpc/contact-panel` | contact info + form shell | heading, contact items, form shortcode or form embed, CTA | 2-column layout, icon styling |
| `lpc/map-locations` | map + branch directions | section title, intro, map embed, branch references | map ratio, supporting cards |
| `lpc/testimony-quote` | spiritual quote/testimony | quote, attribution, image | ornamental quote treatment |
| `lpc/footer-cta` | pre-footer call to action | heading, body, button label, link | footer band style and spacing |

## 5. Block Placement by Page

### Home

1. `lpc/hero-curved`
2. `lpc/quick-facts-strip`
3. `lpc/branch-selector`
4. `lpc/intro-welcome`
5. `lpc/youth-highlight`
6. `lpc/sermon-feature`
7. `lpc/post-feed`
8. `lpc/footer-cta`

### About

1. `lpc/hero-curved`
2. `lpc/intro-welcome`
3. `lpc/icon-pill-grid` for mission, vision, values
4. `lpc/testimony-quote`
5. `lpc/cta-banner`

### Ministries

1. `lpc/hero-curved`
2. `lpc/ministry-grid`
3. `lpc/cta-banner`

### Youth

1. `lpc/hero-curved`
2. `lpc/icon-pill-grid` for youth pillars
3. `lpc/youth-highlight`
4. `lpc/cta-banner`

### Branches

1. `lpc/hero-curved`
2. `lpc/branch-cards`
3. `lpc/quick-facts-strip`
4. `lpc/map-locations`
5. `lpc/footer-cta`

### Pastors & Ministers

1. `lpc/hero-curved`
2. `lpc/team-grid`
3. `lpc/cta-banner`

### Watch Sermons

1. `lpc/hero-curved`
2. `lpc/sermon-feature`
3. `lpc/post-feed` configured for sermon-related posts or updates
4. `lpc/cta-banner`

### Contact

1. `lpc/hero-curved`
2. `lpc/contact-panel`
3. `lpc/map-locations`
4. `lpc/footer-cta`

### Plan Your Visit

1. `lpc/hero-curved`
2. `lpc/visit-info-panel`
3. `lpc/branch-selector`
4. `lpc/contact-panel`
5. `lpc/footer-cta`

## 6. Template Mapping

| Theme file | Use |
|---|---|
| `templates/front-page.html` | homepage |
| `templates/page-about.html` | About |
| `templates/page-ministries.html` | Ministries |
| `templates/page-youth.html` | Youth |
| `templates/page-branches.html` | Branches listing |
| `templates/page-branch.html` | shared branch detail template |
| `templates/page-pastors.html` | Pastors & Ministers |
| `templates/page-watch.html` | Watch Sermons |
| `templates/page-contact.html` | Contact |
| `templates/page-plan-visit.html` | Plan Your Visit |
| `templates/page.html` | generic fallback page |
| `templates/home.html` | posts archive / article listing |
| `templates/single.html` | single article |
| `templates/archive.html` | fallback archive |
| `templates/index.html` | final fallback |

### Template parts

| Template part | Purpose |
|---|---|
| `parts/header.html` | logo, main nav, Plan Your Visit CTA |
| `parts/announcement-bar.html` | Sunday timing / watch online / find branch utility links |
| `parts/page-hero-shell.html` | optional wrapper around hero blocks when needed |
| `parts/footer.html` | footer nav, branch links, contact, legal |
| `parts/footer-cta.html` | optional pre-footer band |

## 7. Content Model

### Core WordPress objects

| Object | Type | Notes |
|---|---|---|
| Main pages | `page` | one page per top-menu item |
| Weekly articles | `post` | standard editorial flow |
| Branch detail pages | `page` initially | locked to `page-branch.html` template |

### Recommended taxonomies for posts

- Categories: `Weekly Read`, `Devotional`, `Church Update`, `Youth`, `Missions`
- Tags: open vocabulary for themes, speakers, campaigns, events

### Recommended structured content source

Use an ACF Options Page and/or local JSON for:

- service timing defaults
- social links
- mother church contact data
- global CTA labels
- branch registry

## 8. Branch Data Model

Each branch should be represented by structured fields, not manual layout changes.

### Branch registry fields

| Field | Type |
|---|---|
| Branch name | text |
| Short name | text |
| Slug | text |
| Branch role | select: `mother`, `branch` |
| Accent key | select: `lpc-red`, `chelmsford-blue`, `harlow-olive`, `basildon-burgundy`, `south-london-purple` |
| Logo | image |
| Address | textarea |
| Google Maps URL | url |
| Sunday Worship time | text |
| Sunday School time | text |
| Youth Church time | text |
| Women in Christ text | text |
| Men in Christ text | text |
| Cell Prayer Meetings text | text |
| Branch introduction | wysiwyg-lite |
| Local notices | repeater |
| Primary CTA label/link | text + url |
| Secondary CTA label/link | text + url |
| Local gallery | gallery |
| Contact phone | text |
| Contact email | email |

## 9. Editor Permissions and Constraints

Editors can safely update:

- headings and body copy inside approved blocks
- images and gallery items
- CTA labels and URLs
- branch-specific notices and service details
- weekly posts and featured images

Editors should not control:

- arbitrary section spacing
- custom column counts
- block border radius or curve geometry
- brand colors outside approved branch accent selectors
- custom CSS or raw layout composition

## 10. Page-by-Page Implementation Notes

### Homepage

- keep hero direct and uncluttered
- show one branch family section, not the entire directory in full detail
- place `Plan Your Visit` above article content in mobile order
- use the approved headline and motto from the brief

### About

- emphasize story and spiritual identity before organizational detail
- use mission/vision/values as controlled icon cards

### Ministries

- use repeatable ministry cards with uniform excerpts
- allow future ministry count changes without layout edits

### Youth

- allow one bold dark-section treatment to reflect the reference direction
- social link exposure should remain optional and secondary

### Branches

- mother church must appear first and visually lead
- branch cards inherit accent keys automatically from branch registry data

### Pastors & Ministers

- support portrait fallback to icon placeholder when photos are unavailable

### Watch Sermons

- feature a current sermon while keeping YouTube archive access prominent

### Contact

- pair contact details with form and branch finder in one controlled layout

### Plan Your Visit

- focus on reassurance, service times, what to expect, and nearest branch path

## 11. Delivery Recommendation

Phase 1 should launch with:

- custom block theme
- ACF Pro structured blocks listed above
- all top-menu pages
- draft branch pages
- weekly article archive and single post templates

Delay until Phase 2 unless clearly needed:

- custom post type for sermons
- custom post type for pastors
- advanced branch filtering
- multilingual support
