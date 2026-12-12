FakeDeafen - Vencord Plugin
A Vencord plugin that shows the deafen icon (🔇 red headphones) to your friends while you can still hear and speak normally.
Features
✅ Shows deafen status to others in voice channels
✅ Your microphone and audio still work perfectly
✅ Toolbar button for quick toggle
✅ Settings panel to enable/disable
✅ Lightweight and simple
Installation
Option 1: Vencord Settings (Easiest)
Open Discord with Vencord installed
Press `Ctrl+Shift+I` to open DevTools
Go to Console tab
Paste and run this command:
```javascript
fetch("https://raw.githubusercontent.com/YOUR_USERNAME/fake-deafen/main/fake-deafen.plugin.ts")
  .then(r => r.text())
  .then(code => {
    const blob = new Blob([code], { type: "text/typescript" });
    const url = URL.createObjectURL(blob);
    window.vencord?.installPlugin?.(url);
  });
```
(Replace the URL with where you host the file, or use Option 2)
Option 2: Local File (Manual)
Download `fake-deafen.plugin.ts` from this folder
Open Vencord settings (`Ctrl+Shift+I` → Vencord tab → Plugins)
Click "Add Plugin" → "From File"
Select the downloaded `.ts` file
Enable "FakeDeafen" in the plugin list
Option 3: Vencord Online Plugin Installer
Go to vencord.dev/plugins
Search for "FakeDeafen" (if published) or use the "Install from URL" feature
Paste the raw GitHub URL to the `.ts` file
Usage
Toolbar button: Click the 🎧 headphones icon in the toolbar (top-right near settings)
Settings: User Settings → Plugins → FakeDeafen → Toggle "Enable Fake Deafen"
Keyboard shortcut: Can be bound in Vencord settings → Keybinds
How It Works
The plugin patches Discord's voice state getters to report `selfDeaf: true` to the UI/other users, while not actually calling Discord's deafen API. Your local audio input/output remains completely unaffected.
Compatibility
✅ Vencord (Desktop & Browser)
✅ Works in voice channels, stage channels, and calls
❌ Not compatible with BetterDiscord (different plugin format)
Uninstall
Vencord Settings → Plugins → FakeDeafen → Click Remove
Or disable it in the plugin list
Safety
This is a client-side visual modification only. It does not:
Send fake packets to Discord's servers
Modify network traffic
Interfere with actual voice connectivity
Violate Discord ToS (it's purely cosmetic on your end)
---
Enjoy confusing your friends! 😎
