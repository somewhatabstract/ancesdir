# ancesdir

## 8.0.1

### Patch Changes

- b7e7b41: Include an explicit `from` in the `closesdir` search when ancesdir is bundled into the package at that location

## 8.0.0

### Major Changes

- fa792ec: Require Node.js 24 or later. Node.js 20 and 22 are no longer supported.

### Patch Changes

- 1a84260: Cache every key visited during a search, including on cache hits and not-found results, and consult the parent directory's cached result before checking the disk

## 7.2.0

### Minor Changes

- 2bef953: Deprecate default export and add named export for `ancesdir`

### Patch Changes

- 2bef953: Adding provenance

## 7.1.1

### Patch Changes

- a6e3c92: Update dev dependencies
- 39be91e: Update README

## 7.1.0

### Minor Changes

- 6270ce1: NEW: Added options-based call signature
- 2a4790a: NEW: Added `force` option to skip cache lookup for a call
- 54c633f: NEW: Added `closesdir` function - this is the same as `ancesdir` except that it will start the search at the beginning location rather than its parent
- 432fedc: NEW: Added `clearCache` function - clears the entire cache

## 7.0.0

### Major Changes

- 6c72352: Now throws more detailed errors

### Patch Changes

- 66de34b: Move to pnpm and update dev dependencies to latest

## 6.0.0

### Major Changes

- fcc3a96: BREAKING CHANGE:
    - Drop support for Node 16 and Node 18. Node 20 is now the minimum required version.

    HOUSEKEEPING:
    - Updated various development dependencies like eslint, prettier, typescript, babel, etc.

## 5.0.1

### Patch Changes

- 9254ed5: Update dependencies

## 5.0.0

### Major Changes

- e0d7909: Migrated to TypeScript and added new release process. Although this is functionally equivalent, the change from flow types to TypeScript could be a breaking change for folks development workflows, so this is a major release.
