import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

describe("GitHub Pages deployment rules", () => {
  test("pushes to main trigger the Pages deployment", () => {
    const workflow = read(".github/workflows/deploy.yml");
    expect(workflow).toMatch(/push:\s*branches: \[main\]/);
    expect(workflow).toContain("uses: actions/deploy-pages@v4");
    expect(workflow).toContain("needs: build");
    expect(workflow).toContain("path: dist/client");
  });

  test("Pages uses /nagom-azl/ while Lovable retains its root path", () => {
    const config = read("vite.config.ts");
    expect(config).toContain('process.env["GITHUB_PAGES"] === "true"');
    expect(config).toContain('base: githubPages ? "/nagom-azl/" : "/"');
    expect(config).toContain('router: { basepath: "/nagom-azl" }');
    expect(config).toContain('pages: [{ path: "/" }]');
    expect(config).toContain("prerender: { enabled: true");
    expect(read(".github/workflows/deploy.yml")).toContain('GITHUB_PAGES: "true"');
  });

  test("the existing TanStack Router uses Vite's base rather than React Router", () => {
    const router = read("src/router.tsx");
    expect(router).toContain('from "@tanstack/react-router"');
    expect(router).toContain("basepath: import.meta.env.BASE_URL");
    expect(read("package.json")).not.toContain('"react-router-dom"');
  });
});