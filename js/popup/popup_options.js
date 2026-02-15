"use strict";

// popup_options.js

{
	let [obj,helpDiff,inpVol,txtVol] = HTMLbuilder(
		["div", true, [
			["h2", {textContent:"Options"}],
			["div", {className:"flexV",style:{alignItems:"center"}}, [
				["div", [
					["button", {textContent:"Quick Load",style:{margin:"2px"}}],
					["button", {textContent:"Quick Save",style:{margin:"2px"}}],
				]],
				["div", [
					["button", {textContent:"Load Game",style:{margin:"2px"}}],
					["button", {textContent:"Save Game",style:{margin:"2px"}}],
				]],
				["div", [
					["button", {textContent:"Import Game",style:{margin:"2px"}}],
					["button", {textContent:"Export Game",style:{margin:"2px"}}],
				]],
				["button", {textContent:"Quit Game",style:{margin:"2px"}}],
				["button", {textContent:"Help",style:{margin:"2px"}}],
				["fieldset", {style:{width:"100%",marginTop:"1em"}}, [
					["legend", {textContent:"Game Options"}],
					["div", [
						["label", [
							["input", {type:"checkbox"}],
							["span", {textContent:"Tooltips"}],
						]],
					]],
					["div", [
						["label", [
							["input", {type:"checkbox"}],
							["span", {textContent:"Hard Difficulty"}],
						]],
						["span", true, {textContent:"(?)",style:{marginLeft:".5em",color:"blue",cursor:"pointer"}}],
					]],
					["div", [
						["label", [
							["input", {type:"checkbox"}],
							["span", {textContent:"Sound Effects"}],
						]],
					]],
					["div", [
						["label", [
							["input", {type:"checkbox"}],
							["span", {textContent:"View ICE after Analysis"}],
						]],
					]],
					["div", [
						["label", [
							["input", {type:"checkbox"}],
							["span", {textContent:"Warning when closing game"}],
						]],
					]],
					["div", {className:"flexH",style:{marginTop:".5em"}}, [
						["span", {textContent:"Sound Volume:"}],
						["input", true, {type:"range",tabindex:"-1",min:0,max:100,step:1}],
						["span", true, {style:{fontSize:"80%",width:"10px"}}],
					]],
				]],
				["button", {textContent:"Continue",style:{marginTop:"1em"}}],
			]],
		]],
	);



	helpDiff.onclick = () => {
		Popup.alert("This fixes a bug in the original code, that caused less enemies to spawn.\nApplies only to newly generated Systems.");
	}

	let inputs = [...obj.getElementsByTagName("input")];
	inputs[0].onchange = () => { g_pChar.m_bTooltips = inputs[0].checked; };
	inputs[1].onchange = () => { Config.difficulty = inputs[1].checked; };
	inputs[2].onchange = () => { Config.mute = !inputs[2].checked; };
	inputs[3].onchange = () => { Config.viewice = inputs[3].checked; };
	inputs[4].onchange = () => { Config.warnclose = inputs[4].checked; };
	inpVol.oninput = () => {
		Config.volume = +inpVol.value;
		txtVol.textContent = Config.volume + "%";
	};

	let buttons = [...obj.getElementsByTagName("button")];
	Popup.onclick( buttons[0], load_quick );
	Popup.onclick( buttons[1], save_quick );
	Popup.onclick( buttons[2], load_game );
	Popup.onclick( buttons[3], save_game );
	Popup.onclick( buttons[4], load_file );
	Popup.onclick( buttons[5], save_file );
	Popup.onclick( buttons[6], quit );
	Popup.onclick( buttons[7], open_help );
	Popup.onclick( buttons[8], close );

	Popup.create("options", obj).onInit(initFunc).onKey({"Escape":close});

	function initFunc() {
		if (GameFile.lastSlot === null) {
			buttons[0].disabled = true;
			buttons[1].disabled = true;
		} else {
			buttons[0].disabled = false;
			buttons[1].disabled = false;
		}
		inputs[0].checked = g_pChar.m_bTooltips;
		inputs[1].checked = Config.difficulty;
		inputs[2].checked = !Config.mute;
		inputs[3].checked = Config.viewice;
		inputs[4].checked = Config.warnclose;
		inpVol.value = Config.volume;

		// don't allow difficulty change while in the matrix
		inputs[1].disabled = g_pChar.m_bOnRun;

		txtVol.textContent = Config.volume + "%";
	}

	function save_quick() {
		if (GameFile.lastSlot === null) return;
		if (g_pChar.m_bIronMan && g_pChar.m_bOnRun && g_pChar.m_nRunTime) {
			Popup.alert("Ironmen don't need to save in the matrix.");
			return;
		}
		GameFile.Save(GameFile.lastSlot);
		Popup.close();
		Popup.alert("The game has been saved.");
	}
	function load_quick() {
		if (GameFile.lastSlot === null) return;
		Popup.confirm("Are you sure you want to lose the current game?").onYes(() => {
			GameFile.Load(GameFile.lastSlot);
			Popup.close();
			Popup.alert("The game has been loaded.");
		});
	}
	function save_game() {
		if (g_pChar.m_bIronMan && g_pChar.m_bOnRun && g_pChar.m_nRunTime) {
			Popup.alert("Ironmen don't need to save in the matrix.");
			return;
		}
		Popup.saveslots(true).then(initFunc); // call initFunc, since this could activate the quicksave/load buttons
	}
	function load_game() {
		Popup.confirm("Are you sure you want to lose the current game?").onYes(() => {
			Popup.saveslots(false);
		});
	}

	function save_file() {
		if (g_pChar.m_bIronMan && g_pChar.m_bOnRun && g_pChar.m_nRunTime) {
			Popup.alert("Ironmen don't need to save in the matrix.");
			return;
		}
		GameFile.Export();
	}
	function load_file() {
		Popup.confirm("Are you sure you want to lose the current game?").onYes(() => {
			GameFile.Import();
		});
	}

	function quit() {
		Popup.confirm("Are you sure you wish to quit?", {noDefault:true}).onYes(() => {
			Popup.closeAll();
			Popup.welcome();
		});
	}
	function close() {
		Popup.close();
	}
	function open_help() {
		window.open("help.html");
	}

}

