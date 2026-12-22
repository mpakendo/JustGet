# 02 — Emoji selection

The [New Item dialog](../../components/modal/AddItemModal.tsx) supports
starting with either a name or a picture. A new draft has a blank name and
the shopping bag (🛍️) selected. The default selection leaves **Add** disabled
until the name contains text.

## Start with a name

Typing updates the suggested emoji until the user picks one manually.
The matcher normalises case, whitespace and punctuation. It tries the full
name first, then a small set of possible singular forms. For each candidate
a catalogue label takes precedence over an alias. An empty or unrecognised
name resets the suggestion to 🛍️. Suggestions leave the typed name intact.

## Start with an emoji

Selecting a tile sets the emoji and replaces the current name with the
tile's label. The name stays editable. Further typing or clearing the name
keeps the manually selected emoji. Choosing another tile replaces both
fields again. Closing the dialog resets manual selection.

The [catalogue](../../lib/emojiData.ts) groups entries under Food & Drink,
Household and Other. The generic shopping bag comes first. Aliases expand
matching without adding tiles. Picker buttons use their label as an
accessible name and indicate selection with a highlight and pressed state.

## Verification

| Action | Expected result |
| --- | --- |
| Type “MILK”, then “Birthday card” | 🥛 changes to 🛍️ |
| Type “Dog food” | The alias suggests 🐾 |
| Select 🍺, then change “Beer” to “Corona” | The name changes and 🍺 stays selected |
| Clear the name after selecting 🍺 | **Add** becomes disabled and 🍺 stays selected |
| Pick 🥛 instead | The name becomes “Milk” and the selection changes to 🥛 |
| Select an emoji at the left, right or bottom edge of the picker | The full blue selection ring is visible |
| Close and reopen | The draft is blank with 🛍️ selected and suggestions enabled |

[Matcher tests](../../__tests__/emojiData.test.ts) cover suggestions and the
default. The manual selection and reset checks exercise the dialog itself.
