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
  assert.equal(truncate(" hello ", 10), " hello ");
  assert.equal(truncate("a🌱b", 3), "a🌱b");
  assert.equal(truncate("", 0), "");
});

test("truncate cuts at the last space before the limit", () => {
  assert.equal(truncate("one two three", 10), "one two…");
  assert.equal(truncate("one two three", 8), "one two…");
});

test("truncate reserves room for the ellipsis when cutting a word", () => {
  assert.equal(truncate("a🌱bcde", 3), "a🌱…");
  assert.equal(truncate("long", 1), "…");
  assert.equal(truncate("long", 0), "");
});

test("truncate requires a non-negative integer limit", () => {
  assert.throws(() => truncate("abc", -1), RangeError);
  assert.throws(() => truncate("abc", 1.5), RangeError);
});
