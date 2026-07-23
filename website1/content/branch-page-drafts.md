# Branch Page Draft Structures

These pages should be created in WordPress as draft Pages using the shared template `page-branch.html`. The media team may edit only the approved branch fields below.

## Shared branch page structure

### Locked sections

1. Hero block with branch name, intro, image, primary CTA
2. Service times and weekly rhythm panel
3. Core ministries available at the branch
4. Local gallery or community imagery
5. Notices / updates panel
6. Contact and directions panel
7. Footer CTA back to branch finder or Plan Your Visit

### Editable fields only

- branch introduction
- service times
- address
- contact phone
- contact email
- local images
- notices
- CTA labels and links

### Non-editable template controls

- page section order
- responsive stacking
- branch accent application logic
- card dimensions
- button styles
- typography scale
- spacing rhythm

## Draft page 1: Chadwell Heath

- Title: `Chadwell Heath`
- Slug: `chadwell-heath`
- Parent: `Branches`
- Accent: `lpc-red`
- Role: `Mother Church`
- Logo: `C:\Projects\LPC-Website\All logo\LPC Mother Church Logo.png`

## Draft page 2: Chelmsford

- Title: `Chelmsford`
- Slug: `chelmsford`
- Parent: `Branches`
- Accent: `chelmsford-blue`
- Role: `Branch`
- Logo: `C:\Projects\LPC-Website\All logo\CPC Branch Logo.png`

## Draft page 3: Harlow

- Title: `Harlow`
- Slug: `harlow`
- Parent: `Branches`
- Accent: `harlow-olive`
- Role: `Branch`
- Logo: `C:\Projects\LPC-Website\All logo\HPC Branch logo.png`

## Draft page 4: Basildon

- Title: `Basildon`
- Slug: `basildon`
- Parent: `Branches`
- Accent: `basildon-burgundy`
- Role: `Branch`
- Logo: `C:\Projects\LPC-Website\All logo\BPC Branch Logo.png`

## Draft page 5: South London

- Title: `South London`
- Slug: `south-london`
- Parent: `Branches`
- Accent: `south-london-purple`
- Role: `Branch`
- Logo: `C:\Projects\LPC-Website\All logo\SLPC Branch Logo.png`

## Suggested branch page field schema

| Field key | Type | Editable by branch media |
|---|---|---|
| `branch_intro` | wysiwyg-lite | yes |
| `hero_image` | image | yes |
| `service_times` | repeater | yes |
| `local_ministry_notes` | repeater | yes |
| `address` | textarea | yes |
| `map_url` | url | yes |
| `phone` | text | yes |
| `email` | email | yes |
| `local_gallery` | gallery | yes |
| `local_notices` | repeater | yes |
| `primary_cta_label` | text | yes |
| `primary_cta_link` | url | yes |
| `secondary_cta_label` | text | yes |
| `secondary_cta_link` | url | yes |
| `accent_key` | hidden/select locked by admin | no |
| `branch_role` | hidden/select locked by admin | no |

## Publishing workflow

1. Administrator creates each branch page from the shared template.
2. Administrator assigns the branch media editor role or page ownership.
3. Branch media fills only approved fields.
4. Central editor reviews for tone and consistency.
5. Page is published when branch details are complete.
