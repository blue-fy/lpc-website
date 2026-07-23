# LPC Theme Scaffold

## Recommended theme structure

```text
wp-content/
  themes/
    lpc-block-theme/
      style.css
      theme.json
      functions.php
      screenshot.png
      templates/
        index.html
        front-page.html
        page.html
        page-about.html
        page-ministries.html
        page-youth.html
        page-branches.html
        page-branch.html
        page-pastors.html
        page-watch.html
        page-contact.html
        page-plan-visit.html
        home.html
        archive.html
        single.html
      parts/
        header.html
        announcement-bar.html
        footer.html
        footer-cta.html
      patterns/
        hero-home.php
        hero-standard.php
        branch-cards.php
        ministry-grid.php
        team-grid.php
      assets/
        css/
          editor.css
          front.css
        js/
          front.js
        images/
          masks/
          icons/
      inc/
        setup.php
        theme-support.php
        block-register.php
        acf-fields.php
        branch-registry.php
      acf-json/
        group_theme_options.json
        group_branch_page.json
        group_block_hero_curved.json
        group_block_branch_cards.json
        group_block_ministry_grid.json
        group_block_contact_panel.json
```

## Theme.json priorities

### Color tokens

- `--wp--preset--color--lpc-red`
- `--wp--preset--color--midnight-blue`
- `--wp--preset--color--warm-ivory`
- `--wp--preset--color--restrained-gold`
- `--wp--preset--color--chelmsford-blue`
- `--wp--preset--color--harlow-olive`
- `--wp--preset--color--basildon-burgundy`
- `--wp--preset--color--south-london-purple`

### Spacing tokens

- `space-2xs` for icon gaps
- `space-xs` for card internals
- `space-sm` for stacked text spacing
- `space-md` for section inner padding
- `space-lg` for standard section spacing
- `space-xl` for hero and CTA bands

### Layout rules

- content width: `720px`
- wide width: `1200px`
- consistent section padding
- rounded radii tokens for pills, cards, and hero media masks

## ACF field group plan

| Field group | Scope |
|---|---|
| Theme Options | global contact, social links, utility bar, footer data |
| Branch Registry | central branch metadata shared by cards and branch pages |
| Branch Page Template | editable content allowed on branch detail pages |
| Hero Curved Block | hero fields |
| Quick Facts Strip Block | homepage/service fact cards |
| Ministry Grid Block | repeatable ministry cards |
| Team Grid Block | leadership cards |
| Sermon Feature Block | featured sermon data |
| Contact Panel Block | contact and form shell |

## Implementation guardrails

- register only approved blocks in page templates where possible
- use block locking for structural sections
- expose branch selection through relationships/options, not free text
- keep branch colors tokenized in PHP and CSS once
- avoid a page builder or nested flexible freeform structures
