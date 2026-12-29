import assert from "node:assert/strict";
import test from "node:test";
import { n } from "./n5.mjs";

test("n5", () => assert.equal(n, 5));
