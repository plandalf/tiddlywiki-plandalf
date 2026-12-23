/*\
title: $:/plugins/plandalf/checkout/start.js
type: application/javascript
module-type: startup
\*/
"use strict";
exports.name = "plandalf";
exports.platforms = ["browser"];
exports.after = ["startup"];
exports.synchronous = true;
exports.startup = function() {
	const load = require("$:/plugins/plandalf/checkout/load.js");
	function check() {
		if($tw.wiki.getTiddlerText("$:/config/Plandalf/Always") === "yes") {
			load.ensure(document,$tw.wiki.getTiddlerText("$:/config/Plandalf/Host","admin.plandalf.dev"));
		}
	}
	check();
	$tw.wiki.addEventListener("change",check);
};
