"use strict";

// HTMLbuilder.js


function HTMLbuilder_R(parent, tag, get, params, children) {
	if (get !== true) {
		children = params;
		params = get;
		get = false;
	}
	if (Array.isArray(params)) {
		children = params;
		params = {};
	} else if (params === undefined) {
		children = [];
		params = {};
	}
	if (children === undefined)
		children = [];

	function addParams(obj, params) {
		for (let key in params) {
			let val = params[key];
			if (typeof val === "object")
				addParams(obj[key], val);
			else
				obj[key] = val;
		}
	}

	let obj = document.createElement(tag);
	addParams(obj, params);

	let R = [];
	if (get) R.push(obj);
	for (let i=0; i<children.length; i++) {
		let child = HTMLbuilder_R(obj, ...children[i]);
		R.push(...child);
	}
	if (parent) parent.appendChild(obj);
	return R;
}

function HTMLbuilder(children) {
	return HTMLbuilder_R(null, ...children);
}

