# House of Legacy Save Editor

A free, browser-based **House of Legacy save editor** for editing the game's `GameData.es3` file. Manage family data, members, spouses, retainers, inventory, and horses, then export the edited save directly from your browser.

**[Open the editor](https://house-of-legacy-es3.vercel.app/)** · [Save editing guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3482191362) · [Item ID reference](https://steamcommunity.com/sharedfiles/filedetails/?id=3528502862)

> The editor works with JSON-formatted `GameData.es3` files. It does not decrypt or decompress encrypted/compressed saves. Always keep an untouched backup of your original save.

## Features

| Area | What you can do |
| --- | --- |
| Game data | Edit gold, ingots, family name, level, reputation, and in-game date |
| Members | Edit member attributes, skills, talent, education, and other supported fields |
| Spouses | Edit supported spouse attributes and relationship data |
| Retainers | Edit retainer attributes and add a retainer |
| Inventory | Edit item IDs and quantities; merge item IDs 0–285 into the existing inventory |
| Horses | Edit horse attributes and owner ID |
| Auto-max | Apply the editor's predefined safe-stat values to supported member, spouse, retainer, and horse fields |

The auto-max operations intentionally leave events, duties, pregnancy, and fertility fields untouched.

## Quick start

1. Back up your original `GameData.es3` file.
2. Open the [House of Legacy Save Editor](https://house-of-legacy-es3.vercel.app/).
3. Select **Open GameData.es3** and choose your save file.
4. Edit the fields you need. Changes are applied to the in-memory save data.
5. Select **Save Archive** to download the modified file.
6. Test the edited file in the game while keeping your original backup.

No account, local server, npm, or build step is required to use the hosted editor.

## Privacy and save-file handling

- The editor reads the selected file in your browser.
- Save parsing, editing, and export are performed client-side.
- The application does not upload save contents to a project server.
- The downloaded file uses the same filename as the selected save.

Do not treat the editor as a substitute for a backup. The game may reject malformed or semantically invalid data.

## Known limitations

- Encrypted or compressed `GameData.es3` files are not supported; the input must contain parseable JSON.
- Files larger than 50 MiB and JSON documents without recognizable House of Legacy save keys are rejected.
- Adding new spouses is disabled because it previously caused missing family links, broken portraits, and ID-randomizer issues.
- Horse owner IDs are not validated. Use an existing member ID, such as `M0`.
- Pregnancy and fertility issues must be edited manually; auto-max does not modify these fields.
- There is no real-time validation of every game-specific relationship or field.
- Item IDs 0–285 are added as-is. Some IDs may not represent usable items in the current game version.

## Save-format notes

The editor preserves unknown and trailing pipe-delimited values when updating known fields. The current field layouts are documented against game version **0.9.03**.

| Entity | Field | Pipe layout |
| --- | --- | --- |
| Member `f4` | 10 fields | `name|gen|talentType|talentVal|gender|lifespan|skillType|luck|unk|hobby` |
| Spouse `f4` | 12 fields | Member fields plus `partnerId` at index 9, `hobby` at index 10, and the trailing value |
| Retainer `nl` | 10–11 fields | Member layout; trailing values are preserved |

The spouse infertility flag is stored at spouse index `[24]`; the value `999` marks the spouse as infertile.

## References

- [Save Editing Guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3482191362)
- [Item ID Reference](https://steamcommunity.com/sharedfiles/filedetails/?id=3528502862)
- [How to Use the Save Editing Tool](https://steamcommunity.com/sharedfiles/filedetails/?id=3494698130)

## Development

This project uses plain HTML, CSS, and JavaScript. There is no package manager or build step.

Main files:

```text
index.html
style.css
js/
  config.js
  utils.js
  rendering.js
  editor.js
```

- `js/config.js` contains field indexes, ranges, table definitions, and item references.
- `js/utils.js` handles field access, pipe-format updates, and save state.
- `js/rendering.js` builds the editor tables and tabs.
- `js/editor.js` handles file loading, editing actions, and export.

## Credits

- [Ada9digit](https://github.com/Ada9digit/House-of-Legacy-ES3-Editor) — repository maintainer and editor changes.
- [DanangSeptiadi](https://github.com/DanangSeptiadi/House-of-Legacy-ES3-Editor) — credited fork and refactor, including the split source files, spouse pipe layout, retainer handling, infertility flag reference, and item reference.

## License

[GNU Affero General Public License v3.0](LICENSE). The software is provided without warranty. Back up your save files before editing.
