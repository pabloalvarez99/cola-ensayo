import assert from "node:assert/strict";
import test from "node:test";
import { n } from "./n1.mjs";

test("n1", () => assert.equal(n, 1));
