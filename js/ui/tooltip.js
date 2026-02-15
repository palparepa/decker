"use strict";

// tooltip.js


let tooltip = (function(){
	let block = document.createElement("div");
	block.id = "tooltip";
	document.body.appendChild(block);

	let last = null;

	function show(txt) {
		last = txt;
		if (!g_pChar.m_bTooltips) return hide();
		if (typeof txt === "function")
			txt = txt();
		if (!txt) {
			block.style.visibility = "hidden";
		} else {
			block.textContent = txt;
			block.style.visibility = "visible";
		}
	}
	function hide() {
		last = null;
		block.style.visibility = "hidden";
	}
	function redraw() {
		if (last !== null) show(last);
		else hide();
	}
	function set(elem, txt) {
		elem.onmouseenter = show.bind(null,txt);
		elem.onmouseleave = hide.bind(null,txt);
	}

	return {
		set : set,
		redraw : redraw,
	};
})();

