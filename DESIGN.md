---
version: alpha
name: Little Adventures
description: Desktop and mobile design system for Little Adventures (adventuredfwb.com), bite-sized kids' classes and outings in Destin and Fort Walton Beach, built for parents who plan around fixed trip dates.
colors:
  blue-100: "#d6eeee"
  blue-200: "#afe1e2"
  blue-300: "#77dbdb"
  blue-500: "#52647d"
  blue-800: "#124168"
  grey-100: "#ffffff"
  grey-200: "#d3d3d3"
  grey-300: "#9a9a9a"
  grey-500: "#4f4f4f"
  background-primary: "{colors.blue-200}"
  background-secondary: "{colors.blue-300}"
  background-tertiary: "{colors.blue-100}"
  background-light: "{colors.grey-100}"
  background-dark: "{colors.blue-800}"
  background-disabled: "{colors.grey-200}"
  text-primary: "{colors.blue-500}"
  text-secondary: "{colors.blue-800}"
  text-highlight: "{colors.blue-300}"
  text-disabled: "{colors.grey-300}"
  label-primary: "{colors.grey-500}"
  label-secondary: "{colors.grey-100}"
  stroke-light: "{colors.grey-200}"
typography:
  display:
    fontFamily: Rubik
    fontSize: 48px
    fontWeight: 900
  header-1:
    fontFamily: Rubik
    fontSize: 28px
    fontWeight: 700
  header-2:
    fontFamily: Rubik
    fontSize: 20px
    fontWeight: 700
  header-3:
    fontFamily: Rubik
    fontSize: 16px
    fontWeight: 700
  body-1:
    fontFamily: Rubik
    fontSize: 16px
    fontWeight: 400
  body-2:
    fontFamily: Rubik
    fontSize: 16px
    fontWeight: 400
    letterSpacing: 0.15px
  subhead:
    fontFamily: Rubik
    fontSize: 16px
    fontWeight: 400
  button-label:
    fontFamily: Rubik
    fontSize: 17px
    fontWeight: 700
    letterSpacing: 0.15px
  menu-label:
    fontFamily: Rubik
    fontSize: 16px
    fontWeight: 400
  overline:
    fontFamily: Rubik
    fontSize: 12px
    fontWeight: 700
  note:
    fontFamily: Rubik
    fontSize: 10px
    fontWeight: 400
  body-1-mobile:
    fontFamily: Rubik
    fontSize: 18px
    fontWeight: 400
rounded:
  "16": 16px
  full: 9999px
  card: "{rounded.16}"
  control: "{rounded.full}"
spacing:
  "0": 0px
  "4": 4px
  "8": 8px
  "12": 12px
  "16": 16px
  "24": 24px
  "32": 32px
  "40": 40px
  "48": 48px
  "44": 44px
  "56": 56px
  "64": 64px
  padding-none: "{spacing.0}"
  padding-xs: "{spacing.4}"
  padding-sm: "{spacing.8}"
  padding-md: "{spacing.12}"
  padding-lg: "{spacing.16}"
  padding-xl: "{spacing.24}"
  padding-xxl: "{spacing.32}"
  padding-xxxl: "{spacing.40}"
  padding-xxxxl: "{spacing.48}"
  gap-sm: "{spacing.8}"
  gap-md: "{spacing.12}"
  gap-lg: "{spacing.16}"
  gap-xl: "{spacing.24}"
  section: "{spacing.40}"
  touch-min: "{spacing.32}"
  control-height: "{spacing.44}"
  screen-margin: "{spacing.64}"
  gap-control: "{spacing.8}"
