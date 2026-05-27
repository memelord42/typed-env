import { string, number, integer, boolean, port, url, choice, csv, json, optional } from "./index.mjs";
import { strict as assert } from "assert";

// string
process.env.TEST_STR = "hello";
assert.equal(string("TEST_STR"), "hello");
assert.equal(string("MISSING", "default"), "default");
assert.throws(() => string("MISSING"));

// number
process.env.TEST_NUM = "42";
assert.equal(number("TEST_NUM"), 42);
assert.equal(number("MISSING", "10"), 10);
assert.throws(() => number("TEST_STR"));

// integer
process.env.TEST_INT = "7";
assert.equal(integer("TEST_INT"), 7);
process.env.TEST_FLOAT = "3.14"; assert.throws(() => integer("TEST_FLOAT"));

// boolean
process.env.TEST_BOOL = "true";
assert.equal(boolean("TEST_BOOL"), true);
process.env.TEST_BOOL2 = "0";
assert.equal(boolean("TEST_BOOL2"), false);
process.env.TEST_BOOL3 = "yes";
assert.equal(boolean("TEST_BOOL3"), true);

// port
process.env.TEST_PORT = "8080";
assert.equal(port("TEST_PORT"), 8080);
assert.throws(() => port("TEST_PORT2", 99999));

// url
process.env.TEST_URL = "https://example.com";
assert.equal(url("TEST_URL"), "https://example.com");
assert.throws(() => url("TEST_URL2", "not a url"));

// choice
process.env.TEST_CHOICE = "a";
assert.equal(choice("TEST_CHOICE", ["a", "b", "c"]), "a");
assert.throws(() => choice("TEST_CHOICE", ["x", "y"]));

// csv
process.env.TEST_CSV = "a, b, c";
assert.deepEqual(csv("TEST_CSV"), ["a", "b", "c"]);

// json
process.env.TEST_JSON = '{"key": "value"}';
assert.deepEqual(json("TEST_JSON"), { key: "value" });

// optional
assert.equal(optional(string, "MISSING", "fallback"), "fallback");

console.log("ALL TESTS PASSED");
