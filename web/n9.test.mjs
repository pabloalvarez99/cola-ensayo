import assert from "node:assert/strict";
import test from "node:test";
import { n } from "./n9.mjs";

test("n9", () => assert.equal(n, 9));
