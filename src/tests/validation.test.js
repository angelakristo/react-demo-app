import { describe, test, expect } from "@jest/globals";
import { validatePhone } from "../utils/validation";

describe("Phone number validation", () => {

    test("accepts a valid phone number", () => {
        expect(validatePhone("+254712345678")).toBe("");
    });

    test("rejects an empty phone number", () => {
        expect(validatePhone("")).toBe(
            "Phone number is required."
        );
    });

    test("rejects an incorrect country code", () => {
        expect(validatePhone("+38971234567")).toBe(
            "Enter a valid phone number starting with +254."
        );
    });

    test("rejects a short phone number", () => {
        expect(validatePhone("+254123")).toBe(
            "Enter a valid phone number starting with +254."
        );
    });

    test("rejects letters instead of a phone number", () => {
        expect(validatePhone("abc")).toBe(
            "Enter a valid phone number starting with +254."
        );
    });
});