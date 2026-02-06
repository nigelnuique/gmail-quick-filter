# Gmail Quick Filter

A Chrome extension that lets you create Gmail filters from the currently open email with one click.

## Features

- **One-click filter creation** — Open any email, click the 📧 button, and the filter dialog opens with the sender's email pre-filled
- **Keyboard shortcut** — Press `Ctrl+Shift+F` (or `Cmd+Shift+F` on Mac) for even faster access
- **Smart email extraction** — Automatically finds the sender's email from the open message
- **Clipboard backup** — Email is copied to clipboard in case auto-fill fails

## Installation

### From Source (Developer Mode)

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked"
5. Select the extension folder

### Usage

1. Open any email in Gmail
2. Click the 📧 button (bottom right) or press `Ctrl+Shift+F`
3. The search options dialog opens with the "From" field pre-filled
4. Click "Create filter" to proceed with filter creation
5. Choose your filter actions (label, archive, delete, etc.)

## How It Works

The extension:
1. Extracts the sender's email address from the currently open email
2. Clicks Gmail's "Advanced search options" button
3. Waits for the dialog to appear
4. Fills the "From" field with the sender's email
5. You then click "Create filter" and configure the filter actions

## Permissions

- `activeTab` — To interact with the current Gmail tab
- `host_permissions` for `mail.google.com` — To run on Gmail pages

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+Shift+F` | Create filter from current email (Windows/Linux) |
| `Cmd+Shift+F` | Create filter from current email (Mac) |

You can customize the shortcut at `chrome://extensions/shortcuts`

## Troubleshooting

**Button doesn't appear:**
- Make sure you're on `mail.google.com`
- Try refreshing the page
- Check that the extension is enabled in `chrome://extensions`

**Email not detected:**
- Make sure you have an email open (not just the inbox list)
- The sender info must be visible on the page

**From field not filling:**
- The email is copied to your clipboard as a backup
- Paste it manually into the From field

## License

MIT License — feel free to modify and distribute.

## Author

Built by [Nigel Nuique](https://github.com/nigelnuique) with assistance from Count Orlok 🦇
