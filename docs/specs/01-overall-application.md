# 01 — JustGet shopping list

JustGet keeps one shopping list for repeat trips. The **To get** section
contains items needed now. **Inactive** is a reusable catalogue. Someone
buying milk today can tap Milk to mark it inactive and tap it again next
week to put it back on the list.

This specification describes the current single-list application. See
[Emoji selection](02-emoji-selection.md) for the name and picker rules.

## Layout

The list occupies the root route (`/`). Navigation controls act on the list
without changing routes. The light theme uses the system font, rounded tiles
and shared colour and radius values in [globals.css](../../app/globals.css).

| Element | Mobile | Desktop (Tailwind `md` and above) |
| --- | --- | --- |
| Header | Logo and “Just Get” above the list | Logo, “Just Get” and active/total count in the navigation bar |
| Navigation | Fixed bottom bar with a central **+** button | Sticky top bar with **+ Add Item** |
| Grid | Three columns | Six columns centred between two equal margins |
| New Item | Bottom sheet | Centred dialog |

Each non-empty section has a heading and count aligned with the grid.
Active tiles are blue with white text. Inactive tiles have a
white background and grey text and a checkmark. Each tile shows the item's emoji and name.

## Interactions

### Toggle and filter

- Tap a tile to change its active state. A toggle preserves the item's
  position in the underlying list. Both sections follow stored array order.
- **Active Only** hides the inactive section and shows “Showing active
  items only”. A newly deactivated item disappears while the filter is on.
- Toggle the filter again to show both groups. The desktop control changes
  to **Show All** while filtering. The mobile control highlights **Active only**.
- A section with no items disappears. If the filter hides all items, show
  “All items are inactive right now.” If there are no items at all, show
  “Your list is empty — tap + to add your first item.”

### Delete

**Delete** shows a warning and a red minus button on every visible tile.
Tapping the tile body does nothing in this mode. Tapping the minus button
removes that item immediately without a confirmation dialog. **Done** ends
delete mode. Filtering and deletion work independently, so changing one
leaves the other in place.

### Add

1. Open **New Item**. Focus starts in the name input.
2. Enter a name or choose an emoji to [fill in an editable name](02-emoji-selection.md).
   The input has a 30-character limit and a clear button.
3. **Add** stays disabled for an empty or whitespace-only name. Saving
   trims whitespace, appends an active item and closes the dialog. Duplicate
   names are allowed. The application does not scroll to the new item.
4. **Cancel**, Escape or a click on the backdrop discards the draft.
   Closing the dialog resets the name and emoji for the next entry.

## Persistence and data model

Each [ShoppingItem](../../lib/types.ts) has a string ID, a name, an emoji,
an active flag and a numeric creation time. New items use `crypto.randomUUID()`
and `Date.now()`. Seed items have stable IDs and timestamps.

The browser stores the array as JSON under `justget_items` in localStorage.
There is no sign-in, server database or multi-device sync. The filter,
delete mode and dialog state reset on reload.

- The initial render uses an empty array. After mount the hook loads the
  saved items. A non-empty saved list retains its order and item states.
- When no items load, the hook displays and saves the [seven starter
  items](../../lib/seedData.ts). Milk, Eggs, Apples, Bananas, Cheese and
  Butter are active. Bread starts inactive.
- Each add, toggle or deletion attempts to save the updated list.
  Missing data, read errors and invalid JSON fall back to an empty array.
  The storage helper does not validate the structure of parsed JSON.
  If a write fails, the current page can still use the in-memory list.

**Open decision — deleting the last item.** The current page shows the
empty state and saves an empty array. Reloading then restores the seven
starter items because the hook treats an empty array like a first visit.
Whether an intentionally emptied list should stay empty remains undecided.

## Implementation map

The app uses Next.js App Router, React, strict TypeScript and Tailwind CSS 4.
The page shell renders without fetching any shopping data from a server.

| Area | Responsibility |
| --- | --- |
| [Root layout](../../app/layout.tsx) and [page](../../app/page.tsx) | Metadata, global styles and server-rendered entry point |
| [ShoppingListApp](../../components/shopping/ShoppingListApp.tsx) | Client component that owns the three UI modes and derives groups and counts |
| [useShoppingList](../../hooks/useShoppingList.ts) | Item state, initial load and persistence on changes |
| [Item operations](../../lib/items.ts) and [storage](../../lib/storage.ts) | Array operations and browser storage access |
| [Layout components](../../components/layout/) | Shared logo and separate mobile and desktop controls |
| [Shopping components](../../components/shopping/) | Mobile header, banners, section counts, grid and tile callbacks |
| [AddItemModal](../../components/modal/AddItemModal.tsx) | Draft, keyboard handling, name input and emoji picker |

## Verification

The [Jest suites](../../__tests__/) cover item operations, storage, the
shopping list hook and emoji matching. For UI changes, also check the
following on mobile and desktop using disposable test data.

- Toggle an item twice, reload and verify its original state and position.
  Check counts and both empty states. Combine filter and delete modes and
  verify that only the minus button removes an item.
- Try both ways to add an item. Check whitespace, duplicate names, clearing,
  cancellation and reopening the dialog.
- Check keyboard navigation, including Enter and Space on tiles, access to
  the remove controls and Escape in the dialog. Verify that focus stays
  inside the open dialog and returns to the opener on close.
- Verify accessible names and pressed states, section headings, the filter
  status and delete alert. Check contrast and reduced motion. Active and
  delete states must be distinguishable without relying on colour alone.

## Design references

These original prototype screenshots show the interaction design. Branding,
column counts, sample data and picker contents have changed since the prototype.

[Desktop list](../design/screenshots/desktop-list.png) ·
[Inactive items](../design/screenshots/desktop-inactive.png) ·
[New item](../design/screenshots/desktop-new-item.png) ·
[Active filter](../design/screenshots/desktop-active-only.png) ·
[Delete mode](../design/screenshots/desktop-delete.png) ·
[Mobile list](../design/screenshots/mobile-list.png)
