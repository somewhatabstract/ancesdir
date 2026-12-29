import {closesdir} from "../closesdir";

import * as NormalizeOptions from "../normalize-options";
import * as FindMarker from "../find-marker";
import * as Defaults from "../defaults";

jest.mock("../normalize-options");
jest.mock("../find-marker");

describe("closesdir", () => {
    it("should normalize options", () => {
        // Arrange
        const spyNormalizeOptions = jest
            .spyOn(NormalizeOptions, "normalizeOptions")
            .mockReturnValue({
                from: "/some/path",
                marker: "marker",
                includeFrom: false,
                force: true,
            });

        // Act
        closesdir("/some/path", "marker");

        // Assert
        expect(spyNormalizeOptions).toHaveBeenCalledWith(
            "/some/path",
            "marker",
        );
    });

    it("should invoke findMarker with normalized options and includeFrom=true", () => {
        // Arrange
        const spyFindMarker = jest.spyOn(FindMarker, "findMarker");
        jest.spyOn(NormalizeOptions, "normalizeOptions").mockReturnValue({
            from: "/some/path",
            marker: "marker",
            includeFrom: false,
            force: true,
        });

        // Act
        closesdir("/some/path", "marker");

        // Assert
        expect(spyFindMarker).toHaveBeenCalledWith({
            from: "/some/path",
            marker: "marker",
            includeFrom: true,
            force: true,
        });
    });

    it.each`
        args
        ${[]}
        ${[undefined, "marker"]}
        ${[{marker: "marker"}]}
    `(
        "should start from the parent of the default folder when called without a from, as with $args",
        ({args}) => {
            // Arrange
            const spyFindMarker = jest.spyOn(FindMarker, "findMarker");
            jest.spyOn(NormalizeOptions, "normalizeOptions").mockReturnValue({
                from: "/default/parent/path",
                marker: "marker",
                includeFrom: false,
                force: false,
            });

            // Act
            closesdir(...args);

            // Assert
            expect(spyFindMarker).toHaveBeenCalledWith(
                expect.objectContaining({
                    from: "/default/parent",
                }),
            );
        },
    );

    it.each`
        args
        ${["/default/parent/path", "marker"]}
        ${[{from: "/default/parent/path", marker: "marker"}]}
    `(
        "should start from the given folder even if it is the default folder when called with $args",
        ({args}) => {
            // Arrange
            jest.spyOn(Defaults, "defaultFrom").mockReturnValue(
                "/default/parent/path",
            );
            const spyFindMarker = jest.spyOn(FindMarker, "findMarker");
            jest.spyOn(NormalizeOptions, "normalizeOptions").mockReturnValue({
                from: "/default/parent/path",
                marker: "marker",
                includeFrom: false,
                force: false,
            });

            // Act
            closesdir(...args);

            // Assert
            expect(spyFindMarker).toHaveBeenCalledWith(
                expect.objectContaining({
                    from: "/default/parent/path",
                }),
            );
        },
    );

    it("should return the result of findMarker", () => {
        // Arrange
        jest.spyOn(FindMarker, "findMarker").mockReturnValue("FAKE_RESULT");
        jest.spyOn(NormalizeOptions, "normalizeOptions").mockReturnValue({
            from: "/some/path",
            marker: "marker",
            includeFrom: false,
            force: true,
        });

        // Act
        const result = closesdir("/some/path", "marker");

        // Assert
        expect(result).toBe("FAKE_RESULT");
    });
});
