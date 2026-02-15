"use strict";

// popup_deckview.js

{
	let [obj,lvlCpu,lvlCop,lvlAtt,lvlDef,lvlStl,lvlAna,otherHard,tList,curLoad,txtLoad] = HTMLbuilder(
		["div", true, [
			["h2", {textContent:"Cyberdeck Configuration"}],
			["div", [
				["fieldset", [
					["legend", {textContent:"Hardware"}],
					["div", {className:"flexH",style:{justifyContent:"space-between"}}, [
						["div", {style:{display:"grid",gridTemplateColumns:"auto 1fr",gridGap:"3px"}}, [
							["div", {textContent:"CPU Rating:"}],
							["span", true],
							["div", {textContent:"Coprocessor:"}],
							["span", true],
							["div", {textContent:"Attack Firmware:"}],
							["span", true],
							["div", {textContent:"Defense Firmware:"}],
							["span", true],
							["div", {textContent:"Stealth Firmware:"}],
							["span", true],
							["div", {textContent:"Analysis Firmware:"}],
							["span", true],
						]],
						["div", {style:{marginLeft:"5em"}}, [
							["div", {textContent:"Optional Hardware:"}],
							["div", true, {style:{marginLeft:"2em"}}],
						]],
						["div"],
					]],
				]],
				["fieldset", [
					["legend", {textContent:"Software"}],
					["div", {style:{display:"grid",gridTemplateColumns:"1fr 1fr auto auto",gridRowGap:".5em"}}, [
						["div", true, {className:"tableList",style:{gridColumn:"span 2"}}],
						["div", {style:{alignSelf:"center"}}, [
							["button", {textContent:"⬆",style:{margin:".5em",width:"24px",height:"24px"}}],
							["br"],
							["button", {textContent:"⬇",style:{margin:".5em",width:"24px",height:"24px"}}],
						]],
						["div", {className:"flexV",style:{gridRow:"span 2",justifyContent:"space-between"}}, [
							["button", {textContent:"Load"}],
							["button", {textContent:"Default"}],
							["button", {textContent:"Clear All"}],
							["button", {textContent:"Trash"}],
							["button", {textContent:"Rename"}],
							["button", {textContent:"Sound Effect"}],
						]],
						["div", {textContent:"Current Load: "}, [
							["span", true],
						]],
						["div", [
							["div", {style:{display:"inline-block",marginRight:".5em"},textContent:"Light Load:\nAverage Load:\nHeavy Load:"}],
							["div", true, {style:{display:"inline-block"}}]
						]],
					]],
				]],
				["div", {className:"btnGroup"}, [
					["button", {textContent:"View Char."}],
					["button", {textContent:"Close"}],
				]],
			]],
		]],
	);


	tList = new tableList( tList, 150, "softwarelist" );
	tList.onClick = UpdateControls;
	tList.onSort = sort_click;
	tList.setColumns([
		[ null,      pProgram => pProgram.m_nClass ],
		[ "Name",    pProgram => pProgram.m_szName ],
		[ "Class",   pProgram => GetProgramClassName(pProgram.m_nClass) ],
		[ "Rating",  pProgram => pProgram.m_nRating ],
		[ "Size",    pProgram => pProgram.GetSize() + " MP" ],
		[ "Loaded",  pProgram => pProgram.m_nLoadedRating ? "Yes" : "No" ],
		[ "Load",    pProgram => pProgram.m_bLoadByDefault ? "Yes" : "No" ],
		[ "Default", pProgram => (pProgram === g_pChar.m_pDefAttackProgram || pProgram === g_pChar.m_pDefArmorProgram || pProgram === g_pChar.m_pDefShieldProgram || pProgram === g_pChar.m_pDefHideProgram || pProgram === g_pChar.m_pDefReflectProgram) ? "Yes" : "No" ],
	]);

	let buttons = [...obj.getElementsByTagName("button")];
	Popup.onclick( buttons[0], move_up );
	Popup.onclick( buttons[1], move_down );
	Popup.onclick( buttons[2], program_load );
	Popup.onclick( buttons[3], set_default );
	Popup.onclick( buttons[4], clear_all );
	Popup.onclick( buttons[5], trash );
	Popup.onclick( buttons[6], rename );
	Popup.onclick( buttons[7], resound );
	Popup.onclick( buttons[8], view_char );
	Popup.onclick( buttons[9], close );

	Popup.create("deckview", obj).onInit(initFunc0).onKey({"Escape":close, "C+ArrowUp":move_up, "C+ArrowDown":move_down}).onKey(tList.keyBindings());

	// Load ratings
	let l_nLightLoad, l_nHeavyLoad, l_nMaxLoad, l_nDefaultLoad;

	function UpdateControls(pProgram) {
		// update the controls:

		// all disabled by default
		for (let i=0; i<=7; i++)
			buttons[i].disabled = true;

		// If on run, everything disabled
		if (g_pChar.m_bOnRun) return;

		// Not on run, so clear always enabled
		buttons[4].disabled = false;

		// If nothing selected, done
		if (!pProgram) return;

		// Enable the up/down arrows, as needed
		if (pProgram !== g_pChar.m_olSoftware[0])
			buttons[0].disabled = false;
		if (pProgram !== g_pChar.m_olSoftware[g_pChar.m_olSoftware.length-1])
			buttons[1].disabled = false;

		// Always enable the load button, and set text
		buttons[2].disabled = false;
		if (pProgram.m_bLoadByDefault)
			buttons[2].textContent = "Unload";
		else
			buttons[2].textContent = "Load";

		// Always enable trash, rename and resound
		buttons[5].disabled = false;
		buttons[6].disabled = false;
		buttons[7].disabled = false;

		// See if we should enable the Default button
		if ( pProgram.m_nClass === PROGRAM_ATTACK || pProgram.m_nClass === PROGRAM_ATTACK_A || pProgram.m_nClass === PROGRAM_ATTACK_P || pProgram.m_nClass === PROGRAM_VIRUS || pProgram.m_nClass === PROGRAM_SHIELD || pProgram.m_nClass === PROGRAM_ARMOR || pProgram.m_nClass === PROGRAM_HIDE || pProgram.m_nClass === PROGRAM_REFLECT )
			buttons[3].disabled = false;
	}

	function initFunc0() {
		tList.clear();
		initFunc();
	}
	function initFunc() {
		buttons[2].textContent = "Load";

		// chip levels
		lvlCpu.textContent = g_pChar.m_nChip[CHIP_CPU];
		lvlCop.textContent = g_pChar.m_nChip[CHIP_COPROCESSOR];
		lvlAtt.textContent = g_pChar.m_nChip[CHIP_ATTACK];
		lvlDef.textContent = g_pChar.m_nChip[CHIP_DEFENSE];
		lvlStl.textContent = g_pChar.m_nChip[CHIP_STEALTH];
		lvlAna.textContent = g_pChar.m_nChip[CHIP_ANALYSIS];

		// other hardware
		let other_hw = "";
		for (let i = 0; i < NUM_HW; i++)
			if (g_pChar.m_nHardware[i] !== 0)
				other_hw += GetHardwareString(i, g_pChar.m_nHardware[i]) + "\n";
		otherHard.textContent = other_hw;

		// Get the load ratings
		[l_nLightLoad, l_nHeavyLoad, l_nMaxLoad] = g_pChar.GetLoadRatings();
		let loadTxt = "";
		loadTxt += "0 - "+(l_nLightLoad-1)+" MP\n";
		loadTxt += l_nLightLoad+" - "+l_nHeavyLoad+" MP\n";
		loadTxt += (l_nHeavyLoad+1)+" - "+l_nMaxLoad+" MP\n";
		txtLoad.textContent = loadTxt;

		// calculate load
		l_nDefaultLoad = 0;
		g_pChar.m_olSoftware.forEach(pProgram => {
			if (g_pChar.m_bOnRun) {
				if (pProgram.m_nLoadedRating)
					l_nDefaultLoad += pProgram.GetSize();
			} else {
				if (pProgram.m_bLoadByDefault)
					l_nDefaultLoad += pProgram.GetSize();
			}
		});

		// update load
		if (l_nDefaultLoad < l_nLightLoad)
			curLoad.textContent = l_nDefaultLoad+" MP (Light)";
		else if (l_nDefaultLoad > l_nHeavyLoad)
			curLoad.textContent = l_nDefaultLoad+" MP (Heavy)";
		else
			curLoad.textContent = l_nDefaultLoad+" MP (Average)";

		// update the controls:
		UpdateControls();

		// set up the software list
		if (g_pChar.m_bOnRun)
			tList.setIgnoreColumns(6,7); // ignore "Load" and "Default"
		else
			tList.setIgnoreColumns(5); // ignore "Loaded"
		tList.setContents(g_pChar.m_olSoftware);
	}


	function view_char() {
		Popup.close();
		Popup.charview();
	}
	function close() {
		Popup.close();
	}

	function move_up() {
		if (buttons[0].disabled) return;
		let i = g_pChar.m_olSoftware.indexOf( tList.getSelected() );

		let tmp = g_pChar.m_olSoftware[i];
		g_pChar.m_olSoftware[i] = g_pChar.m_olSoftware[i-1];
		g_pChar.m_olSoftware[i-1] = tmp;
		initFunc();
	}
	function move_down() {
		if (buttons[1].disabled) return;
		let i = g_pChar.m_olSoftware.indexOf( tList.getSelected() );

		let tmp = g_pChar.m_olSoftware[i];
		g_pChar.m_olSoftware[i] = g_pChar.m_olSoftware[i+1];
		g_pChar.m_olSoftware[i+1] = tmp;
		initFunc();
	}

	function program_load() {
		let pProgram = tList.getSelected();

		// Is this a load or unload?
		if (pProgram.m_bLoadByDefault) { // Unload
			// Clear loaded rating
			pProgram.m_bLoadByDefault = false;

			// update default
			if (pProgram === g_pChar.m_pDefAttackProgram)
				g_pChar.m_pDefAttackProgram = null;
			else if (pProgram === g_pChar.m_pDefArmorProgram)
				g_pChar.m_pDefArmorProgram = null;
			else if (pProgram === g_pChar.m_pDefShieldProgram)
				g_pChar.m_pDefShieldProgram = null;
			else if (pProgram === g_pChar.m_pDefHideProgram)
				g_pChar.m_pDefHideProgram = null;
			else if (pProgram === g_pChar.m_pDefReflectProgram)
				g_pChar.m_pDefReflectProgram = null;
		} else { // Load
			// Check max load
			if ((l_nDefaultLoad + pProgram.GetSize()) > l_nMaxLoad) {
				Popup.alert("This would overload your deck.");
				return;
			}

			// Set default load
			pProgram.m_bLoadByDefault = true;
		}

		initFunc();
	}
	function set_default() {
		let pProgram = tList.getSelected();

		// Check max load, if needed
		if ( !pProgram.m_bLoadByDefault && (l_nDefaultLoad + pProgram.GetSize() > l_nMaxLoad) ) {
			Popup.alert("This would overload your deck.");
			return;
		}

		// Set the default value, if not already
		let ppDefProgram;
		if ( (pProgram.m_nClass === PROGRAM_ATTACK || pProgram.m_nClass === PROGRAM_ATTACK_A || pProgram.m_nClass === PROGRAM_ATTACK_P || pProgram.m_nClass === PROGRAM_VIRUS) && g_pChar.m_pDefAttackProgram !== pProgram )
			g_pChar.m_pDefAttackProgram = pProgram;
		else if ( pProgram.m_nClass === PROGRAM_SHIELD && g_pChar.m_pDefShieldProgram !== pProgram )
			g_pChar.m_pDefShieldProgram = pProgram;
		else if ( pProgram.m_nClass === PROGRAM_ARMOR && g_pChar.m_pDefArmorProgram !== pProgram )
			g_pChar.m_pDefArmorProgram = pProgram;
		else if ( pProgram.m_nClass === PROGRAM_HIDE && g_pChar.m_pDefHideProgram !== pProgram )
			g_pChar.m_pDefHideProgram = pProgram;
		else if ( pProgram.m_nClass === PROGRAM_REFLECT && g_pChar.m_pDefReflectProgram !== pProgram )
			g_pChar.m_pDefReflectProgram = pProgram;
		else return;

		// Set us to load if not already done
		pProgram.m_bLoadByDefault = true;

		initFunc();
	}
	function clear_all() {
		g_pChar.m_olSoftware.forEach(pProgram => pProgram.m_bLoadByDefault = false);
		g_pChar.m_pDefAttackProgram = null;
		g_pChar.m_pDefArmorProgram = null;
		g_pChar.m_pDefShieldProgram = null;
		g_pChar.m_pDefHideProgram = null;
		g_pChar.m_pDefReflectProgram = null;

		initFunc();
	}
	function trash() {
		let pProgram = tList.getSelected();

		// Query for confirmation
		Popup.confirm("Are you sure you wish to delete this program?").onYes(() => {
			// Update default
			if (pProgram.m_bLoadByDefault) {
				if (pProgram === g_pChar.m_pDefAttackProgram)
					g_pChar.m_pDefAttackProgram = null;
				else if (pProgram === g_pChar.m_pDefArmorProgram)
					g_pChar.m_pDefArmorProgram = null;
				else if (pProgram === g_pChar.m_pDefShieldProgram)
					g_pChar.m_pDefShieldProgram = null;
				else if (pProgram === g_pChar.m_pDefHideProgram)
					g_pChar.m_pDefHideProgram = null;
				else if (pProgram === g_pChar.m_pDefReflectProgram)
					g_pChar.m_pDefReflectProgram = null;
			}

			// Delete the program
			g_pChar.m_olSoftware.remove(pProgram);

			initFunc();
		});
	}
	function rename() {
		let pProgram = tList.getSelected();

		Popup.deckname(pProgram.m_szName).onYes(newName => {
			if (newName === "") {
				Popup.alert("Please enter a name.").then(rename);
			} else {
				pProgram.m_szName = newName;
				initFunc();
			}
		});
	}
	function resound() {
		let pProgram = tList.getSelected();

		Popup.decksound(pProgram.m_nSound,pProgram.m_nClass).onYes(R => {
			pProgram.m_nSound = R;
		});
	}

	function sort_click(criteria) {
		// comparison functions:
		let cmpByName = (a,b) => {
			if ( a.m_szName > b.m_szName ) return 1;
			if ( a.m_szName < b.m_szName ) return -1;
			return 0;
		};
		let cmpByClass = (a,b) => a.m_nClass - b.m_nClass;
		let cmpByRating = (a,b) => b.m_nRating - a.m_nRating; // note a and b are reversed, to sort from big to small
		let cmpBySize = (a,b) => a.GetSize() - b.GetSize();
		let cmpByLoaded = (a,b) => (b.m_nLoadedRating?1:0) - (a.m_nLoadedRating?1:0);
		let cmpByLoad = (a,b) => b.m_bLoadByDefault - a.m_bLoadByDefault;
		let cmpByDefault = (a,b) => {
			let valA = (a === g_pChar.m_pDefAttackProgram || a === g_pChar.m_pDefArmorProgram || a === g_pChar.m_pDefShieldProgram || a === g_pChar.m_pDefHideProgram || a === g_pChar.m_pDefReflectProgram);
			let valB = (b === g_pChar.m_pDefAttackProgram || b === g_pChar.m_pDefArmorProgram || b === g_pChar.m_pDefShieldProgram || b === g_pChar.m_pDefHideProgram || b === g_pChar.m_pDefReflectProgram);
			return (valB?1:0) - (valA?1:0);
		}

		let cmpFunc;
		switch (criteria) {
			case 0: cmpFunc = cmpByName; break;
			case 1: cmpFunc = cmpByClass; break;
			case 2: cmpFunc = cmpByRating; break;
			case 3: cmpFunc = cmpBySize; break;
			case 4: cmpFunc = g_pChar.m_bOnRun ? cmpByLoaded : cmpByLoad; break;
			case 5: cmpFunc = cmpByDefault; break;
			default: return;
		}

		// g_pChar.m_olSoftware.sort(cmpFunc); // sort stability isn't ensured by JS standard. Rolling my own:
		let original = g_pChar.m_olSoftware.slice(0);
		g_pChar.m_olSoftware.sort((a,b) => {
			let result = cmpFunc(a,b);
			if (result) return result;
			return original.indexOf(a) - original.indexOf(b);
		});

		initFunc();
	}

}

