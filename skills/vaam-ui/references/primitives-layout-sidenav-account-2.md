# What it means for your app

- **Build no floating account chrome** (a "Menu" pill, a `fixed` avatar button, a drawer
  only for Sign out). Pass the markup as `accountSlot` at every width and delete the
  rest.
- **Without an `accountSlot` nothing changes**: the phone overflow stays a dropdown of
  links named "More destinations", and the rail gains no control. A `role="menu"` holds
  only menu items, hence the sheet. `false`, `true` and `""` count as none, so
  `accountSlot={signedIn && <Account />}` is safe.
- **Confirm with `InlineConfirm`, never a `Dialog`**, inside the block. It renders in a
  modal drawer, so a `ConfirmDialog` behind Sign out opens under the scrim, reachable
  only by keyboard. `Select`, `DatePicker` and `RadioGroup` work in the sheet.
- **The control's accessible name** is "More" for the sheet and "More destinations" for
  the menu. An end-to-end test clicking "More destinations" on a page passing
  `accountSlot` must click "More" and expect a `dialog`, not a `menu`.
- **It can mount twice.** While a sheet is open the sidebar's copy stays under
  `display: none`. Use `useId`, not a hard-coded `id`. The copies share no state and
  the sheet's copy remounts on each open: keep state in a store.
- **The hidden copy comes first in the DOM**, so `getByText(email)` finds it first (or two
  with the sheet open). Scope: `getByRole("dialog", { name: "More" })`.
- Test hooks (portalled to `document.body`): `data-side-nav-sheet="bottom"` or `"side"`,
  `data-side-nav-account`, `data-side-nav-more`.

Part 2 of `references/primitives-layout-sidenav-account.md`.
