"use strict";

// main.js

var g_pChar = null;

window.onbeforeunload = (e) => {
	if (!g_pChar) return null;
	if (!Config.warnclose) return null;

	let msg = "Are you sure you want to lose the current game?";
	e.returnValue = msg;
	return msg;
};
window.addEventListener("load", function(event) {
	Popup.welcome();
});

