import path from "node:path";
import {findMarker} from "./find-marker";
import {normalizeOptions} from "./normalize-options";
import {ClosesdirFn, Options} from "./types";

/**
 * Find the closest directory containing a specific marker file.
 *
 * This function is similar to ancesdir, but it includes the starting
 * directory in the search. It returns the closest directory that contains
 * the specified marker file, starting from the given path or the parent
 * directory of ancesdir's package directory.
 */
export const closesdir: ClosesdirFn = (
    fromOrOptions?: string | Partial<Omit<Options, "includeFrom">>,
    maybeMarker?: string,
): string => {
    const normalizedOptions = normalizeOptions(fromOrOptions, maybeMarker);

    // We check what the caller gave us, not the normalized value. When ancesdir
    // is bundled into another package, the default `from` is that package's
    // root, which a caller can also provide explicitly.
    const providedFrom =
        typeof fromOrOptions === "string" ? fromOrOptions : fromOrOptions?.from;
    if (providedFrom == null) {
        // If no 'from' is provided, use the parent of the default folder
        normalizedOptions.from = path.dirname(normalizedOptions.from);
    }

    return findMarker({
        ...normalizedOptions,
        includeFrom: true,
    });
};
