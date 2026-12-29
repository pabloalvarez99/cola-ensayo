import assert from "node:assert/strict";
import test from "node:test";
import { n } from "./n12.mjs";

test("n12", () => assert.equal(n, 12));
