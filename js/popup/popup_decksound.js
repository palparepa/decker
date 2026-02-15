"use strict";

// popup_decksound.js

{
	let [obj,select,btnPlay,btnOk,btnNo] = HTMLbuilder(
		["div", true, [
			["h2", {textContent:"Sound Effect Selection"}],
			["div", [
				["div", {className:"flexH",style:{alignItems:"center"}}, [
					["div", {style:{textAlign:"left"}}, [
						["div", {textContent:"Choose Sound Effect:"}],
						["select", true, {size:7,style:{minWidth:"200px"}}],
					]],
					["button", true, {textContent:"Play",style:{marginLeft:"1em"}}],
				]],
				["div", {className:"btnGroup"}, [
					["button", true, {textContent:"OK"}],
					["button", true, {textContent:"Cancel"}],
				]],
			]],
		]],
	);

	Popup.onclick( btnPlay, play );
	Popup.onclick( btnOk, choose );
	Popup.onclick( btnNo, close );

	Popup.create("decksound", obj).onInit(initFunc).onKey({"Escape":close});

	function initFunc(nSound,nClass) {
		select.options.length = 0;
		select.options[0] = new Option("None", -1);
		select.options[1] = new Option("Default", nClass);
		for (let  i = 1; i <= 20; i++) {
			if (HasGameSound(SOUND_CUSTOM1-1+i)) // hide options without sound
				select.options[i+1] = new Option("Custom Sound "+i, SOUND_CUSTOM1-1+i);
		}
		select.value = nSound;
	}


	function play() {
		PlayGameSound(select.value);
	}
	function choose() {
		Popup.close(select.value);
	}
	function close() {
		Popup.close();
	}

}

