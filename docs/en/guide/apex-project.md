# .cpt & .apex Sidecar File + RAM Sync

Every PT slab project in RAM Concept Hybrid Studio uses a **paired-file architecture** that preserves your native `.cpt` file untouched while storing all extended detailing and workspace data in a human-readable `.apex` JSON file.

<figure class="doc-figure">
  <img src="/images/apex-sync-flow.svg" alt="Paired .cpt and .apex Architecture and RAM Sync Pipeline" />
  <figcaption>Data flow between native RAM Concept (.cpt), Studio sidecar (.apex), RAM Concept 2025 Engine, and Revit JSON export.</figcaption>
</figure>

## 1. Automatic Load & Create Rules

1. Always open your project via the standard **`.cpt`** file (**File → Open .cpt**).
2. Studio checks the **same directory** for a matching **`<model>.apex`** file:
   - **`.apex` exists**: Loads `.cpt` and restores all Markups, Component Rebar, annotations, section cuts, and slab colours automatically.
   - **`.apex` does not exist**: Treats the model as a new project and automatically creates `<model>.apex` alongside `.cpt`.

::: info Seamless Legacy Migration
If a legacy `.markup.json` file is present in the same folder, Studio migrates it automatically into the new `.apex` file on first open.
:::

## 2. What Is Stored in `.apex`

| Category | Contents | Stored in `.cpt`? |
|---|---|---|
| **Markup Sheets & Review** | Sheets (`Top/Bottom/Shear/General`), Callouts, Revision Clouds, Arrows, Text, Stamps | No — `.apex` only |
| **Component Rebar Library** | Built-in & custom rebar components (dimensions, hooks, bar ratio, dim/tag offsets) + placed clusters | No — `.apex` only |
| **Plan Annotations** | Per-model Construction Lines (`RP`), Dimensions (`DI`), and User Notes | No — `.apex` only |
| **2D Section Cuts** | Named sections (`A-A`, `B-B`, ...) and far-clip crop depths | No — `.apex` only |
| **Slab Colours** | Per-model thickness / TOC colour scheme | No — `.apex` only |
| **Unsynced RAM Changes** | Audit list of queued edits recorded while Auto-sync was off | Committed on **Sync** |

::: warning Sharing Projects
Keep both `Model.cpt` and `Model.apex` together in the same folder when sharing with teammates so all markups, sections, and rebar components load seamlessly.
:::
