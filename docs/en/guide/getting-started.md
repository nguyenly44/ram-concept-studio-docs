# Quick Start

**RAM Concept Hybrid Studio** works alongside **RAM Concept 2025** in two execution modes:

1. **Headless Mode (Default)**: Opens `.cpt` models non-destructively via a temporary working copy. Your original `.cpt` is only overwritten when you click **Save**.
2. **Live GUI Mode**: Launches or attaches to a running RAM Concept 2025 window over the Scripting Server port for live two-way synchronization.

## Opening a Project

1. Click **File → Open .cpt** (or choose from Recent Models).
2. Studio loads the 2D/3D model and automatically checks the same folder for a paired **`.apex`** file:
   - If `<model>.apex` exists: Studio restores all Markups, Component Rebar, annotations, section cuts, and slab colours automatically.
   - If `<model>.apex` does not exist: Studio treats it as a new project and creates `<model>.apex` automatically.

## Language & RAM Sync Controls

Located in the top-right title bar beside the **`EN / VI`** language switcher:

- **Auto-sync icon (Lightning)**:
  - **On**: Edits are synced to RAM immediately in the background.
  - **Off**: Edits appear instantly in Studio and queue up until you click **Sync**.
- **Sync button**: Displays pending count (e.g. `Sync (5)`) and flushes all queued edits to RAM in a single undoable step.
