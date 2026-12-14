# .cpt & .apex Sidecar File + RAM Sync

## What is a `.apex` File?

RAM Concept `.cpt` files store structural analysis entities only. To preserve all detailing and workflow data without altering the native `.cpt` format, Studio pairs every `.cpt` model with a **`<model>.apex`** JSON file in the **same folder**.

### Stored in `.apex`

| Category | Contents |
|---|---|
| **Markup & Review** | Markup sheets, Callouts, Revision Clouds, Arrows, Text Boxes, Stamps |
| **Component Rebar** | Built-in & custom rebar component definitions + placed rebar groups |
| **Plan Annotations** | Per-model Construction Lines (`RP`), Dimensions (`DI`), and User Notes |
| **2D Section Cuts** | Saved sections (`A-A`, `B-B`, ...) and far-clip crop depths |
| **Slab Colours** | Per-model slab thickness / TOC colour assignments |
| **Unsynced RAM Changes** | Record of queued model edits waiting to be synced to RAM |

## Load Behavior

- Always open the `.cpt` file as usual.
- If a matching `.apex` file exists in the same folder, Studio loads it automatically.
- Otherwise, Studio initializes and writes a fresh `.apex` file next to the `.cpt`.
