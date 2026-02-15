"use strict";

// popup_deckname.js

{
	let [obj,input,btnOk,btnClose] = HTMLbuilder(
		["div", true, [
			["h2", {textContent:"Program Name"}],
			["div", {className:"flexV"}, [
				["div", {textContent:"Enter a new name for the program:"}],
				["input", true, {maxLength:PROGNAME_MAXSIZE}],
				["div", {className:"btnGroup"}, [
					["button", true, {textContent:"OK"}],
					["button", true, {textContent:"Cancel"}],
				]],
			]],
		]],
	);

	Popup.onclick( btnOk, close_yes );
	Popup.onclick( btnClose, close_no );

	Popup.create("deckname", obj).onInit(initFunc).onKey({"Enter":close_yes_key,"Escape":close_no});

	function initFunc(txt) {
		input.value = txt;
		input.focus();
		input.select();
	}

	function close_yes_key(e) {
		e.preventDefault(); // to avoid an 'Enter' key from bubbling
		close_yes();
	}
	function close_yes() {
		let progname = input.value.trim();
		if (progname === "") {
			Popup.alert("Please enter a name.").then( () => input.focus() );
			return;
		}
		Popup.close(progname);
	}
	function close_no() {
		Popup.close(null);
	}

}

