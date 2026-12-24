# Apps

One page with every app I've made: https://theraghavraman.github.io/apps/

Versions, dates, file sizes and download links come from each app's GitHub releases, so a new release shows up without editing anything here:

- When someone opens the page, it asks GitHub which apps changed and updates those cards.
- Every hour a job rebuilds the page from the newest releases (`.github/workflows/update.yml`). To run it at once: Actions, Update the page, Run workflow.

## Change something

- **Add an app or edit its text:** `apps.mjs`. Pictures and icons go in `static/img`.
- **How a download is picked for each system:** `sort` in `latest.mjs`. A release needs a file ending in `.apk`, `.dmg`, `.exe`, `.msi`, `.AppImage` or `.deb`. Test versions (pre-releases) are left out.
- **Look:** `page.css`.

```sh
node build.mjs    # writes the page to dist/
node --test       # checks how downloads are picked
```

Node 20 or newer, nothing to install.

The title font is [Instrument Serif](https://github.com/Instrument/instrument-serif), and the names of Omni Suite, Sixfold, Riya and Mind Games use Bricolage Grotesque, Lexend, Archivo and Recursive. All are under the SIL Open Font License (`static/fonts/OFL.txt`).
