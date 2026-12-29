import assert from "node:assert/strict";
import test from "node:test";
import { n } from "./n8.mjs";

test("n8", () => assert.equal(n, 8));
