import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { RelayAnalytics, useRelay } from "../src/index";

const DIST = path.resolve(import.meta.dir, "..", "dist");

function Harness() {
  const api = useRelay();
  return createElement("span", null, `ready:${api.ready}:${typeof api.track}`);
}

describe("@getdotrelay/react", () => {
  test("build output keeps the client directive", () => {
    for (const file of ["index.js", "index.cjs"]) {
      const code = readFileSync(path.join(DIST, file), "utf8");
      expect(code.startsWith('"use client";')).toBe(true);
    }
  });

  test("RelayAnalytics renders nothing on the server", () => {
    const html = renderToString(createElement(RelayAnalytics, { websiteId: "site_ssr" }));
    expect(html).toBe("");
  });

  test("useRelay is SSR-safe and exposes the tracker functions", () => {
    const html = renderToString(createElement(Harness));
    expect(html).toContain("ready:false");
    expect(html).toContain("function");
  });
});
