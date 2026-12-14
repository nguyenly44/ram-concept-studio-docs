# Drawing & Editing PT Tendons

## Draw New PT Tendon (`DT`)

Open **PT & Rebar → Draw PT Tendon** (or type **`DT`**):

1. Configure **Tool Options**:
   - **Dir**: `Auto` (by draw angle), `X (Lat)`, or `Y (Lon)`.
   - **Strands**: Default `4`.
   - **Alt High/Low**: Automatically alternates Top Cover (high point) and Bottom Cover (low point) across spans, following RAM Concept conventions.
   - **Cover (mm)**: Default `30 mm`.
2. Click consecutive points on the plan (snaps, `Shift` 45° lock, and typed `mm` distance + `Enter` are all supported).
3. Press **`Esc` once** to lift the pen and start a new tendon chain; press **`Esc` twice** or right-click to exit.

## Revit-Style Modify Commands

- **`MV` (Move)** / **`CO` (Copy)**: Supports typed distance (`mm`), `1200*3` array copy, and `Ctrl`-click multiple copy.
- **`AL` (Align)** / **`TR` (Trim / Extend)** / **`AR` (Array)** / **`EQ` (Distribute)** / **`RO` (Rotate)** / **`MM` (Mirror)**.
- **`CS` (Create Similar)** & **`MA` (Match Properties)**.
- **`PP` (Profile Polyline)** & **`IN` (Insert Node)**.
