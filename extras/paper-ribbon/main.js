// Ribbon layout from the Paper Brutal setup: settings first, then view/edit toggles,
// search, graphs, canvas, daily note, zoom, and reload.
const { Plugin, getIconIds } = require("obsidian");

const ITEMS = [
  { icon: "settings", title: "Open settings", run: (app) => app.setting.open() },
  { icon: "eye-off", title: "Toggle reading view", cmd: "markdown:toggle-preview" },
  { icon: "pen-off", title: "Toggle Live Preview/Source mode", cmd: "editor:toggle-source" },
  { icon: "text-search", fallback: "search", title: "Search", cmd: "global-search:open" },
  { icon: "git-fork", title: "Open graph view", cmd: "graph:open" },
  { icon: "network", fallback: "git-branch", title: "Open local graph", cmd: "graph:open-local" },
  { icon: "spline", fallback: "waypoints", title: "Create new canvas", cmd: "canvas:new-file" },
  { icon: "book-open", title: "Open today's daily note", cmd: "daily-notes" },
  { icon: "a-arrow-up", fallback: "zoom-in", title: "Zoom in", cmd: "window:zoom-in" },
  { icon: "a-arrow-down", fallback: "zoom-out", title: "Zoom out", cmd: "window:zoom-out" },
  { icon: "rotate-ccw", title: "Reload app without saving", cmd: "app:reload" },
];

module.exports = class PaperRibbon extends Plugin {
  onload() {
    const ids = new Set(getIconIds());
    const has = (name) => ids.has(name) || ids.has("lucide-" + name);
    this.app.workspace.onLayoutReady(() => {
      for (const item of ITEMS) {
        const icon = has(item.icon) || !item.fallback ? item.icon : item.fallback;
        this.addRibbonIcon(icon, item.title, () => {
          if (item.run) item.run(this.app);
          else this.app.commands.executeCommandById(item.cmd);
        });
      }
    });
  }
};
