import assert from "node:assert/strict";
import test from "node:test";
import { label } from "./label.mjs";

test("label", () => assert.equal(label(3), "3 L"));
