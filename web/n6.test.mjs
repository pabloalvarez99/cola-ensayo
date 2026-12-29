import assert from "node:assert/strict";
import test from "node:test";
import { n } from "./n6.mjs";

test("n6", () => assert.equal(n, 6));
