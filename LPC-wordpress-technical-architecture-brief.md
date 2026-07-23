# London Pentecostal Church WordPress Technical Architecture Brief

## 1. Objective

Build the public website for **London Pentecostal Church** as a modern, mobile-first, editor-friendly website that:

- preserves the selected `Concept 2` design language
- can be maintained by a media team with limited web-development skills
- is deliverable on a low-cost stack
- supports weekly editorial publishing
- keeps design consistency without requiring frequent developer intervention

## 2. Preferred Platform

Primary platform:

- **WordPress**

Preferred implementation model:

- **custom WordPress block theme**
- **Gutenberg / Site Editor**
- **ACF Pro custom blocks** or **ACF Flexible Content**
- **standard WordPress Posts** for weekly articles unless a custom post type is later justified

Fallback platform:

- only consider another low-cost CMS if WordPress cannot reasonably support the final design system and editor workflow

## 3. Core Design System

Selected visual concept:

- `Concept 2: Curvish Organic Layout`

Required characteristics:

- soft curves
- rounded transitions between sections
- pill-shaped controls
- flowing containers
- arched / curved image masks
- clean spacing
- calm, reverent, light-filled aesthetic
- mobile-first composition
- reduced density, not busy

## 4. Brand System

Mother church:

- London Pentecostal Church is the primary brand identity
- the LPC logo is red and acts as the lead brand marker

Primary color behavior:

- primary accent: gentle LPC red
- supporting colors:
  - deep royal or midnight blue
  - warm ivory / off-white
  - restrained gold

Branch accent colors:

- use only in branch-specific areas, subtly
- Chelmsford: blue
- Harlow: olive-gold
- Basildon: burgundy/red
- South London: purple

Brand tone:

- spiritually uplifting
- holy / radiant / reverent
- contemporary but not flashy
- welcoming and family-oriented

## 5. Information Architecture

Main public navigation:

- About
- Ministries
- Youth
- Branches
- Pastors & Ministers
- Watch Sermons
- Contact
- `Plan Your Visit` as primary CTA

Navigation behavior:

- active page menu item must highlight correctly
- `Plan Your Visit` is a CTA, not a default selected tab
- page-level navigation state must be deterministic and template-driven

## 6. Required Public Pages

Required top-level pages:

- Home
- About
- Ministries
- Youth
- Branches
- Pastors & Ministers
- Watch Sermons
- Contact
- Plan Your Visit

Recommended secondary/detail pages:

- branch detail pages for each branch
- article archive page
- article single page
- sermon listing / media archive page
- optional first-visit page if separated from homepage CTA flow

## 7. Homepage Functional Intent

Homepage must:

- be mobile-first
- avoid busy layout
- not overload visitors with too many sections
- establish brand and church identity quickly
- surface branches clearly
- show youth presence
- invite physical attendance
- remain editable without damaging design integrity

Approved homepage messaging:

- headline: `A Place to Belong. A Faith That Comes Alive.`
- supporting motto: `Building a spiritual house for spiritual sacrifices`

## 8. Page Content Intent

About:

- church story
- mission
- vision
- values
- welcome statement

Ministries:

- Sunday School
- Youth Church
- Women in Christ
- Men in Christ
- Cell Prayer Meetings
- Outreach / Care / Community work

Youth:

- Christ Envoys
- youth worship / discipleship / gatherings
- invitation to join
- light social-media awareness without losing reverence

Branches:

- clearly present LPC as mother church
- branches as one family underneath
- each branch should communicate:
  - Sunday Worship
  - Sunday School
  - Youth Church
  - Women in Christ
  - Men in Christ
  - Cell Prayer Meetings

Pastors & Ministers:

- show leadership team
- initial version may use ministry icon placeholders if final portraits are unavailable

Watch Sermons:

- featured sermon
- sermon archive / recent messages
- structured media display
YouTube / sermon links - https://www.youtube.com/@LondonPentecostalChurch/streams
https://www.youtube.com/@LondonPentecostalChurch/videos

Contact:

- contact details
- form
- branch enquiry
- directions / map

Plan Your Visit:

- first-time visitor guidance
- service times
- what to expect
- branch finder
- contact before visit

## 9. Editorial / Publishing Requirement

A content editor must be able to publish weekly reads/articles.

Preferred implementation:

- use **standard WordPress Posts**

Required article capabilities:

- title
- featured image
- rich text body
- category / tag support
- draft / review / publish workflow
- archive page
- single article page
- scheduled publishing

Optional future enhancement:

- custom post type `Weekly Reads` only if additional structure becomes necessary

## 10. Content Model

Minimum content model:

WordPress Pages:

- Home
- About
- Ministries
- Youth
- Branches
- Pastors & Ministers
- Watch Sermons
- Contact
- Plan Your Visit

WordPress Posts:

- Weekly read articles / devotionals / updates

Optional custom post types:

- Branches
- Sermons
- Pastors
- Ministries

Recommendation:

- start with **Pages + Posts**
- only introduce CPTs where repeated structured content clearly benefits from it

## 11. Theme Architecture

Use a **custom block theme**.

Required theme structure:

- `theme.json` for:
  - color system
  - typography
  - spacing
  - button styles
  - layout widths
  - editor constraints

Template files / templates:

- homepage template
- standard page template
- branch page template
- article archive template
- single article template
- sermon/media page template
- contact template where useful

Template parts:

- site header
- announcement bar
- footer
- CTA strip if global
- optional page hero shell

