# Shortcuts & Object Snaps

<figure class="doc-figure">
  <img src="/images/modify-toolbar-icons.svg" alt="Modify Toolbar Icons and Revit Shortcuts" />
  <figcaption>Monochrome Modify toolbar icons paired with their two-letter Revit shortcuts.</figcaption>
</figure>

## 1. Two-Letter Revit-Style Shortcuts

Type directly on the plan (**no Enter required**). Customizable in the **Shortcuts** dialog.

| Shortcut | Command | Category | Description |
|---|---|---|---|
| <kbd>D</kbd><kbd>T</kbd> | **Draw PT Tendon** | <span class="badge-pill badge-amber">PT</span> | Draw new multi-span PT tendon polyline |
| <kbd>M</kbd><kbd>V</kbd> | **Move** | <span class="badge-pill badge-blue">Modify</span> | Move selected tendons or markup items |
| <kbd>C</kbd><kbd>O</kbd> | **Copy** | <span class="badge-pill badge-blue">Modify</span> | Copy (`1200*3` array copy, hold <kbd>Ctrl</kbd> for Multiple) |
| <kbd>A</kbd><kbd>L</kbd> | **Align** | <span class="badge-pill badge-blue">Modify</span> | Align tendons to columns, walls, or reference lines |
| <kbd>T</kbd><kbd>R</kbd> | **Trim / Extend** | <span class="badge-pill badge-blue">Modify</span> | Trim or extend tendons to boundary |
| <kbd>A</kbd><kbd>R</kbd> | **Array** | <span class="badge-pill badge-blue">Modify</span> | Linear array by count or spacing |
| <kbd>E</kbd><kbd>Q</kbd> | **Distribute** | <span class="badge-pill badge-blue">Modify</span> | Distribute spacing evenly |
| <kbd>R</kbd><kbd>O</kbd> | **Rotate** | <span class="badge-pill badge-blue">Modify</span> | Rotate selection around center |
| <kbd>M</kbd><kbd>M</kbd> | **Mirror** | <span class="badge-pill badge-blue">Modify</span> | Mirror across axis |
| <kbd>C</kbd><kbd>S</kbd> | **Create Similar** | <span class="badge-pill badge-blue">Modify</span> | Create similar tendon, node, or rebar cluster |
| <kbd>M</kbd><kbd>A</kbd> | **Match Properties** | <span class="badge-pill badge-blue">Modify</span> | Copy properties from source to target |
| <kbd>P</kbd><kbd>P</kbd> | **Profile Polyline** | <span class="badge-pill badge-amber">PT</span> | Batch-assign elevations along a polyline |
| <kbd>I</kbd><kbd>N</kbd> | **Insert Node** | <span class="badge-pill badge-amber">PT</span> | Insert profile control node on tendon |
| <kbd>S</kbd><kbd>A</kbd> | **Same Profile** | <span class="badge-pill badge-amber">PT</span> | Select all nodes sharing the same elevation |
| <kbd>S</kbd><kbd>W</kbd> | **Swap Ends** | <span class="badge-pill badge-amber">PT</span> | Swap Live / Dead stressing end |
| <kbd>S</kbd><kbd>B</kbd> | **Stress Both** | <span class="badge-pill badge-amber">PT</span> | Stress both tendon ends |
| <kbd>S</kbd><kbd>C</kbd> | **Section Along** | <span class="badge-pill badge-green">View</span> | Cut 2D section along selected tendon |
| <kbd>T</kbd><kbd>H</kbd> | **Tendon Health** | <span class="badge-pill badge-amber">PT</span> | Run tendon geometry &amp; health audit |
| <kbd>D</kbd><kbd>I</kbd> | **Dimension** | <span class="badge-pill badge-green">Annotate</span> | Place linear / continuous dimension (with EQ) |
| <kbd>R</kbd><kbd>P</kbd> | **Construction Line** | <span class="badge-pill badge-green">Annotate</span> | Place infinite reference plane |
| <kbd>M</kbd><kbd>E</kbd> | **Measure** | <span class="badge-pill badge-green">Annotate</span> | Measure distance between 2 points |
| <kbd>Z</kbd><kbd>F</kbd> | **Zoom Fit** | <span class="badge-pill badge-green">View</span> | Fit model extents |
| <kbd>S</kbd><kbd>N</kbd> | **Snap Settings** | <span class="badge-pill badge-green">View</span> | Open Snap Settings dialog |

## 2. One-Shot Snap Overrides & Direct Input

| Action | Effect |
|---|---|
| Type number (`mm`) + <kbd>Enter</kbd> | Move or draw exact distance along cursor direction |
| Type `1200*3` + <kbd>Enter</kbd> (Copy) | Create 3 copies spaced `1200 mm` apart |
| Hold <kbd>Ctrl</kbd> during Copy | Multiple continuous copy |
| Hold <kbd>Shift</kbd> | Lock angle to `45°` increments |
| <kbd>S</kbd><kbd>E</kbd> / <kbd>S</kbd><kbd>M</kbd> / <kbd>S</kbd><kbd>I</kbd> / <kbd>S</kbd><kbd>C</kbd> / <kbd>S</kbd><kbd>P</kbd> / <kbd>S</kbd><kbd>N</kbd> / <kbd>S</kbd><kbd>T</kbd> | One-shot snap override (End, Mid, Intersect, Center, Perp, Nearest, Tangent) |
| <kbd>S</kbd><kbd>O</kbd> | Temporarily disable snaps for the next click |
| <kbd>Esc</kbd> | Clear typed value → Lift pen → Exit tool |
