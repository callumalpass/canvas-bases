# Changelog

## Unreleased

- Added per-zone **Drag-out action** (`Do nothing` or `Return property to previous state`), snapshotting writable properties on zone entry and restoring them when dragging cards back out onto open canvas.
- Replaced bounded scrollbar panning with an unconstrained infinite canvas camera supporting negative coordinates, synced radial dot grid, wheel/trackpad panning, clickable 100% zoom reset, **Select (`V`)** and **Hand (`H` / hold `Space` / middle-click)** pan tools that work across cards, zones, and nested controls.
- Automatically align single-property zone cards (and unassigned cards) in Base sort order when cards move between zones or Base sort order changes, while preserving zone rectangles during **Reset layout**.
- Upgraded TaskNotes cards to compact interactive Kanban-style cards with clickable Status, Priority, Smart Pomodoro, Scheduled, Due, Time Estimate, and Project controls.
- Dismiss external Bases toolbar popovers cleanly on pointer down inside Canvas Bases, and wrap toolbar buttons smoothly down to compact widths before collapsing to icon-only buttons at 500px and below.
- Fixed integration with the published mdbase plugin (`mdbase-sync`), requiring
  API v1 and interop profile 0.1 with **Allow plugin integrations** enabled.
  Missing or disabled integrations remain quiet while waiting for availability.
- Updated the mdbase interop dependency to stable 0.1.0 and aligned canvas drop
  events with the spec's board/file/zone/position structure, preserving custom
  zone IDs. Added a TaskNotes Workflows example.
- TaskNotes file-menu integration now recognizes tasks through the public runtime
  API instead of the private cache manager, including on TaskNotes v5.

- (#9) Relationship edges now recognize Markdown links such as
  `[Beta](Tasks/Beta.md)` in configured link properties, and removing a property
  link from an edge menu now matches Markdown-link values. New links created by
  dragging between cards are still written as wikilinks. Thanks to @jannikgade
  for requesting this.

## 0.1.5 - 2026-09-22

- (#23) Fixed TaskNotes project links created by dragging between cards to follow
  TaskNotes' link formatting preferences, relative to the child task, instead of
  always using full-path wikilinks. Thanks to @lodalisa for reporting this.

## 0.1.4 - 2026-08-16

- (#17) Restored single-finger board panning on touch devices without triggering
  the marquee-selection menu. Thanks to @alwarez777 for reporting this.
- (#13) Made new Canvas Bases views inherit the configured global layout, edge,
  card, TaskNotes, and update-rule defaults. Thanks to @alwarez777 for reporting
  this.
- (#18) Added **Create note** to the board context menu. The Obsidian Bases note
  creation flow applies compatible properties from the current Base filters so
  the new note can appear in the view. Thanks to @bangbangbanggit for suggesting
  this.
- Raised the minimum supported Obsidian version to 1.10.2 for the official
  filter-aware Bases note creation API.

## 0.1.3 - 2026-08-07

- (#3, #6, #8) Kept the Canvas Bases toolbar in the view layout instead of opening
  it over the board. Narrow embedded views now use a compact, horizontally
  scrollable icon row so controls do not cover note cards, including when
  translated labels are longer. Thanks to @randomness42, @bepolymathe, and
  @UniqueClone for reporting this.
- Added the `canvas.card.create@1.0.0` action provider for granted compatible
  applications to add text or file cards to a Canvas.
- Published `canvas.drop@1.0.0` as a JSON-Schema-defined CloudEvent after notes
  are dropped into active groups. Canvas Bases now uses the interoperability
  bridge only for cross-application events and actions; its own TaskNotes zone
  behavior continues to use the TaskNotes API directly.
- (#5) Rendered image and PDF rows as read-only attachment cards instead of
  editable Markdown bodies, preventing binary files from being overwritten
  when a Canvas Bases card is saved. Thanks to @yumizyg and @microsloppy for
  reporting this.
- Updated the bundled interoperability dependency to include its current URI
  validation security fixes.
- Added black-box interoperability checks for the Canvas action provider and
  two-subscriber event delivery.

## 0.1.2 - 2026-06-09

- Hardened release-review linting so unsafe TypeScript boundary access is caught
  before publication.
- Refreshed the README demo media and recording copy to use the Canvas Bases
  naming consistently.

## 0.1.1

- Added the MIT license file for the published plugin.
- Refined the plugin-directory description to avoid redundant wording.

## 0.1.0

- Initial release of Canvas Bases for live canvas-style Bases layouts and JSON
  Canvas materialization.
- Added the Canvas Bases layout for `.base` views, with draggable and resizable
  cards, zooming, panning, group frames, card colors, editable note bodies,
  manual notes, text cards, and linked Canvas settings stored in the Base view
  config.
- Added commands to create and update JSON Canvas files from the active Bases
  view, preserving manual Canvas content while keeping Canvas Bases-owned nodes
  and edges stable across updates.
- Added frontmatter relationship links, visible relationship edges, assignment
  zones, and optional TaskNotes-aware actions for task relationships and task
  state updates.
- Added starter files, localized UI strings, README documentation, and demo
  media for the first-run workflow.
