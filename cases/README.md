# Cases

One Markdown file per case, filed by case type. Each file works three ways:

- **For you:** it reads like a clean case summary on GitHub.
- **For the game:** every file becomes a Case Drill in the industry rooms. Add a file and it's in the game.
- **For Claude:** the whole file is the interviewer guide for live practice.

Every case is written in our own words from a casebook, with the book and page so you can find the original. The
full catalog of cases, done or not, is in [docs/case-library.md](../docs/case-library.md).

## Folders

| Folder | Type (use exactly this in `type:`) |
|---|---|
| `profitability/` | Profitability |
| `ma-pe/` | M&A and Private Equity |
| `market-entry/` | Market Entry |
| `growth/` | Growth and Revenue |
| `operations/` | Operations and Cost |
| `pricing/` | Pricing |
| `investment/` | Investment and Opportunity |
| `new-product/` | New Product and Launch |
| `wildcard/` | Unconventional and Wildcard |

## Format

[profitability/rubicon.md](profitability/rubicon.md) is a complete example. Sections go in this order; the ones
marked *optional* are for live practice and Claude, and the game skips them, except **Clarifying answers**: the
drill shows them after you restate the case, and Claude uses them to answer your clarifying questions.

```markdown
---
id: rubicon                          # unique; never change it (scores are saved under it)
title: Rubicon Co.
source: Michigan Ross 2022, page 59  # exactly "<book>, page <n>"
type: Profitability                  # one of the types above
industries: [airline]                # industry rooms it fits: airline, automotive, retail, energy, finserv,
                                     # healthcare, manufacturing, media, nonprofit, pharma, pe, restaurant,
                                     # tech, telecom, utilities
difficulty: Medium                   # optional
led_by: interviewee                  # optional: interviewee or interviewer
---

# Rubicon Co.

## Prompt
What the interviewer reads out.

## Clarifying answers            (optional, used by the drill's first step)
- **Goal:** answers to give only if asked.

## Framework
Six buckets, three good ones checked. Each decoy ends with *why it's off, in italics*.
- [x] A good bucket
- [ ] A decoy *Why it's off.*

## Key facts
- The data the player gets after the framework (the drill's "what the data shows").

## Exhibit 1: Title
```chart
{ "kind": "bar", "categories": [...], "series": [{ "name": "...", "values": [...] }] }
```
**Ask:** What stands out?
- [x] The right reading
- [ ] A wrong one
**Why:** The "so what".

## Math
**Ask:** The question.
- [ ] Wrong
- [x] Right
**Work:** The worked steps.

## Brainstorm                      (optional)

## Recommendation
- [x] The best recommendation
- [ ] A weaker one
**Why:** Why the best one wins.
**Risks:** ...                     (optional)
**Next steps:** ...                (optional)
```

### Exhibits

- `kind` is `bar`, `line` or `table`.
- Bar and line: `categories` are the x-axis labels, and each series is one color, with one number per category
  (`null` leaves a gap).
- Table: `categories` are the column headers, and each series is a row (`name` is the row label). Values can be text.
- Optional: `"unit": { "prefix": "$", "suffix": "%", "decimals": 2 }` and `"note": "a line under the chart"`.
- Use the casebook's own numbers. If an exhibit is a map or a picture with no numbers, describe it in words under the
  heading and leave out the chart block and the question.
- A case can have several exhibits. The drill asks about the first one that has an **Ask:** with checkboxes; the
  others are reference for live practice.

### Checks

`npm test` reads every file here. It fails, naming the file and the problem, if a required section is missing, a
checklist doesn't have exactly one checked answer (three for Framework), the type or industries are unknown, or a
chart is malformed.
