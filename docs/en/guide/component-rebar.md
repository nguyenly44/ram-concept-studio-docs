# Markup & Component Rebar (Revit JSON)

The **Markup** workspace enables 2D reinforcement detailing and design review over a halftone RAM Concept plan underlay without modifying the analysis model.

<figure class="doc-figure">
  <img src="/images/component-rebar-anatomy.svg" alt="Component Rebar Geometry and Revit JSON Mapping" />
  <figcaption>Complete parametric anatomy of a Rebar Component: representative bar, hooks, distribution range W, dimension line offset, and callout tag exported directly to Revit JSON.</figcaption>
</figure>

## 1. Markup Sheets

- Open **Markup → New Markup Sheet** to create independent sheets (`Top`, `Bottom`, `Shear`, `General`).
- Click the **`⋮`** button on the right edge of any sheet card to **Duplicate** or **Remove** it.

## 2. Component Rebar Library (Right Panel)

1. Click **`Component Rebar`** on the **Markup** tab to toggle the right-side library panel.
2. **Two ways to place components**:
   - **Drag & Drop**: Drag any component card directly onto the plan canvas to place a complete rebar cluster with its configured bar length, distribution width, dim offset, and tag.
   - **Click `Draw`**: Activates interactive drawing preloaded with that component's specification.
3. **Create Custom Components (`+ Create Component`)**:

| Group | Parameters | Role in Revit JSON |
|---|---|---|
| **Rebar Spec** | Name, Shape (`Straight / HookStart / HookBoth / Cranked / Hairpin / Diagonal`), Layer (`T1/T2/B1/B2/Extra`), Diameter, Spacing Mode | Maps directly to Revit Rebar Shape, Bar Type, and quantity |
| **Geometry Dimensions** | Bar Length (`mm`), Distribution Width (`mm`), Start/End Hook (`mm`), Concrete Cover (`mm`) | Generates exact `barLinePointsMm[]` and `distributionLineMm[]` |
| **Bar Line, Dim & Tag** | Bar Line Ratio (`0.0 – 1.0`), Dim Placement (`Above/Below/Left/Right/Center`), Dim Offset (`mm`), Tag Offset (`X/Y mm`) | Recreates Detail Lines, Dimensions, and Rebar Tags cleanly in Revit |

## 3. Export Revit-Ready JSON

Click **`JSON`** at the top of the **Component Rebar** panel to export `.revit-rebar.json` (units: `mm`) containing exact coordinates for every placed bar polyline, distribution line, dimension, and callout tag.
