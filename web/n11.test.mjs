import assert from "node:assert/strict";
import test from "node:test";
import { n } from "./n11.mjs";

test("n11", () => assert.equal(n, 11));
