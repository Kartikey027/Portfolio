import { createServer } from "vite";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { projects } from "./src/projects.js";
const vite = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});
try {
  const App = (await vite.ssrLoadModule("/src/App.jsx")).default;
  const template = await readFile("dist/index.html", "utf8");
  const pages = [
    "/",
    "/projects",
    "/experience",
    "/about",
    "/contact",
    "/404",
    ...projects.map((p) => "/projects/" + p.slug),
  ];
  for (const path of pages) {
    const project = projects.find((p) => path === "/projects/" + p.slug);
    const title =
      project?.name || path.slice(1, 2).toUpperCase() + path.slice(2);
    const html = template
      .replace(
        '<div id="root"></div>',
        () =>
          '<div id="root">' +
          renderToString(createElement(App, { path })) +
          "</div>",
      )
      .replace("<title>", title ? "<title>" + title + " | " : "<title>")
      .replace(/content="Explore Kartikey[^"]+"/, (s) =>
        project ? 'content="' + project.summary + '"' : s,
      );
    await mkdir("dist/projects", { recursive: true });
    await writeFile(
      path === "/" ? "dist/index.html" : "dist" + path + ".html",
      html,
    );
  }
} finally {
  await vite.close();
}
