require("node:fs").mkdirSync(".sandbox/test",{recursive:true});
require("node:fs").writeFileSync(".sandbox/test/tiddlywiki.info","{}");
require("node:fs").cpSync("checkout",".sandbox/test/plugins/checkout",{recursive:true});
const assert = require("node:assert/strict");
const {JSDOM} = require("./.sandbox/node_modules/jsdom");
const tw = require("./.sandbox/node_modules/tiddlywiki/boot/boot.js").TiddlyWiki();
tw.boot.argv = [".sandbox/test","--version"];
tw.boot.boot(() => {
  const doc = new JSDOM().window.document;
  const render = text => {
    const widget = tw.wiki.makeWidget(tw.wiki.parseText("text/vnd.tiddlywiki",text),{document:doc});
    widget.render(doc.body,null);
    return widget;
  };
  const host = "$:/config/Plandalf/Host";
  for (const bad of ["a.plandalf.dev.evil","-x.plandalf.dev","x/.plandalf.dev","plandalf.dev"]) {
    tw.wiki.setText(host,"text",null,bad);
    render('<$plandalf-embed link="abc"/>');
  }
  tw.wiki.setText(host,"text",null,"shop.plandalf.dev");
  for (const bad of ["../x","https://shop/","bad value","<img>",""]) {
    render('<$plandalf-checkout link="'+bad+'"/><$plandalf-timer timer="'+bad+'"/>');
  }
  assert.equal(doc.querySelector("script, button, [data-plandalf-mount], [data-plandalf-promo]"),null);
  const text = '<$plandalf-checkout link={{Product}} label="<img>" class=\'a" onclick="x\' timer="early"/>';
  tw.wiki.setText("Product","text",null,"https://shop.example/c/first/?a=b");
  const w = render(text);
  const one = doc.querySelector("button");
  assert.equal(one.dataset.plandalfPresent,"first");
  assert.equal(one.textContent,"<img>");
  assert.equal(one.getAttribute("onclick"),null);
  tw.wiki.setText("Product","text",null,"second");
  w.refresh({Product:{modified:true}});
  assert(!one.isConnected);
  assert.equal(doc.querySelector("button").dataset.plandalfPresent,"second");
  w.removeChildDomNodes();
  assert(!doc.querySelector("button"));
  render(text);
  render('<$plandalf-timer timer="early" frame="bar"/><$plandalf-embed link="course"/>');
  assert(doc.querySelector('[data-plandalf-frame="bar"]'));
  assert(doc.querySelector('[data-plandalf-mount="course"]'));
  assert.equal(doc.scripts.length,1);
  assert.equal(doc.scripts[0].async,true);
  assert.equal(doc.scripts[0].src,"https://shop.plandalf.dev/js/plandalf-sdk.js");
  console.log("Hostile values, edit, close, reopen and one async SDK passed");
});
