import { describe, expect, it } from "vitest";
import { applyWaiver, computeFine, summarize } from "../src/fines.js";

describe("computeFine", () => {
  it("charges nothing when not late", () => {
    expect(computeFine(0, 10)).toBe(0);
  });
  it("charges 25 cents per late day", () => {
    expect(computeFine(3, 10)).toBeCloseTo(0.75);
  });
  it("caps the fine at the book value", () => {
    expect(computeFine(60, 10)).toBeCloseTo(10);
  });
});

describe("applyWaiver", () => {
  it("zeroes a waived fine", () => {
    expect(applyWaiver(1.5, true)).toBe(0);
  });
  it("keeps an unwaived fine", () => {
    expect(applyWaiver(1.5, false)).toBe(1.5);
  });
});

describe("summarize", () => {
  it("counts waived items and totals the rest", () => {
    expect(summarize([0.75, 0, 2])).toBe("3 items, 1 waived, total 2.75");
  });
});