components:
  button-primary:
    backgroundColor: "{colors.background-dark}"
    textColor: "{colors.label-secondary}"
    typography: "{typography.button-label}"
    rounded: "{rounded.control}"
    padding: 12px 24px
  button-primary-disabled:
    backgroundColor: "{colors.background-disabled}"
    textColor: "{colors.label-secondary}"
    typography: "{typography.button-label}"
    rounded: "{rounded.control}"
    padding: 12px 24px
  button-secondary:
    backgroundColor: "{colors.background-secondary}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.button-label}"
    rounded: "{rounded.control}"
    padding: 12px 24px
  button-link:
    textColor: "{colors.text-secondary}"
    typography: "{typography.body-2}"
    padding: 0px
  chip:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.header-3}"
    rounded: "{rounded.control}"
    padding: 4px 24px
  card:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.card}"
    padding: 16px
  menu:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.label-primary}"
    typography: "{typography.menu-label}"
    rounded: "{rounded.control}"
    padding: 8px 16px
    height: 46px
  menu-disabled:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.text-disabled}"
    typography: "{typography.menu-label}"
    rounded: "{rounded.control}"
    padding: 8px 16px
    height: 46px
  toggle:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.label-primary}"
    typography: "{typography.body-1}"
    rounded: "{rounded.control}"
    padding: 12px 8px
    width: 96px
  toggle-selected:
    backgroundColor: "{colors.background-secondary}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.body-1}"
    rounded: "{rounded.control}"
    padding: 12px 8px
    width: 96px
  top-bar:
    backgroundColor: "{colors.background-primary}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.overline}"
    padding: 12px 32px
  search-panel:
    backgroundColor: "{colors.background-tertiary}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.card}"
    padding: 24px
  site-header:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.body-2}"
    padding: 16px 32px
    height: 72px
  activity-tile:
    backgroundColor: "{colors.background-dark}"
    textColor: "{colors.label-secondary}"
    typography: "{typography.header-3}"
    rounded: "{rounded.card}"
    padding: 8px 12px
    height: 56px
  date-field:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.label-primary}"
    typography: "{typography.body-1}"
    rounded: "{rounded.control}"
    padding: 0px 16px
    height: 46px
  date-field-placeholder:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.text-disabled}"
    typography: "{typography.body-1}"
    rounded: "{rounded.control}"
    padding: 0px 16px
    height: 46px
  button-outline:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.button-label}"
    rounded: "{rounded.control}"
    padding: 8px 16px
  toggle-wide:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.label-primary}"
    typography: "{typography.body-1}"
    rounded: "{rounded.control}"
    padding: 8px 24px
  toggle-wide-selected:
    backgroundColor: "{colors.background-secondary}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.body-1}"
    rounded: "{rounded.control}"
    padding: 8px 24px
  date-picker:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.card}"
    padding: 24px
    width: 360px
  datepicker-day:
    textColor: "{colors.text-secondary}"
    typography: "{typography.body-1}"
    height: 44px
    width: 44px
  datepicker-day-selected:
    backgroundColor: "{colors.background-secondary}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.header-3}"
    height: 44px
    width: 44px
  datepicker-day-range:
    backgroundColor: "{colors.background-tertiary}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.body-1}"
    height: 44px
    width: 44px
  datepicker-day-disabled:
    textColor: "{colors.text-disabled}"
    typography: "{typography.body-1}"
    height: 44px
    width: 44px
  calendar-cell:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.text-secondary}"
    padding: 8px
    height: 240px
  calendar-item:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.header-3}"
    rounded: "{rounded.card}"
    padding: 8px 12px
  calendar-item-in-plan:
    backgroundColor: "{colors.background-secondary}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.header-3}"
    rounded: "{rounded.card}"
    padding: 8px 12px
  event-card:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.card}"
    width: 300px
  plan-summary:
    backgroundColor: "{colors.background-tertiary}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.card}"
    padding: 16px
    width: 300px
  button-primary-mobile:
    backgroundColor: "{colors.background-dark}"
    textColor: "{colors.label-secondary}"
    typography: "{typography.button-label}"
    rounded: "{rounded.control}"
    padding: 12px 24px
    height: "{spacing.56}"
  button-primary-pressed-mobile:
    backgroundColor: "{colors.text-primary}"
    textColor: "{colors.label-secondary}"
    typography: "{typography.button-label}"
    rounded: "{rounded.control}"
    padding: 12px 24px
    height: "{spacing.56}"
  button-primary-disabled-mobile:
    backgroundColor: "{colors.background-disabled}"
    textColor: "{colors.label-secondary}"
    typography: "{typography.button-label}"
    rounded: "{rounded.control}"
    padding: 12px 24px
    height: "{spacing.56}"
  button-secondary-mobile:
    backgroundColor: "{colors.background-secondary}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.button-label}"
    rounded: "{rounded.control}"
    padding: 12px 24px
    height: "{spacing.56}"
  button-link-mobile:
    textColor: "{colors.text-secondary}"
    typography: "{typography.body-2}"
    padding: 0px
    height: "{spacing.48}"
  text-field:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-1}"
    rounded: "{rounded.control}"
    padding: 0px 16px
    height: 44px
  text-field-mobile:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-1-mobile}"
    rounded: "{rounded.control}"
    padding: 0px 16px
    height: "{spacing.56}"
  date-field-mobile:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.label-primary}"
    typography: "{typography.body-1-mobile}"
    rounded: "{rounded.control}"
    padding: 0px 16px
    height: "{spacing.56}"
    width: 358px
  toggle-mobile:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.label-primary}"
    typography: "{typography.body-1-mobile}"
    rounded: "{rounded.control}"
    padding: 12px 24px
    height: "{spacing.56}"
    width: 80px
  toggle-selected-mobile:
    backgroundColor: "{colors.background-secondary}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.body-1-mobile}"
    rounded: "{rounded.control}"
    padding: 12px 8px
    height: "{spacing.56}"
    width: 80px
  event-card-mobile:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.card}"
    width: 358px
  tab-bar:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.text-primary}"
    typography: "{typography.note}"
    padding: 8px 0px 24px 0px
  tab-bar-item:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.text-primary}"
    typography: "{typography.note}"
    height: "{spacing.56}"
  tab-bar-item-active:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.note}"
    height: "{spacing.56}"
  paragraph:
    textColor: "{colors.text-primary}"
    typography: "{typography.body-1}"