## 12. Editable Section Architecture

Use structured reusable blocks rather than freeform editing.

Preferred section implementation:

- **ACF Pro custom blocks** or **Flexible Content modules**

Suggested block/module inventory:

- Hero Curved
- Intro / Welcome
- Mission / Vision / Values
- Branch Selector
- Branch Cards
- Ministry Grid
- Youth Highlight
- Pastors Preview
- CTA Banner
- Visit Information Panel
- Sermon Feature
- Article Feature
- Testimony / Quote
- Contact Panel
- Map / Locations Panel
- Footer CTA

Each block should expose only safe editor controls:

- heading
- subheading
- body copy
- image
- CTA label / link
- optional alignment choice
- optional branch accent selector where relevant

Editors should not freely control:

- arbitrary spacing
- raw layout structure
- responsive behavior
- global colors
- curve geometry
- animation patterns

## 13. Editor Experience Requirements

The system must support non-developers doing routine updates.

Editors should be able to:

- edit text
- replace images
- reorder approved sections where allowed
- update buttons/links
- publish articles
- update sermon links
- adjust branch content
- maintain page content safely

Editors should not need to:

- edit code
- edit CSS
- manually manage responsive layouts
- design new page structures from scratch

## 14. Governance / Roles

Recommended WordPress roles:

- Administrator: system, plugins, theme settings
- Editor: full content management and publishing
- Author / Contributor: article drafting only
- Optional custom role for media team if tighter controls are required

Recommended editorial workflow:

- draft
- review
- publish

## 15. Responsive Requirements

Design priority:

- phone layout first

Required responsive behavior:

- fast scan on mobile
- fewer dense content groups
- clear CTAs
- large tap targets
- vertically logical section flow
- no desktop layout collapse
- no crammed cards

Each block/module must be defined with:

- desktop layout behavior
- tablet behavior
- mobile stacking behavior

## 16. Imagery Requirements

Use realistic congregation imagery with balanced multi-race representation:

- South Indian
- North Indian
- Pakistani
- African
- mixed-race Afro-white

Imagery tone:

- authentic
- joyful
- worshipful
- communal
- London-based
- non-stock-feeling where possible

## 17. Branch Color Logic

Branch-specific accents must be system-driven.

Recommendation:

- define branch accent colors centrally
- associate branch data with:
  - name
  - logo
  - color
  - address
  - service times
  - CTA link
- blocks referencing a branch should inherit that branch’s accent styling automatically

Do not allow arbitrary per-page color changes.
Branch logo path C:\Projects\LPC-Website\All logo

## 18. Weekly Article Architecture

For weekly reads:

- use WordPress Posts
- create:
  - article archive page
  - single article template
  - featured article component
  - optional related articles component

Taxonomy recommendation:

- categories such as:
  - Weekly Read
  - Devotional
  - Church Update
  - Youth
  - Missions

## 19. Plugin / Tooling Strategy

Keep the stack minimal and durable.

Recommended categories:

- ACF Pro
- SEO plugin
- caching/performance plugin
- image optimization plugin
- backup plugin
- security plugin
- form plugin if native block approach is insufficient

Avoid:

- multiple page builders
- overlapping design plugins
- fragile visual-builder dependency chains

## 20. Version Control / Delivery Workflow

Development should be managed in Git.

Recommended workflow:

- theme code in Git
- custom blocks in Git
- ACF field group export in Git
- deployment through Git-based workflow where possible

Important note:

- yes, WordPress can be managed with Git-assisted workflows and there are plugins/tooling patterns that support deployment of theme/plugin/code changes from version control
- content itself typically remains in WordPress DB unless a specific content-sync workflow is intentionally introduced

Recommended practical split:

- Git manages:
  - theme
  - templates
  - CSS/JS
  - custom blocks
  - field definitions
  - configuration exports
- WordPress admin manages:
  - page content
  - articles
  - media
  - menu assignments
  - routine editorial changes

## 21. Deployment Approach

Recommended environments:

- local / dev
- staging
- production

Minimum deployment requirements:

- staging site for review before production
- backup before release
- tested update path for theme and plugins
- rollback plan

## 22. Cost / Maintenance Requirements

The solution should optimize for:

- low recurring cost
- low maintenance cost
- low developer dependence after launch
- reasonable hosting costs
- sustainable plugin footprint

## 23. Non-Goals

Do not design the solution around:

- full freeform page-building by editors
- heavy custom app development for the public site
- expensive enterprise CMS platforms
- highly experimental animation-heavy interactions that are hard to maintain in WordPress

## 24. Definition of Done

The architecture is successful if:

- media team can update the website safely
- homepage and subpages preserve the approved visual language
- mobile layouts remain strong
- weekly article publishing is simple
- branch identity is handled consistently
- design quality is stable across editors
- routine changes do not require a developer

## 25. Build Instruction Prompt

Use this when asking for implementation from this brief:

```text
Using this technical architecture brief, generate a WordPress-ready public website structure for London Pentecostal Church. Assume a custom block theme with Gutenberg and ACF Pro structured blocks. Preserve the selected Concept 2 visual direction: curvish organic layout, gentle mother church red theme, subtle branch accent colors, spiritual and reverent atmosphere, and mobile-first composition. Generate the page architecture, reusable block definitions, template mapping, content model, and page-by-page WordPress implementation structure so the media team can update text, images, buttons, and weekly articles without coding while preserving layout consistency.
```

