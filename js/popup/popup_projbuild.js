"use strict";

// popup_projbuild.js

{
	let [obj,inpName,inpLoad,inpTrash,inpUnload,btnOk,btnNo] = HTMLbuilder(
		["div", true, [
			["h2", {textContent:"Build Program"}],
			["div", {className:"flexV"}, [
				["div", {textContent:"Enter a name for the new program:"}],
				["input", true, {style:{marginBottom:"1em"},maxLength:PROGNAME_MAXSIZE}],
				["label", [
					["input", true, {type:"checkbox"}],
					["span", {textContent:"Load into deck"}],
				]],
				["label", [
					["input", true, {type:"checkbox"}],
					["span", {textContent:"Trash obsolete copies"}],
				]],
				["label", [
					["input", true, {type:"checkbox"}],
					["span", {textContent:"Unload obsolete copies"}],
				]],
				["div", {className:"btnGroup"}, [
					["button", true, {textContent:"OK"}],
					["button", true, {textContent:"Cancel"}],
				]],
			]],
		]],
	);

	Popup.onclick( btnOk, start );
	Popup.onclick( btnNo, close );

	Popup.onclick( inpLoad, onLoad );
	Popup.onclick( inpTrash, onTrash );
	Popup.onclick( inpUnload, onUnload );

	Popup.create("projbuild", obj).onInit(initFunc).onKey({"Escape":close});

	function initFunc(name, bAllowLoad) {
		inpName.value = name;
		inpName.focus();
		inpName.select();
		if (bAllowLoad) {
			inpLoad.checked = true;
			inpTrash.checked = true;
			inpUnload.checked = false;
			inpTrash.disabled = false;
			inpUnload.disabled = false;
		} else {
			inpLoad.checked = false;
			inpTrash.checked = false;
			inpUnload.checked = false;
			inpLoad.disabled = true;
			inpTrash.disabled = true;
			inpUnload.disabled = true;
		}
	}

	function onLoad() {
		inpTrash.checked = false;
		inpUnload.checked = false;
		inpTrash.disabled = !inpLoad.checked;
		inpUnload.disabled = !inpLoad.checked;
	}
	function onTrash() {
		if (inpTrash.checked) inpUnload.checked = false;
	}
	function onUnload() {
		if (inpUnload.checked) inpTrash.checked = false;
	}

	function start() {
		let progname = inpName.value.trim();
		if (progname === "") {
			Popup.alert("Please enter a name.").then( () => inpName.focus() );
			return;
		}
		Popup.close({ name:progname, load:inpLoad.checked, trash:inpTrash.checked, unload:inpUnload.checked });
	}
	function close() {
		Popup.close();
	}

}

