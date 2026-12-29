import assert from "node:assert/strict";
import { test } from "node:test";
import { capitalize, slugify, truncate } from "../src/strings.js";

test("capitalize upper-cases the first letter", () => {
  assert.equal(capitalize("farm"), "Farm");
  assert.equal(capitalize(""), "");
});

test("slugify joins lowercase words with a single dash", () => {
  assert.equal(slugify("  Hello, World! "), "hello-world");
  assert.equal(slugify("--CAFÉ.../_\t42--"), "café-42");
});

test("slugify returns an empty string when there are no words", () => {
  assert.equal(slugify(""), "");
  assert.equal(slugify(" --!? "), "");
});

test("truncate preserves text that fits", () => {
  assert.equal(truncate("", 0), "");
  assert.equal(truncate(" farm ", 10), " farm ");
  assert.equal(truncate("a🌱", 2), "a🌱");
  assert.equal(truncate("🌱🌱🌱🌱🌱", 5), "🌱🌱🌱🌱🌱");
});

test("truncate cuts at the last space that leaves room for the ellipsis", () => {
  assert.equal(truncate("one two three", 10), "one two…");
  assert.equal(truncate("one two three", 8), "one two…");
  assert.equal(truncate("word ".repeat(200_000), 12), "word word…");
});

test("truncate cuts a long word without splitting a Unicode code point", () => {
  assert.equal(truncate("a🌱bcd", 3), "a🌱…");
  assert.equal(truncate("🌱🌱🌱🌱🌱", 4), "🌱🌱🌱…");
  assert.equal(truncate("farm", 1), "…");
  assert.equal(truncate("farm", 0), "");
});

test("truncate reads at most one code point past the limit", () => {
  function* characters() {
    yield* "abcd";
    assert.fail("Read past the fourth code point with a limit of three.");
  }

  assert.equal(truncate(characters(), 3), "ab…");
});

test("truncate requires a nonnegative integer limit", () => {
  assert.throws(() => truncate("farm", -1), RangeError);
  assert.throws(() => truncate("farm", 1.5), RangeError);
});
