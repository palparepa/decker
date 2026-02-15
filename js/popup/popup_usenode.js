"use strict";

// popup_usenode.js

{
	let [obj,optList,btnOk,btnClose] = HTMLbuilder(
		["div", true, [
			["h2", {textContent:"Node Actions"}],
			["div", [
				["div", true, {className:"flexV"}],
				["div", {className:"btnGroup"}, [
					["button", true, {textContent:"Ok"}],
					["button", true, {textContent:"Close"}],
				]],
			]],
		]],
	);

	Popup.onclick( btnOk, ok );
	Popup.onclick( btnClose, close );

	Popup.create("usenode", obj).onInit(initFunc).onKey({"Enter":ok,"Escape":close});


	let action = null;
	function initFunc(options) {
		optList.innerHTML = "";
		let i = 0;
		options.forEach(([txt,func,enabled=true]) => {
			if (!enabled) func = null;
			let option = document.createElement("label");
			option.style.display = "block";
			option.innerHTML = "<input type='radio' name='usenode'>"+escapeHTML(txt);

			option.children[0].onchange = () => { action = func; };
			if (!enabled) {
				option.style.color = "#666";
				option.style.textDecoration = "line-through";
			}

			optList.appendChild(option);
		});
		optList.children[0].children[0].click();
		optList.children[0].children[0].focus();
	}

	function ok() {
		if (!action) return;
		Popup.close();
		action();
	}
	function close() {
		Popup.close();
	}

}

