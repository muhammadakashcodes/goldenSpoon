// Inlines the compiled CSS into index.html so the page has no render-blocking stylesheet request.
const fs = require("fs");
const css = fs.readFileSync("assets/css/styles.css", "utf8").trim();
let html = fs.readFileSync("index.html", "utf8");
const re = /<!-- inline-css:start -->[\s\S]*?<!-- inline-css:end -->/;
if (!re.test(html)) throw new Error("inline-css markers not found in index.html");
html = html.replace(re, () => "<!-- inline-css:start -->\n  <style>" + css + "</style>\n  <!-- inline-css:end -->");
fs.writeFileSync("index.html", html);
console.log("Inlined " + css.length + " bytes of CSS into index.html");
