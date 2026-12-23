/*\
title: $:/plugins/plandalf/checkout/load.js
type: application/javascript
module-type: library
\*/
"use strict";
exports.valid = function(host) {
	return host.length <= 253 && /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+plandalf\.dev$/i.test(host);
};
exports.ensure = function(doc,host) {
	if(!exports.valid(host) || doc.isTiddlyWikiFakeDom || !doc.head || doc.querySelector('script[src$="/js/plandalf-sdk.js"]')) return;
	const script = doc.createElement("script");
	script.async = true;
	script.src = "https://"+host+"/js/plandalf-sdk.js";
	doc.head.appendChild(script);
};
