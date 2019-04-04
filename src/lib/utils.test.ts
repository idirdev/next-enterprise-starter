import { describe, it, expect } from "vitest";
import { cn, formatDate, formatRelativeTime, sleep, generateId, truncate } from "./utils";

describe("cn (class name merger)", () => {
  it("joins multiple class names", () => {
    expect(cn("a", "b", "c")).toBe("a b c");
  });
  it("filters out falsy values", () => {
    expect(cn("a", false, null, undefined, "b")).toBe("a b");
  });
  it("returns empty string for all falsy", () => {
    expect(cn(false, null, undefined)).toBe("");
  });
  it("handles single class", () => {
    expect(cn("only-class")).toBe("only-class");
  });
  it("works with conditional classes", () => {
    const isActive = true;
    expect(cn("base", isActive && "active")).toBe("base active");
    expect(cn("base", !isActive && "inactive")).toBe("base");
  });
});

describe("formatDate", () => {
  it("formats a Date object to readable string", () => {
    const result = formatDate(new Date("2026-01-15"));
    expect(typeof result).toBe("string");
    expect(result.length).toBeGreaterThan(0);
  });
  it("formats an ISO date string", () => {
    const result = formatDate("2026-01-15T00:00:00Z");
    expect(typeof result).toBe("string");
  });
  it("formats a timestamp number", () => {
    const result = formatDate(Date.now());
    expect(typeof result).toBe("string");
  });
  it("accepts custom locale", () => {
    const result = formatDate(new Date("2026-01-15"), undefined, "fr-FR");
    expect(typeof result).toBe("string");
  });
});

describe("formatRelativeTime", () => {
  it("returns 'now' or similar for current time", () => {
    const result = formatRelativeTime(new Date());
    expect(typeof result).toBe("string");
    expect(result.length).toBeGreaterThan(0);
  });
  it("returns past relative for old date", () => {
    const past = new Date(Date.now() - 3600000); // 1 hour ago
    const result = formatRelativeTime(past);
    expect(result).toMatch(/hour|ago/i);
  });
  it("returns future relative for future date", () => {
    const future = new Date(Date.now() + 3600000);
    const result = formatRelativeTime(future);
    expect(result).toMatch(/hour|in/i);
  });
  it("handles ISO string input", () => {
    const result = formatRelativeTime(new Date(Date.now() - 86400000).toISOString());
    expect(typeof result).toBe("string");
  });
});

describe("sleep", () => {
  it("resolves after given ms", async () => {
    const start = Date.now();
    await sleep(50);
    const elapsed = Date.now() - start;
    expect(elapsed).toBeGreaterThanOrEqual(40);
  });
  it("returns a Promise", () => {
    expect(sleep(0)).toBeInstanceOf(Promise);
  });
});

describe("generateId", () => {
  it("returns a string of default length 12", () => {
    expect(generateId()).toHaveLength(12);
  });
  it("returns a string of custom length", () => {
    expect(generateId(8)).toHaveLength(8);
    expect(generateId(20)).toHaveLength(20);
  });
  it("generates unique ids", () => {
    const ids = new Set(Array.from({ length: 100 }, () => generateId()));
    expect(ids.size).toBe(100);
  });
  it("uses only alphanumeric chars", () => {
    const id = generateId(50);
    expect(id).toMatch(/^[a-z0-9]+$/);
  });
});

describe("truncate", () => {
  it("returns unchanged string if within limit", () => {
    expect(truncate("hello", 10)).toBe("hello");
  });
  it("truncates with ellipsis if over limit", () => {
    const result = truncate("hello world this is long", 10);
    expect(result).toHaveLength(10);
    expect(result.endsWith("...")).toBe(true);
  });
  it("handles exact length", () => {
    expect(truncate("hello", 5)).toBe("hello");
  });
  it("handles empty string", () => {
    expect(truncate("", 10)).toBe("");
  });
});
