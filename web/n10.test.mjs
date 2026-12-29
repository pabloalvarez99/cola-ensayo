import assert from "node:assert/strict";
import test from "node:test";
import { n } from "./n10.mjs";

test("n10", () => assert.equal(n, 10));
