# Currency Converter

A fast, lightweight browser extension for real-time currency conversion. Supports 162 currencies with live exchange rates.

## Features

- **162 currencies** with full names, sorted alphabetically
- **Real-time exchange rates** from [exchangerate-api.com](https://www.exchangerate-api.com/) (updated every 24 hours)
- **Multiple rows** — compare up to 10 currencies at once
- **Add / Remove** currency rows on the fly
- **Offline support** — falls back to cached rates when offline
- **Lightweight** — no background scripts, no analytics, no tracking
- **Minimal permissions** — only `storage` (for caching) and one API host

## Browser Support

| Browser | Status |
|---------|--------|
| Chrome  | Available (`chrome/`) |
| Firefox | Planned |
| Edge    | Planned |

## Installation

### Chrome (Developer Mode)

1. Clone or download this repository
2. Open `chrome://extensions/` in Chrome
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked** and select the `chrome/` folder
5. Click the extension icon in the toolbar to use

### Chrome Web Store

Coming soon.

## Project Structure

```
currency-converter/
├── chrome/              # Chrome extension (Manifest V3)
│   ├── manifest.json
│   ├── popup.html
│   ├── popup.css
│   ├── popup.js
│   └── icons/
├── shared/              # Shared assets across browsers
│   └── icons/
├── LICENSE
└── README.md
```

## Credits

Inspired by the [Currency Converter](https://addons.mozilla.org/en-US/firefox/addon/currency-converter-ff/) Firefox extension, originally created by **Mattia Maestrini**.

Exchange rates provided by [exchangerate-api.com](https://www.exchangerate-api.com/) (free, no API key required).

## Privacy

This extension:
- **Does not** collect any personal data
- **Does not** use analytics or tracking
- **Only** connects to `open.er-api.com` to fetch exchange rates
- Caches rates locally using `chrome.storage` (24-hour cache)

## License

[MIT](LICENSE)
