# Quick Start

**RAM Concept Hybrid Studio** runs alongside **RAM Concept 2025** to deliver high-speed, Revit-style post-tensioned (PT) slab editing and 2D rebar detailing.

<figure class="doc-figure">
  <img src="/images/hero-workspace.svg" alt="RAM Concept Hybrid Studio Workspace Overview" />
  <figcaption>Workspace overview: Title-bar Auto/Sync/Language/Guide controls, floating monochrome Modify toolbar, synchronized 2D Plan &amp; Section viewports, and collapsible Component Rebar library.</figcaption>
</figure>

## 1. Dual Execution Modes

| Mode | Badge | How It Works | Best For |
|---|---|---|---|
| **Headless (Default)** | <span class="badge-pill badge-green">Headless</span> | Opens `.cpt` via a temporary working copy. **Original `.cpt` is never modified** until you click **Save**. | Daily PT editing, batch studies, safe model reviews. |
| **Live GUI** | <span class="badge-pill badge-blue">RAM Live</span> | Launches or attaches to a running RAM Concept 2025 window over the Scripting Server port. | Side-by-side verification with native RAM Concept UI. |

## 2. Title-Bar Quick Controls

Pinned in the top-right corner across every Ribbon tab:

| Icon | Control | Behavior |
|---|---|---|
| <span class="tool-icon"><svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></span> **Auto-sync** | Automatic RAM sync | **On**: Flushes edits to RAM immediately in the background.<br>**Off**: Queues edits locally for zero-lag editing until you click **Sync**. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg></span> **Sync** | Push queued edits to RAM | Displays pending count (e.g. `Sync (5)`) and commits all queued edits in **one undoable step**. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span> **VI / EN** | Language Switcher | Switches all Ribbon tabs, dialogs, and documentation links live between Vietnamese and English. |
| <span class="tool-icon"><svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></span> **Guide** | Online User Guide | Opens this documentation site in the active UI language. |

::: tip Pro Workflow
When editing dozens of PT tendons in sequence, toggle **Auto-sync Off**, perform all `MV / CO / AL / TR` edits instantaneously, then click **Sync** once to commit everything in a single batch.
:::
