/*\
title: $:/plugins/plandalf/checkout/widgets.js
type: application/javascript
module-type: widget
\*/
"use strict";

const Widget = require("$:/core/modules/widgets/widget.js").widget;
const config = "$:/config/Plandalf/";

function slug(value) {
	return /^[a-zA-Z0-9_-]+$/.test(value) ? value : "";
}

function checkout(value) {
	if(/^https?:\/\//i.test(value)) {
		if(!/^https?:\/\/[^/?#@\s]+\/[^\s]*$/i.test(value)) return "";
		value = value.replace(/^https?:\/\/[^/]+\//i,"").split(/[?#]/)[0].replace(/\/+$/,"").split("/").pop();
		if(!value || value.includes(":") || !value.match(/^[\w-]+$/)) return "";
	}
	return slug(value);
}

function choice(value,allowed) {
	return allowed.includes(value) ? value : allowed[0];
}

function widget(kind) {
	function Element(tree,options) {
		this.initialise(tree,options);
	}
	Element.prototype = new Widget();
	Element.prototype.render = function(parent,next) {
		this.parentDomNode = parent;
		this.computeAttributes();
		const doc = this.document;
		const get = (key) => this.getAttribute(key,"").trim();
		const host = this.wiki.getTiddlerText(config+"Host","admin.plandalf.dev");
		const timer = slug(get("timer"));
		const link = checkout(get("link"));
		const fallback = this.wiki.getTiddlerText(config+"Mode","live") === "test" ? "test" : "live";
		const mode = choice(get("mode"),[fallback,"live","test"]);
		if(!load.valid(host) || (kind === "timer" ? !timer : !link || (get("timer") && !timer))) return;
		const root = doc.createElement("div");
		if(kind === "timer") {
			root.setAttribute("data-plandalf-promo",timer);
			root.setAttribute("data-plandalf-frame",choice(get("frame"),["inline","bar","banner"]));
		} else if(kind === "embed") {
			root.setAttribute("style","margin:1em 0; isolation: isolate; width: 100%");
			root.setAttribute("data-plandalf-mount",link);
			root.setAttribute("data-plandalf-mode",mode);
		} else {
			root.setAttribute("style","margin:1em 0; text-align:"+choice(get("align"),["left","center","right"]));
			const button = doc.createElement("button");
			button.setAttribute("type","button");
			const css = this.getAttribute("class","plandalf-buy").trim();
			if(css) button.setAttribute("class",css);
			button.setAttribute("style","float:none;width:auto;background:#12645d;color:white;padding:.7em 1.3em;border:0;border-radius:4px;cursor:pointer");
			button.setAttribute("data-plandalf-present",link);
			button.setAttribute("data-plandalf-mode",mode);
			button.setAttribute("data-plandalf-frame",choice(get("frame"),["modal","slideout","bottom","fullscreen"]));
			button.setAttribute("data-plandalf-size",choice(get("size"),["standard","compact","wide","fullscreen"]));
			if(timer) button.setAttribute("data-plandalf-apply-promo",timer);
			button.appendChild(doc.createTextNode(get("label") || "Buy now"));
			root.appendChild(button);
		}
		parent.insertBefore(root,next);
		this.domNodes.push(root);
		load.ensure(doc,host);
	};
	Element.prototype.refresh = function(changed) {
		if(Object.keys(this.computeAttributes()).length || changed[config+"Mode"] || changed[config+"Host"]) {
			this.refreshSelf();
			return true;
		}
		return false;
	};
	return Element;
}
const load = require("$:/plugins/plandalf/checkout/load.js");
exports["plandalf-checkout"] = widget("checkout");
exports["plandalf-embed"] = widget("embed");
exports["plandalf-timer"] = widget("timer");
