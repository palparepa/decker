"use strict";

// popup_welcome.js

{
	let [obj,buttons] = HTMLbuilder(
		["div", true, [
			["div", [
				["div", {style:{width:"157px",height:"74px",background:"url(img/welcome.png)"}}],
				["div", true, {className:"flexV",style:{alignItems:"center",margin:".5em 0"}}, [
					["button", {style:{margin:".5em 0"},textContent:"New Game"}],
					["button", {style:{margin:".5em 0"},textContent:"Load Game"}],
					["button", {style:{margin:".5em 0"},textContent:"Import Game"}],
					["button", {style:{margin:".5em 0"},textContent:"Help"}],
				]],
			]],
		]],
	);

	buttons = [...buttons.children];
	Popup.onclick( buttons[0], new_game );
	Popup.onclick( buttons[1], load_game );
	Popup.onclick( buttons[2], load_file );
	Popup.onclick( buttons[3], open_help );

	// quick fix to stop window from being dragged by the buttons
	buttons[0].onmousedown = e => e.stopPropagation();
	buttons[1].onmousedown = e => e.stopPropagation();
	buttons[2].onmousedown = e => e.stopPropagation();
	buttons[3].onmousedown = e => e.stopPropagation();

	Popup.create("welcome", obj).onInit(initFunc);


	function initFunc() {
		g_pChar = null;
	}

	function new_game() {
		GameFile.New();
	}
	function load_game() {
		Popup.saveslots(false);
	}
	function load_file() {
		GameFile.Import();
	}
	function open_help() {
		window.open("help.html");
	}

}

