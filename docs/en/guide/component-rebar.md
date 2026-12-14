# Markup & Component Rebar (Revit JSON)

## Markup Sheets

- Create `Top`, `Bottom`, `Shear`, or `General` markup sheets over a halftone RAM Concept plan underlay.
- Click the **`⋮`** button on the right edge of any sheet card to **Duplicate** or **Remove** it.

## Component Rebar Library

1. Click **`Component Rebar`** on the **Markup** tab to open the right-side component library panel.
2. **Place components in 2 ways**:
   - **Drag & Drop** any component card directly onto the plan canvas.
   - Click **`Draw`** on a card to trace/draw it interactively.
3. Click **`+ Create Component`** to define custom rebar components with full dimensions, hooks, bar line ratio, dimension offset, and tag offset.

## Export JSON for Revit

Click **`JSON`** in the Component Rebar panel to export a `.revit-rebar.json` file (in `mm`) containing exact `barLinePointsMm`, `distributionLineMm`, `dimension`, and `tag` coordinates ready for Revit redraw.
