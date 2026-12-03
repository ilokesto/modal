# @ilokesto/modal

## 2.1.0

### Minor Changes

- 1acd992: Upgrade Overlay to its Store v3-compatible release while retaining the existing modal API and behavior.

## 2.0.4

### Patch Changes

- 68ed9d1: Keep newly opened inline and default modals operable above native dialogs, including across providers, by retaining their existing presentation inside a transparent native host. Preserve provider-local stacking, dismissal, input state and focus restoration.
- 9442e69: Preserve React inline style semantics for native dialog backdrops, including numeric lengths, unitless values, vendor properties and case-sensitive custom properties. Copy parsed declarations into the scoped backdrop rule instead of interpolating caller values into stylesheet text, and clear removed styles on updates.
- bc3402c: Notify modal closure only for accepted transitions and preserve settlement results during reentrant callbacks. Keep closeAll notifications deferred until removal and avoid removing requests opened by remove/clear callbacks.

  Deliver committed close notifications even when store subscribers throw, preserving the delegated error. Attempt every captured clear callback before reporting callback failures.

- 5cd7e07: Synchronize native top-layer dialog closure with modal removal so dialog forms and direct close calls settle pending requests and notify onModalClose once. Preserve results and rejections already set through the modal API.
- 546b4f0: Share body scroll-lock ownership across inline, top-layer and hosted inline modals. Keep scrolling locked through exit and across providers until the last modal is removed, then restore the original overflow declarations and priorities.

## 2.0.3

### Patch Changes

- 2004ee6: Document modal APIs, lifecycle controls and accessibility options in emitted TypeScript declarations.

## 2.0.2

### Patch Changes

- 9c4f2e7: Require Node.js 24.22.1 or newer and use the security-patched 24.22.1 release for development and CI.

## 2.0.1

### Patch Changes

- cbc4556: Separate provider-local stack state from React subscriptions and share adapter
  exit timing and focus candidate lookup without changing modal behavior or markup.
- 24a07be: Exclude hidden, inert, CSS-hidden, disabled, and negative-tabindex controls from modal autofocus and inline Tab-wrap candidates while preserving DOM order and native dialog focus behavior.
- Updated dependencies [6b429a4]
- Updated dependencies [a921e3f]
  - @ilokesto/overlay@2.0.1

## 2.0.0

### Major Changes

- dc598b5: Rebuild the shared state foundation with synchronous FIFO commit-snapshot
  notifications, immediate subscription disposal, independent callback registrations,
  and aggregated delivery errors. These are intentional observable changes from
  recursive, fail-fast notification delivery.

  Expose structural ReadableStore and StoreApi contracts, createStore, and explicit
  set/update operations. State now exports framework-neutral construction and
  composition from its root, createReducer handles, and bind/bindReducer entrypoints
  for React, Vue, Solid, Svelte, and Angular. Existing convenience creators share the
  same foundation, and Svelte set now stores callable values without invoking them.
  Reducer results also preserve callable value identity, and handles retain the
  capability types of an explicitly supplied Store.

  Migrate Form, Overlay, and Toast to the new Store construction surface; Modal
  inherits Overlay's updated notification foundation. Preserve framework support,
  middleware ordering, reducer metadata, SSR snapshots, and package capabilities.
  Packed Form verification inherits the root pnpm version so its local Store
  tarball override is honored in isolated consumer projects.

  See the bilingual State advanced migration guide and Store notification semantics.
  Version application and publishing are intentionally left to a later Changesets run.

### Patch Changes

- 53d16e2: Correct documentation frontmatter, MDX comments, and table syntax so package-owned content builds in the official monorepo documentation application.
- 76560b8: Introduce Changesets for automated versioning and changelog management
- 1e8c413: Guarantee modal removal with a closing fallback that fires when no `animationend` event occurs (for example when a consumer sets `style={{ animation: 'none' }}`), while retaining `animationend` as the normal fast path. The fallback reads the effective animation duration and is canceled when the fast path completes.
- 3e5c3dc: Scope `onModalClose` de-duplication to each `ModalProvider`'s lifecycle store so two providers with distinct stores can reuse the same explicit id without suppressing or duplicating each other's close callbacks. Duplicate open requests for an already-pending id no longer reset that item's notification state.
- f98eefa: Scope modal stack policy to each ModalProvider so providers with distinct stores no longer interfere with inline or top-layer ordering, dismissal, and focus behavior. Fixes #10.
- a42911e: Dismiss top-layer modals only when a click lands on the native dialog backdrop, not its content or padding. Fixes #11.
- bb26d48: Point package repository links to the ilokesto organization monorepo and update the fetcher homepage before retiring the legacy repositories.
- Updated dependencies [bb26d48]
- Updated dependencies [1e02b6c]
- Updated dependencies [fdf305c]
- Updated dependencies [50f99c2]
- Updated dependencies [de8ebec]
- Updated dependencies [dc598b5]
  - @ilokesto/overlay@2.0.0
