"use strict";

// popup_alert.js

// Usage:
//	Popup.alert(mainText, buttonTxt="Ok");
// OR
//	Popup.alert([ [text,btn],text,[text],[text,btn],... ]);
//	- array of popups be shown one after the other
{
	let [obj,span,btnOk] = HTMLbuilder(
		["div", true, [
			["div", true, {style:{padding:"2em",background:"#ddd",textAlign:"left",whiteSpace:"pre-wrap"}}],
			["div", {style:{padding:"1em",textAlign:"right"}}, [
				["button", true, {style:{width:"80px"}}],
			]],
		]],
	);

	Popup.onclick( btnOk, close );


	Popup.create("alert", obj).onInit(initFunc).onKey({"Escape":close,"Enter":close,"Tab":ignore});

	let list;
	function initFunc(txt, btn) {
		if (Array.isArray(txt))
			list = txt;
		else
			list = [ [txt,btn] ];

		show_next();
	}
	function show_next() {
		let data = list.shift();
		let txt, btn="Ok";
		if (Array.isArray(data)) {
			txt = data[0];
			if (data[1] !== undefined) btn = data[1];
		} else {
			txt = data;
		}

		span.textContent = txt;
		btnOk.textContent = btn;
		btnOk.focus();
	}

	function ignore(e) {
		e.preventDefault();
	}

	function close(e) {
		e.preventDefault(); // to stop "Enter" from bubbling and activating a button
		if (list.length)
			show_next();
		else
			Popup.close();
	}

}

