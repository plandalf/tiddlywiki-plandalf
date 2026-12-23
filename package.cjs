const fs = require("node:fs");
const tw = require("./.sandbox/node_modules/tiddlywiki/boot/boot.js").TiddlyWiki();
tw.boot.argv = [".sandbox/test", "--version"];
tw.boot.boot(() => {
  const {text, ...fields} = tw.loadPluginFolder("checkout");
  fs.mkdirSync("dist", {recursive:true});
  fs.writeFileSync("dist/checkout.json", JSON.stringify([{...fields,text}],null,2));
  const header = Object.entries(fields).map(([k,v]) => k+": "+v).join("\n");
  fs.writeFileSync("dist/checkout.tid", header+"\n\n"+text);
  require("node:child_process").execFileSync("zip",["-Xqr","dist/tiddlywiki-plandalf-1.0.0.zip","checkout","README.md","LICENSE","CHANGELOG.md","logo.png","-x","*.DS_Store"]);
  require("node:child_process").execFileSync("zip",["-Xqj","dist/tiddlywiki-plandalf-1.0.0.zip","dist/checkout.json","dist/checkout.tid"]);
});
