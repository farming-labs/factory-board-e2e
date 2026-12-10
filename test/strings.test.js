import assert from "node:assert/strict";
import { test } from "node:test";
import { capitalize, slugify } from "../src/strings.js";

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
