import assert from "node:assert/strict";
import test from "node:test";
import { n } from "./n4.mjs";

test("n4", () => assert.equal(n, 4));
