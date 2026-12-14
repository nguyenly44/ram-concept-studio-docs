# Drawing & Editing PT Tendons

RAM Concept Hybrid Studio brings direct **Revit-style drafting and editing** to RAM Concept 2025 post-tensioned tendons.

<figure class="doc-figure">
  <img src="/images/pt-tendon-profile.svg" alt="Multi-Span PT Tendon Profile and Draw PT Tendon Tool" />
  <figcaption>RAM Concept-style alternating High / Low profile elevation placement when drawing new tendons with DT.</figcaption>
</figure>

## 1. Draw New PT Tendon (<kbd>D</kbd><kbd>T</kbd>)

Open **PT & Rebar → Draw PT Tendon** or type <kbd>D</kbd><kbd>T</kbd>.

### Step 1 — Configure Tool Options
- **Dir**: `Auto` (infers Latitude X or Longitude Y from segment angle), `X (Lat)`, or `Y (Lon)`.
- **Strands**: Strand count per tendon (default `4`).
- **Alt High/Low**: Automatically alternates **Top Cover** (support high point) and **Bottom Cover** (mid-span low point) across spans.
- **Cover (mm)**: Default concrete cover (e.g. `30 mm`).

### Step 2 — Trace Multi-Span Polyline
1. Click the start point (full Object Snaps to columns, walls, slab edges, reference planes).
2. Aim along the tendon path — hold <kbd>Shift</kbd> for `45°` lock or **type exact length (`mm`)** + <kbd>Enter</kbd>.
3. Click subsequent points to chain spans continuously.
4. Press <kbd>Esc</kbd> **once** to lift the pen and start a new tendon; press <kbd>Esc</kbd> **twice** or right-click to exit.

## 2. Floating Monochrome Modify Toolbar

<figure class="doc-figure">
  <img src="/images/modify-toolbar-icons.svg" alt="Floating Modify Toolbar Icons and Shortcuts" />
  <figcaption>Quick visual legend for every monochrome icon on the floating Modify toolbar and its two-letter Revit shortcut.</figcaption>
</figure>

| Icon | Command | Shortcut | Usage & Tips |
|---|---|---|---|
| <span class="tool-icon"><svg viewBox="0 0 24 24"><path d="M5 9l-3 3 3 3"/><path d="M9 5l3-3 3 3"/><path d="M15 19l-3 3-3-3"/><path d="M19 9l3 3-3 3"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/></svg></span> | **Move** | <kbd>M</kbd><kbd>V</kbd> | Select tendons/nodes → type distance (`mm`) + <kbd>Enter</kbd>. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg></span> | **Copy** | <kbd>C</kbd><kbd>O</kbd> | Type `1200*3` for 3 copies spaced `1200 mm`; hold <kbd>Ctrl</kbd> for Multiple. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><line x1="4" y1="4" x2="4" y2="20"/><rect x="8" y="6" width="12" height="4" rx="1"/><rect x="8" y="14" width="8" height="4" rx="1"/></svg></span> | **Align** | <kbd>A</kbd><kbd>L</kbd> | Pick reference edge (column/wall/tendon), then pick tendon ends or chains. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/></svg></span> | **Trim / Extend** | <kbd>T</kbd><kbd>R</kbd> | Pick boundary line first, then click tendons to trim or extend. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg></span> | **Array** | <kbd>A</kbd><kbd>R</kbd> | Supports `Second Offset`, `Move to Last`, and `Drag by Spacing`. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg></span> | **Insert Node** | <kbd>I</kbd><kbd>N</kbd> | Click any manual tendon segment to split and insert a profile control node. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M5 17A12 12 0 0 1 17 5"/></svg></span> | **Profile Polyline** | <kbd>P</kbd><kbd>P</kbd> | Draw one polyline across multiple tendons to batch-assign support/span elevations. |
