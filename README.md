# Empty State UI Upgrade — Runnable Project

Recreation of the uploaded **“EMPTY STATE UI UPGRADE — HTML | CSS”** video.

## Video-matched design

### Basic Empty State
- Minimal white card with subtle shadow.
- Empty folder/document illustration with a sad face.
- **No Data Found** heading.
- Message: “There is no data available. Please try again later.”

### Premium Empty State
- Larger white card with soft mint glow.
- Decorative magnifier illustration with a friendly face and sparkles.
- **No Data Found** heading.
- Message: “Looks like you haven't added anything yet. Let's get started!”
- Green **Add New Item** button.

## Interaction
- Add New Item opens a modal dialog.
- Enter an item name and choose Create Item.
- The premium empty state changes to an item-created success state.
- Cancel, close icon and backdrop click dismiss the dialog.
- User-entered text is escaped before display.

## Run locally

No build step or package installation is required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Visit `http://localhost:8000`.

## Project structure

```text
empty-state-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Source extraction note

The recording shows HTML and CSS source panels, but the code text is too small in the
720x1280 video to transcribe line-by-line with confidence. The visible headings, messages,
illustrations and button are recreated in this project. This is a working reconstruction,
not a byte-for-byte copy of the original source code.