---

## Overview

Little Adventures offers bite-sized kids' classes and outings in Destin and Fort Walton Beach ("Let kids shine" is the site's own headline). The screens here are for the parent who is visiting on fixed dates and needs to see what is on during those exact days, what it costs, and whether it is indoors, before deciding. The product succeeds when that parent can find a class for their dates and book it without an account, a dead end, or a scroll to hunt for the next step.

There are two readers of this system, and they are often the same person at different moments. On desktop, a parent plans ahead for a set of trip dates. On a phone, that parent is already out with the kids, looking for something to do now.

**Mobile situation (parent on the go):**

- **Who and where:** a parent at the beach with the kids.
- **What just happened:** they see a Little Adventures sign.
- **Mobile task:** find a class today, add it to the plan, get to it, and post a photo of the kids afterward.
- **Why not the desktop site:** the decision is made on the phone, and the camera, QR scan and notifications only help there.

The mobile version is not the desktop site made narrow. It uses the same brand, tokens and names, and changes sizes, structure and the order of the task.

The feeling is sunny, calm and friendly: a coastal, child-sized brand that stays clear and practical. It is playful in tone and in its rounded shapes, and quiet in layout. It is not loud, crowded or promotional.

Principles:

- Dates first. The parent's trip dates are the main filter, not "this weekend."
- Decide without leaving the card. Price, time, and whether it is indoors are visible before a click.
- Never a dead end. An empty result always says why and offers the next step.
- One main action per screen, visible without a second scroll.
- See the week, then narrow it (desktop). The find page opens on a calendar of the current week with every class visible. Activity, dates and ages refine that calendar; they are not steps a parent has to finish first.
- Today first (mobile). The phone opens on classes happening today, near the sign that was scanned.
- One hand, one thumb (mobile). The person is holding a child, a bag or both.

## Colors

The palette is a deep navy and slate for text and action, with a pale teal family for surfaces and one bright teal accent. Everything outside of that is white, grey, or a photograph.

Colors come in two layers. The primitives (`blue-100` to `blue-800`, `grey-100` to `grey-500`) are raw values numbered by lightness, with no meaning attached. The semantic tokens (`text-secondary`, `background-dark` and the rest) name a job and point at a primitive. Components and screens use the semantic tokens only, never a primitive and never a raw hex. The primitive each one points at is listed below.

