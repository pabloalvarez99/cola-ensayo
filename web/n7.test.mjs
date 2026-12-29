import assert from "node:assert/strict";
import test from "node:test";
import { n } from "./n7.mjs";

test("n7", () => assert.equal(n, 7));
