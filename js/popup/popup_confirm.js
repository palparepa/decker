"use strict";

// popup_confirm.js

// Usage:
//	Popup.confirm(mainText, options);
//	options is object with any of the following:
//	-	btnYes:    string for the affirmative button. Default: "Yes"
//	-	btnNo:     string for the negative button. Default: "No"
//	-	noDefault: normally, focus begins in the affirmative button, allowing 'Enter' to pick the affirmative button. With this option as true, no focus is set

{
	let [obj,span,btnYes,btnNo] = HTMLbuilder(
		["div", true, [
			["div", true, {style:{padding:"2em",background:"#ddd",textAlign:"left",whiteSpace:"pre-wrap"}}],
			["div", {style:{padding:"1em",textAlign:"right"}}, [
				["button", true, {style:{width:"80px"}}],
				["button", true, {style:{width:"80px",marginLeft:"1em"}}],
			]],
		]],
	);

	Popup.onclick( btnYes, close_yes );
	Popup.onclick( btnNo, close_no );

	Popup.create("confirm", obj).onInit(initFunc).onKey({"Escape":close_no,"Tab":ignore});

	function initFunc(txt, options={}) {
		span.textContent = txt;
		btnYes.textContent = options.btnYes ? options.btnYes : "Yes";
		btnNo.textContent = options.btnNo ? options.btnNo : "No";
		if (!options.noDefault) btnYes.focus();
	}

	function ignore(e) {
		e.preventDefault();
	}

	function close_yes() {
		Popup.close(true);
	}
	function close_no() {
		Popup.close(false);
	}

}

