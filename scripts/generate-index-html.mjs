import fs from "node:fs";
import path from "node:path";

const publicDir = path.resolve(".output/public");
const shellFile = path.join(publicDir, "_shell.html");
const indexFile = path.join(publicDir, "index.html");
const headersFile = path.join(publicDir, "_headers");
const base = process.env.GITHUB_PAGES === "true" ? "/pixel-perfect-match/" : "/";

if (fs.existsSync(shellFile)) {
  fs.copyFileSync(shellFile, indexFile);
  fs.rmSync(shellFile, { force: true });
} else {
  const assetsDir = path.join(publicDir, "assets");
  const files = fs.readdirSync(assetsDir);
  const styleFile = files.find((f) => /^styles-.*\.css$/.test(f));
  const indexJs = files.find((f) => /^index-.*\.js$/.test(f));
  const jsxRuntimeJs = files.find((f) => /^jsx-runtime-.*\.js$/.test(f));
  const routesJs = files.find((f) => /^routes-.*\.js$/.test(f));

  if (!indexJs || !styleFile) {
    throw new Error(`Missing built assets in ${assetsDir}`);
  }

  const preloads = [indexJs, jsxRuntimeJs, routesJs].filter(Boolean);
  const preloadTags = preloads
    .map((file) => `<link rel="modulepreload" href="${base}assets/${file}"/>`)
    .join("");
  const rootPreloads = JSON.stringify([indexJs, jsxRuntimeJs].filter(Boolean).map((f) => `${base}assets/${f}`));
  const entrySrc = `${base}assets/${indexJs}`;

  const html = `<!DOCTYPE html><html lang="en"><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><link rel="stylesheet" href="${base}assets/${styleFile}"/><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600&amp;family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&amp;family=Manrope:wght@400;500;600;700&amp;display=swap"/><title>Happy Birthday, Suchi: A Little Love Story</title><meta name="description" content="A little birthday surprise for Suchi, filled with a love letter, favorite memories, and wishes for your happiest year yet."/><meta property="og:title" content="Happy Birthday, Suchi: A Little Love Story"/><meta property="og:description" content="A little birthday surprise for Suchi, made with love."/><meta property="og:type" content="website"/><meta name="twitter:card" content="summary_large_image"/>${preloadTags}<link rel="icon" href="data:,"/><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous"/></head><body><script>self.$R=self.$R||{};self.$R.tsr=self.$R.tsr||[];self.$_TSR={h(){this.hydrated=!0,this.c()},e(){this.streamEnded=!0,this.c()},c(){this.hydrated&&this.streamEnded&&(delete self.$_TSR,delete self.$R.tsr)},p(e){this.initialized?e():this.buffer.push(e)},buffer:[]};$_TSR.router={manifest:{routes:{__root__:{preloads:${rootPreloads},scripts:[{attrs:{type:"module",async:!0,src:${JSON.stringify(entrySrc)}}}]}}},matches:[{i:"__root__#",u:${Date.now()},s:"success",ssr:!0}]};$_TSR.e();</script><script type="module" async="" src="${entrySrc}"></script></body></html>`;

  fs.writeFileSync(indexFile, html, "utf8");
}

fs.rmSync(headersFile, { force: true });
console.log(`Generated ${indexFile}`);
