import assert from "node:assert/strict";
import test from "node:test";
import { n } from "./n3.mjs";

test("n3", () => assert.equal(n, 3));
