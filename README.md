# Paper Brutal

An Obsidian theme with warm paper surfaces, heavy ink rules and pink accents, in light and dark.

![Light mode](screenshots/light.png)
![Dark mode](screenshots/dark.png)

## What do I need to match the screenshots?

[Paper Brutal requires Obsidian 1.9.0 or later](manifest.json). The theme
alone gives you the paper background, ink borders and pink accents in
both color schemes. For the outline slider, calendar or custom ribbon
order, follow [the layout notes](#the-layout-in-the-screenshots). You can
skip those plugins if you only want the theme.

## Install

1. Copy `theme.css` and `manifest.json` into `<vault>/.obsidian/themes/Paper Brutal/`.
2. In **Settings → Appearance → Themes**, choose **Paper Brutal**.
3. Switch between light and dark with **Settings → Appearance → Base color scheme**. Both modes come from the one theme.

## How it is built

The rules only read role tokens (`--line`, `--paper`, `--paper-dark`, `--pink`, `--on-accent`, `--shadow`, `--tooltip-bg`, …). The `.theme-light` and `.theme-dark` blocks at the top of `theme.css` only assign colours to those roles. To restyle a mode, edit its palette block. To change the look of a component, edit its rule once and it updates in both modes.

Line system:

| Weight | Token | Used for |
| --- | --- | --- |
| 3px | `--rule-major` | pane dividers, tab bars, main tabs, status bar edge |
| 2px | `--rule-minor` | sidebar tab icons, buttons, menus, popovers, slider handle |
| 1px | `--hairline` | inside content only (tables) |

## The layout in the screenshots

The theme styles everything it touches on its own. The screenshots also use:

- [Quiet Outline](https://github.com/guopenghui/obsidian-quiet-outline) for the outline with the heading-level slider. Suggested settings are in `extras/quiet-outline-settings.json`.
- [Calendar](https://github.com/liamcain/obsidian-calendar-plugin) in the lower right sidebar.
- A core **Bases** table view (file name / modified time) in the lower right sidebar.
- `extras/paper-ribbon`, a tiny local plugin that puts the left ribbon shortcuts in this order: settings, reading view, source mode, search, graph, local graph, canvas, daily note, zoom in/out, reload. Copy the folder into `<vault>/.obsidian/plugins/` and enable it.

Plugin-specific styling (Quiet Outline, Calendar, Bases, Self-hosted LiveSync's in-editor overlay) is scoped to those plugins' classes, so it does nothing if they are not installed.

## Credits

Inspired by a screenshot of [@hobbieslab](https://x.com/hobbieslab/status/2118945895526097005)'s Obsidian setup.

## License

MIT
