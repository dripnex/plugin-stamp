# Stamp

Community plugin for [Dripnex](https://dripnex.app). Inserts the current date or timestamp at the cursor.

This is a **separate git repo**. Version is the git tag. The installable artifact is the tarball on the GitHub release.

## Install

In Dripnex: **Settings → Plugins → Connect**

```
dripnex/plugin-stamp
```

Or from a terminal:

```
dripnex-plugin install dripnex/plugin-stamp
```

Pin a version:

```
dripnex-plugin install dripnex/plugin-stamp@v0.1.0
```

Restart or **Reload Plugins** after install.

## What it does

Under the **Plugins** menu:

| Item | Inserts |
| --- | --- |
| Insert Date | Local date `YYYY-MM-DD` (`Mod+Shift+T`) |
| Insert Timestamp | Local date and time `YYYY-MM-DD HH:MM` |
| Insert ISO Timestamp | ISO timestamp from `Date.toISOString()` |

Examples: `2026-08-18`, `2026-08-18 14:30`, `2026-08-18T14:30:00.000Z`.

## Develop

Source is CommonJS (`src/index.js`). The desktop loads `dist/index.js`.

```
npm run build   # copies src/index.js → dist/index.js
npm run pack    # dripnex-plugin pack .
```

Same steps by hand:

```
cp src/index.js dist/index.js
dripnex-plugin pack .
```

Attach `stamp-0.1.0.tar.gz` to the GitHub release for that tag.

## Contribute

Open a pull request. Keep the change small and focused on one fix or one small improvement.

Edit `src/index.js`, then run `npm run build` so `dist/index.js` stays in sync.

License: MIT.
