import assert from "node:assert/strict";
import test from "node:test";
import { n } from "./n2.mjs";

test("n2", () => assert.equal(n, 2));