- **Text secondary (#124168, blue-800):** headings, labels and icons on light surfaces, and the link-style button. 10.6:1 on white. It is the strongest text color; never use it as a large background fill.
- **Background dark (#124168, blue-800):** the fill of the one primary button on a screen, with a white label (10.6:1). It is the same navy as text secondary under a second role name. Never a page background, and never a second filled button in the same view.
- **Text primary (#52647d, blue-500):** body copy. 6.0:1 on white and 5.0:1 on the pale teal tertiary surface. Never for headings, which use text secondary.
- **Background secondary (#77dbdb, blue-300):** the bright teal accent. Used as the fill of the secondary button and as a surface for emphasis. It is bright, so the label on top must be text secondary (6.5:1); white on this teal fails at 1.6:1.
- **Text highlight (#77dbdb, blue-300):** accent for icons, chevrons and the keyboard focus ring. Never body text or any text a reader must read; it is 1.6:1 on white.
- **Background primary (#afe1e2, blue-200):** the teal bar across the top of every page, which carries the beach flag warning, and the page tint. Never behind long text.
- **Background tertiary (#d6eeee, blue-100):** the palest tint, for inputs, search panels and card backgrounds that need to separate from white.
- **Background light (#ffffff, grey-100):** the default surface for cards, controls and chips.
- **Label primary (#4f4f4f, grey-500):** text on light controls, such as the menu. Label secondary (#ffffff, grey-100) is for text on dark controls only, and never on background secondary.
- **Stroke light (#d3d3d3, grey-200):** hairline borders on cards and menus. Never for text.
- **Background disabled (#d3d3d3, grey-200) and text disabled (#9a9a9a, grey-300):** disabled controls only. Disabled controls are exempt from the contrast rule (2.8:1), so never reuse these for anything a person needs to read.

- **Calendar states (find page):** a chosen date or range, a class in the plan and a selected toggle all use the teal background secondary with a navy label and a second signal (a pill shape or a check). The class shown in the detail panel gets a 2px navy ring (text secondary), never a fill. A past day is greyed with a white base plus background disabled at 30% opacity, and its number is set in text disabled. This tint is derived from existing tokens and has no token of its own; build it as a separate overlay layer at 30% node opacity, not as paint opacity, because some renderers draw bound paints at full opacity.

**Mobile.** Color does not change by platform. Every color token has the same value in the Desktop and Mobile modes, so there are no mobile color tokens.

Color is never the only signal. A selected, disabled or error state also changes a label, an icon or a shape.

## Typography

One family, Rubik, in three weights in the Figma file: Regular (400) for body, Bold (700) for headings and labels, and Black (900) for the page headline, plus Italic for subheads. The live site sets its headline at 800 and its intro paragraph at 300. Headings are bold and heavy and set in the navy; body copy is regular and set in the slate. The site also sets place names, such as "Rocky Bayou", in a handwritten script, Reenie Beanie, at a large size. That script is for place names only and has no token yet.

- **Display (48px, Black):** the page headline, upper case, centered, one per screen.
- **Header 1 (28px, 700):** card titles and major section titles.
- **Header 2 (20px, 700):** sub-sections.
- **Header 3 (16px, 700):** chips, small labels and card metadata.
- **Body 1 (16px) and Body 2 (16px, 0.15px tracking):** paragraph text and link-style buttons. Use body 2 when text is read at length.
- **Subhead (16px, italic):** supporting lines under a title. Italic is set in the style but has no field in the spec.
- **Button label (17px, 700):** the label inside pill buttons only.
- **Menu label (16px, 400):** text inside selects and menus.
- **Overline (12px, 700):** the top bar line and small all-caps labels.
- **Note (10px, 400):** fine print only. Never for price, date, time or anything a decision depends on.

**Mobile.** The ramp, family and weights stay the same. One size changes: body 1 goes from 16px to 18px, so the text typed into or read from a field is comfortable at arm's length (in Figma, `font-size/body`; here, `body-1-mobile`). Body 2 stays 16px. A mobile screen title is header 1, not display.

Mix at most two weights on one screen: bold for what to read first, regular for the rest.

The find page needs three sizes the ramp does not have, because seven day columns leave a class about 128px wide. A class in the calendar sets its time and its price/indoors line at 13px (body 1, size overridden) and its title at 14px bold (header 3, size overridden). Filter and detail labels (the location line, the plan rows, the legend) use 14px. The page headline there is the display style at 36px, not 48. These are overrides on existing styles, not new styles; see Known Gaps.

## Layout

Two platforms, one set of tokens. The Figma Tokens collection has a Desktop mode and a Mobile mode. A component keeps the same token name on both; only the value changes. The YAML above holds the desktop values, and this table holds the mobile ones.

| Token (Figma) | In this file | Desktop | Mobile | What it does |
|---|---|---|---|---|
| `size/control/height` | `control-height` | 44px | 56px | Height of buttons and fields |
| `size/touch/min` | `touch-min` | 32px | 48px | Smallest tappable target |
| `spacing/gap/control` | `gap-control` | 8px | 8px | Space between controls that can be tapped |
| `spacing/screen/margin` | `screen-margin` | 64px | 16px | Content to the screen edge |
| `spacing/section` | `section` | 40px | 32px | Between sections |
| `font-size/body` | `body-1`, `body-1-mobile` | 16px | 18px | Body 1 text size |

Padding, gap (including the control gap), radius and color are the same in both modes. The 48px mobile minimum meets both Apple (44 x 44pt) and Material (48 x 48dp).

**Mobile screens** are designed at 390px wide, one column, 16px screen margins. Content scrolls; the tab bar stays at the bottom. Primary actions sit low, within thumb reach. The five screens designed so far:

1. **Scan the sign.** The phone camera reads a QR code and opens the class picker, so nobody types a web address.
2. **Pick a class.** Screen title, full-width date field, a row of activity filters, then a one-column list of event cards, with the tab bar below.
3. **Reminder.** A notification before the class: what, where, when, what to bring, with "Get directions" and "Remind me later".
4. **Take a photo.** Camera opened from the Photos tab, shutter at the bottom, Cancel available.
5. **Tag and post.** One-column form: photo preview, who is in it, class, caption, then "Post to your plan" and "Save for later".

**Desktop layout.** The page is a stack of full-width bands. At the top is the teal bar (12px by 32px padding). Below it, the navigation sits over a 700px-high hero image, with the nav content held to a 1440px maximum and 16px vertical padding. Text-led sections center a column no wider than 786px. Bands have 48px of vertical padding and 24px at the sides. Event cards run three across, edge to edge, in equal columns with 16px gaps.

Spacing is a 4px-based scale: 4, 8, 12, 16, 24, 32, 40, 48. Paddings (inside a container) and gaps (between siblings) are separate groups, even where the numbers match, because a designer changes them for different reasons. Use the named step, never a raw number.

Keep the next action in the first screen of every page; filters must show their apply button without a second scroll. This holds on both platforms.

**Find a class page (desktop, option D).** One screen, no steps, up to 1400px wide with 32px sides. Top to bottom: the page headline row, one filter panel, a results line, then the calendar with a side column.

- **Filter panel:** background tertiary, 1px stroke light, 16px corners, 16px by 24px padding, 16px between its two rows. Row one is seven activity tiles in equal columns with 12px gaps. Row two holds, left to right, the Dates label, previous-week arrow, start date field, "to", end date field, next-week arrow, the Ages label, four age toggles, and the Reset filters link. Everything sits on one row; nothing else is added to it.
- **Results line:** the count and date span in header 1 on the left, the Calendar / List switch on the right.
- **Calendar and side column:** the calendar takes the remaining width, with a 300px side column 24px to its right. The side column holds the detail panel (selected day, one event card) and, below it, the plan summary. It sticks to the top of the window while the calendar scrolls.
- **Calendar grid:** seven equal columns, Sunday to Saturday, in whole weeks around the chosen date or range. A weekday header row in background tertiary, then one cell per day. Cells are background light with 1px stroke light gridlines, 8px padding, 8px between items, at least 240px tall, and every cell in a week is the same height. The outer edge uses the card radius.
- **What the grid shows:** one chosen date shows its whole week. A range shows only the days inside it; the other days in those weeks are hatched and empty. The default on load is today, in the current week.
- **List view:** the same days and filters as cards, four across, grouped under a day heading.
- **Date picker:** a popover that opens under the Dates fields, 360px wide, left-aligned to the first field.

## Elevation & Depth

Flat. Hierarchy comes from tint, hairline borders and size, not from shadow. The one exception is the date picker popover, which floats over the page and carries a single soft shadow (0 8px 24px at 16% text secondary) so it separates from the content under it. Nothing else casts one. Cards are white with a 1px stroke-light border on a tinted page. The prototype puts a soft drop shadow under its navigation bar; the live site's navigation sits transparent over the hero. Photographs are the only large depth in the interface.

Mobile is flat too. The tab bar separates from the content with a 1px stroke-light line, not a shadow.

## Shapes

Two corners only. Cards, panels and photographs use a 16px radius. Anything you press or choose from (buttons, chips, menus) is a full pill. No square corners on controls, and no radius in between. Both rules hold on mobile.

## Components

Components that appear on a phone have a `platform=desktop|mobile` variant property in Figma: `button`, `date-field`, `event-card`, `text-field` and `toggle`. Use a variant when the structure or the states differ, and a token mode when only a value differs. In this file, mobile versions end in `-mobile`. Every component without a mobile version is desktop only so far.

The descriptions below are the shared rules; "On mobile" lines say only what changes. Desktop sizes quoted elsewhere come from the desktop screens.

### Button

A pill with an optional leading and trailing icon (both toggles), 12px by 24px padding, label in button-label.

- **Primary (default):** navy fill, white label. One per screen, the action you most want taken on that screen. Place the positive action on the right when there are several buttons.
- **Secondary:** teal fill with a navy label. For a lower-priority action beside a primary. Never two secondaries in a row.
- **Disabled:** grey fill and grey label. Say why it is disabled in nearby text.
- **Link type:** no fill, navy label, optional icon. For expanding or navigating inside a card.
- **On mobile:** 56px high and usually full width, buttons stacked with the main one on top and the control gap between them. There is no hover; **pressed** replaces it (slate fill, white label). The link type has a 48px tap area even though only text shows.

### Chip

A white pill with a bold navy label, 4px by 24px padding. Labels a fact about an event, such as "Free class" in the prototype. Never a button: a chip is not pressable.

### Card

White, 16px corners, 1px stroke-light border, no shadow, 16px padding for header and content. An event card should show the title, time, price and whether it is indoors before any click (the prototype card does not show indoors yet), and its details expand in place. Never put two primary buttons on one card.

On mobile, use `event-card-mobile` (below).

### Menu

A white pill select with a stroke-light border, 46px high, label in menu-label, and a teal chevron. Placeholder text and the chevron turn grey when the menu is disabled or empty.

### Checkbox

Checked, unchecked, indeterminate and disabled states, navy, 8px from its label. Use it for filters such as "Free" or "Indoors". The keyboard focus ring is 3px in text-highlight with a 2px offset.

### Toggle

A pill that turns one option in a group on or off, such as an age range. Two states, default and selected, in the Figma `toggle` component (components page, `state=default` and `state=selected`, with a `label` text property). It is 96px wide and about 46px high, with the label in body-1 centered.

- **Default:** white fill, 1px stroke-light border, label-primary text.
- **Selected:** teal (background secondary) fill and border, text-secondary label, and a check icon in the left padding. The fill and the check always change together, so color is never the only signal.
- **Fixed width:** both states are exactly 96px, so selecting one never moves its neighbors. The check sits in the padding rather than beside the label, and the label weight does not change. Keep labels short enough to fit (the longest is "0-2" and "9+"); if a label would not fit, widen every toggle in the group, not just the one.
- **Selection:** several toggles in a group can be selected at once. The group has a visible label above it and 24px between toggles. Mark each one `aria-pressed` in code.
- **Not a button:** a toggle filters or sets an option and never submits. The primary button stays the one action on the screen.
- **On mobile:** 80px wide and 56px high. The fixed-width, check-plus-fill and never-a-button rules do not change.
- **Where it is used:** "Ages of your kids" on the Plan your days screen, in the form panel with the date range, the Indoors only checkbox and the primary "Show my days" button. Use a toggle for a short set of 2 to 5 options; use a checkbox for a single yes or no such as "Indoors only", and a menu for a longer list.

### Toggle, wide

The content-width cousin of the toggle (Figma `toggle-wide`, `state=default|selected`, with a `label` property) for labels longer than four characters. It hugs its label, with 8px by 24px padding. Selected is the same teal fill and check as the toggle. Used for the Calendar / List switch, where exactly one is always selected. Never use it for a group where all can be off.

### Activity tile

A photo tile for choosing what kind of class (Figma `activity-tile`, `state=default|selected`, `label` property). 56px high, 16px corners, label in header 3 (14px) in label secondary, bottom left, over a photo laid at 55% on background dark. Several can be on at once, and none on means every activity. Selected adds a 4px inner border in background secondary and a check before the label, so color is never the only signal. Seven tiles sit in one row with 12px gaps. In Figma the photo is a plain background dark fill.

### Date field

A pill that opens the date picker (Figma `date-field`, `state=filled|placeholder`, `label` property): 46px high, a regular calendar icon in text secondary, the date in body 1 in label primary. The empty state reads "Add end date" (or "Any date" where dates are optional) in text disabled. Two fields sit either side of "to" with 8px between each field and the word. A single date is allowed, so the end field may stay empty. On mobile it is full width, 56px high, with 18px text; the class picker uses one field for today's date.

### Button, outline

A quiet pill for secondary controls (Figma `button-outline`, `type=text|icon`): white, 1px stroke light, text secondary, 8px by 16px padding. Cancel in the date picker is the text type. The previous-week and next-week arrows are the icon type, holding a chevron. It is never the main action and does not replace the secondary (teal) button.

### Date picker

A popover for choosing one date or a range (Figma `date-picker`, built from `datepicker-day` and `button-outline`). 360px wide, white, 1px stroke light, 16px corners, 24px padding, and the only element with a shadow. From the top: a hint line in header 3, the month with previous and next chevrons, a Su to Sa row, the month's days, then Cancel (outline) on the left and Apply (primary) on the right.

- **Choosing:** the first click sets the start. A second click on a later day sets the end and makes a range. A second click on the same day, or Apply with no end, keeps a single date. Apply is disabled until there is a start.
- **Opening from the start field** begins a new selection with its first click; opening from the end field sets the end.
- **Past days** are disabled in text disabled and cannot be picked. Today carries a small dot.
- **Closing:** Apply, Cancel, Esc, or a click outside. Apply is the only one that changes the page.
- **Day states** (Figma `datepicker-day`): `default`, `today`, `selected` (a single date, a full teal circle), `range-start` and `range-end` (a teal circle capped on one side), `range` (background tertiary band, square) and `disabled`. Each day is 44 by 44.

### Calendar item

A class inside a day cell (Figma `calendar-item`, `state=default|in-plan` and `focus=false|true`, with `time`, `title` and `meta` properties). Three lines: time, bold title, then price and indoors or outdoors. That is the decision a parent makes, so it is on the item before any click. White with a stroke light border and 16px corners; in plan is teal with a check before the time; focus adds a 2px navy ring. A class that is open all day shows "Open all day" as its time and is listed last in its cell. An outdoor class on a rain day carries a small rain icon.

### Calendar day label

The date at the top of a cell (Figma `calendar-day-label`, `state=default|selected|today|past`, `day` property), in header 3. Selected sits in a teal pill. Today is selected plus a "Today" tag in label secondary on background dark. Past is text disabled. The first cell of the span and the first of a month also carry the month, as in "Nov 8".

### Event card

The class card (Figma `event-card`, `plan=add|added`, with `title`, `meta` and `location` properties), 300px wide in the detail panel and four across in list view. A photo, the title in header 2, then time, price and indoors or outdoors in header 3, the place with a pin, an age chip, and the actions. The chip uses the stroke light border so it shows on white. Actions are the secondary "Add to plan" button (a plus) and a link-style Details; once added the button reads "In your plan" with a check. Details open in place. Never two primary buttons on one card, and never a primary button here at all.

**On mobile:** full width (358px on a 390px screen), a 140px photo, the same facts in the same order, and the actions stacked: "Add to plan" first at 56px, then Details. One card per row.

### Text field

A pill for one line of typing (Figma `text-field`, `platform` and `state=empty|filled`, `value` property). White, stroke light border, 16px side padding. Empty shows a hint in text disabled; filled shows the value in text primary. 44px high on desktop, 56px with 18px text on mobile. One field per row on mobile.

### Tab bar (mobile only)

The main navigation on a phone, replacing the site header links. Three destinations: Classes, My plan, Photos. White, 1px stroke-light line on top, 8px above and 24px below the items, equal columns. Each item is 56px high with an icon over a short label. The current tab is text secondary; the others are text primary. Keep it to five destinations at most, and never put an action such as "Add to plan" in it.

### Notification (mobile only)

The reminder before a class. Lead with the class name and how soon it starts, then place and time, then what to bring. Offer at most two actions: the next step ("Get directions") and a way to put it off ("Remind me later"). The system draws the notification, so brand it through the words and the app name, not through colors or fonts.

### Camera and QR scan (mobile only)

Phone features, not brand components. The scan opens the class picker directly. The camera screen shows the view, one shutter within thumb reach, and Cancel. Ask for camera access at the moment it is needed, say why, and always leave a way to carry on without it.

### Plan summary

The running list under the detail panel (Figma `plan-summary`, `state=empty|filled`). Background tertiary, 16px corners, 16px padding. Empty says what to do next ("Nothing yet. Add a class and it shows up here."). Filled lists each class with its date and time and a Remove link, then one primary "Copy link to share" button, the single primary action on the page.

### Site header

The top bar and the main header as one piece (Figma `site-header`): the beach flag line in overline, then a 72px bar with the logo and the nav. "Find a class" is the current page, in header 3 with a 3px underline. The logo mark is a placeholder.

### Top bar

The full-width teal band above the navigation: background primary, an overline label in text secondary (the beach flag warning), 12px by 32px padding. It carries one short status line. Never put a button or a long message in it.

### Search panel

The pale teal panel that holds the date and activity filters and the search button: background tertiary, 16px corners, 24px padding, 8px between its controls. One search button per panel, and it is the primary button.

### Paragraph

Body copy: body 1 in text primary. Headings above it use text secondary.

## Do's and Don'ts

**Do**

- Put the trip dates first in search, as a range.
- Show price, time and whether it is indoors on the card before a click.
- Say what happened and what to do next on an empty result.
- Keep the primary button and filter Apply button visible without scrolling.
- Let people browse and book without creating an account.
- Use text secondary for headings and text primary for body copy.
- Pair every state color with a label or icon.
- Open the find page on today, in the current week, with past days greyed out.
- Let a parent pick one date or a range; never force an end date.
- Keep Reset filters on the same row as the filters it resets.
- Show every available class in the calendar, and let the filters take things away, rather than suggesting one per day.
- On mobile, set the frame to the Mobile mode and let the tokens change the sizes.
- On mobile, give every tappable thing at least 48px, including links and icons.
- On mobile, ask for the least typing possible; offer a tap (a name tag, today's date) before a keyboard.

**Don't**

- Don't use white text on the teal secondary fill; use the navy label.
- Don't use text highlight for any text; it is for icons, chevrons and focus only.
- Don't show more than one primary button in a view.
- Don't set price, date or time in the 10px note style.
- Don't write "no events found" when a nearby date or a looser filter has results.
- Don't add shadows to cards, or corners other than 16px and pill.
- Don't hardcode a hex value or a pixel number in a component; bind the named token.
- Don't let a toggle change width when it is selected; add the check inside the padding, not beside the label.
- Don't fill a selected toggle with the navy primary color; it would read as a second primary button.
- Don't use the browser's native date inputs; they cannot carry the brand. Use the date picker.
- Don't add a shadow to anything except the date picker popover.
- Don't fill the focused calendar item; use the 2px navy ring, so teal keeps meaning "in your plan".
- Don't make the filters a step-by-step sequence. The calendar is always visible and the filters refine it.
- Don't give the past-day tint a paint opacity; use an overlay layer at 30% node opacity.

- Don't depend on hover on mobile; nothing may be reachable only by hovering.
- Don't rename a token or component for a platform in Figma; add a mode value or a `platform` variant.
- Don't use the desktop calendar grid on a phone; seven columns do not fit.
- Don't make a mobile version of a component no mobile screen uses.

## Known Gaps

What this file does not know, so a reader does not fill it in by guessing:

- **Font:** the site and the first Figma styles called for Laca Pro. Laca is licensed, was not loading correctly on the live site (one of the client's reported issues), and could not be loaded in Figma's plugin environment, so the family was changed to Rubik (Google Fonts) on 2026-11-03. In Figma, 20 text layers on the mobile page are not bound to a style and may not have picked up the change.
- **Toggle:** the 96px width, the teal selected fill and the check are our own choices for the Plan your days screen. The wireframe showed selected toggles in black and did not specify a width. There is no disabled state, no focus-ring variant in Figma (the page uses the standard 3px text-highlight ring), and no spec for a group of more than five or for labels longer than four characters.
- **Display weight:** the Figma style uses Rubik Black (900) for the headline; the live site computes 800.
- **Linter:** Google's linter (`@google/design.md lint`, alpha) reports 0 errors and 5 warnings on this file: no `primary` color (below), and four disabled or placeholder entries, whose contrast is 1.5:1 or 2.8:1. Disabled controls are exempt from the WCAG contrast rule. Placeholder text is not, so the date field hint is still open.
- **Layers:** the spec describes one layer of tokens. This file adds a primitive layer inside the same groups (`blue-800`, `"8"`), and the linter resolves references through both layers. Four Figma primitives that no semantic token uses (`blue-400`, `pink-500`, `grey-400`, `grey-900`) and the radius primitives 4 and 8 are left out.
- **Primary color:** the Google spec expects a color named `primary`. This file keeps the Figma semantic names, so there is none. If one is chosen, the candidate is the teal top bar, `background-primary`.
- **Line heights:** every text style uses Figma's automatic line height for the font, so no line height is given in the type tokens. The two icon styles are fixed at 16px and are not type tokens.
- **Mobile is partial:** only the five "parent on the go" screens exist. Menu, checkbox, card, chip, date picker, calendar, plan summary, site header and activity tile have no mobile version. "My plan" has no screen. What the mobile date field opens is undecided.
- **Sizes between phone and desktop:** tablet, landscape and the width at which code switches from Desktop to Mobile are undecided.
- **Modes in this format:** the Google spec holds one value per token, so mobile values live in the Layout table and in `-mobile` entries. `body-1-mobile` exists only in this file; Figma uses a mode on `font-size/body`.
- **Filters use chips on mobile screens:** the class picker and photo tags use `chip` as a pressable control, but a chip is never a button. They should become toggles or a new filter component.
- **Inactive tabs in Figma** use text disabled (2.8:1 on white), which this file reserves for disabled controls. This file specifies text primary; update Figma.
- **Tab bar:** built as plain frames, not a component. Its 10px labels use the note style, which is meant for fine print. Consider a 12px label.
- **Pressed button:** the fill is bound to `text/primary`, a text token used as a background. A token such as `color/background/pressed` would be named for its job. Pressed exists only for the primary pill.
- **Mobile toggle:** the default variant has 24px side padding and the selected one 8px. The width is fixed, but the padding should match.
- **Mobile not yet verified:** nothing has been tried on a real phone or tested with a parent, and the HTML prototype has no mobile version of these screens. Loading, offline, error and denied-permission states are not designed.
- **Layout numbers:** the desktop measurements come from the live site, not from Figma. The Figma desktop page holds only a reference capture of the site, and the Figma card component is the 342px mobile size.
- **Uncolored bands:** the site's pink band (#fcb3b1) and cream section (#f7fbf9) have no semantic token. Figma has a pink primitive (#f8b2b1) that no semantic token uses.
- **Indoors on the card:** the event card and the calendar item now show "Indoors" or "Outdoors" with the price and time. The older prototype card on the home page still does not.
- **Find page, option D (2026-11-11):** the Figma page `Option D: Find a class` and the components in the section `Find a class: Option D components` on the components page follow this file. The working prototype is `little-adventures-prototype/find/option-d.html`, with a single-file copy `option-d-standalone.html`. Options A to C are earlier explorations and are not specified here.
- **Small type:** the find page uses 13px and 14px text (calendar items, labels, legend) and a 36px headline, as size overrides on header 3, body 1 and display. The ramp has no 13 or 14, so they are overrides, not styles. Recommended: add `type/body/small` (14), `type/caption` (13) and a smaller display, then rebind.
- **Past-day tint:** background disabled at 30% over white is derived, not a token. Figma builds it as an overlay layer at 30% node opacity; the prototype uses `color-mix(in srgb, #d3d3d3 30%, #ffffff)` under the name `--color-background-past`. Recommended: add `color/background/past` to the semantic collection.
- **Placeholders in Figma:** activity tiles and event card photos are flat fills, because the plugin cannot place the site photos. The prototype uses the existing card photos. The logo mark is a placeholder circle.
- **Date picker:** one month at a time. Days are real buttons (Tab and Enter work) and Esc closes it, but there are no arrow-key moves between days yet. A trip that crosses months needs the arrows. The picker has no time of day. Two months side by side is untested.
- **Sample data:** all classes, prices, times and the Thursday rain day in the prototype and the Figma page are invented. Only the location names come from adventuredfwb.com. Real availability, weather and prices are not connected.
- **Removed filters:** Indoors only and Free were in an earlier version of option D and were taken out. Indoor classes remain reachable through the Rainy day tile.
- **Weekday columns:** a Sunday to Saturday grid leaves early-week columns empty when the current week is half over (greyed past days). A grid that starts at today is untested.
- **Button icon toggles:** in the existing Figma `button` component the show-leading and show-trailing properties do not hide the icon layers; hide the layer directly on the instance.
- **Reasons:** the overview, rules and boundaries come from the class research (three fictional parent interviews and the Fixed-Dates Parent persona), the site's own copy and the Figma file. They have not been confirmed by the client. The mobile situation was written for class, and the notification, camera and tab bar rules are design judgment, not research findings.
