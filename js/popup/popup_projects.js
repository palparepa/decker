"use strict";

// popup_projects.js

{
	let [obj,txtDate,prjType,prjDays,chipType,chipDays,tList] = HTMLbuilder(
		["div", true, [
			["h2", {textContent:"Project Management"}],
			["div", [
				["div", {style:{marginBottom:".5em"},textContent:"Date: "}, [
					["span", true],
				]],
				["fieldset", [
					["legend", {textContent:"Current Project"}],
					["div", {className:"flexH",style:{justifyContent:"space-between"}}, [
						["div", {style:{display:"grid",gridTemplateColumns:"auto 1fr",gridGap:".5em",height:"0"}}, [
							["div", {textContent:"Type:"}],
							["div", true],
							["div", {textContent:"Days Left:"}],
							["div", true],
						]],
						["div", {style:{margin:"-2px"}}, [
							["button", {style:{margin:"2px"},textContent:"Work Day"}],
							["button", {style:{margin:"2px"},textContent:"Finish"}],
							["br"],
							["button", {style:{margin:"2px"},textContent:"Work Week"}],
							["button", {style:{margin:"2px"},textContent:"New"}],
						]],
					]],
				]],
				["fieldset", [
					["legend", {textContent:"Current Chip"}],
					["div", {style:{display:"grid",gridTemplateColumns:"auto 1fr",gridGap:".5em"}}, [
						["div", {textContent:"Type:"}],
						["div", true],
						["div", {textContent:"Days Left:"}],
						["div", true],
					]],
				]],
				["fieldset", [
					["legend", {textContent:"Source"}],
					["div", {className:"flexH"}, [
						["div", true, {className:"tableList"}],
						["div", {style:{marginLeft:"1em"}}, [
							["br"],
							["button", {textContent:"Build",style:{width:"80px"}}],
							["br"],
							["br"],
							["button", {textContent:"Trash",style:{width:"80px"}}],
						]],
					]],
				]],
				["div", {className:"btnGroup"}, [
					["button", {textContent:"Close"}],
				]],
			]],
		]],
	);

	tList = new tableList( tList, 200, "projlist" );
	tList.onClick = onClick;
	tList.onSort = sort_click;
	tList.setColumns([
		[ null,      pSource => pSource.m_nType ],
		[ "Type",    pSource => (pSource.m_nType === IT_SOFTWARE) ? GetProgramClassName(pSource.m_nClass) : GetChipName(pSource.m_nClass) ],
		[ "Rating",  pSource => pSource.m_nRating ],
		[ "Current", pSource => {
			if (pSource.m_nType === IT_SOFTWARE) {
				let pProgram = g_pChar.FindProgram(pSource.m_nClass, false);
				if (pProgram === null)
					return "-";
				else
					return pProgram.m_nRating;
			} else {
				return g_pChar.m_nChip[pSource.m_nClass];
			}
		} ],
	]);

	let buttons = [...obj.getElementsByTagName("button")];
	Popup.onclick( buttons[0], work_day );
	Popup.onclick( buttons[1], work_full );
	Popup.onclick( buttons[2], work_week );
	Popup.onclick( buttons[3], new_proj );
	Popup.onclick( buttons[4], build );
	Popup.onclick( buttons[5], trash );
	Popup.onclick( buttons[6], close );

	Popup.create("projects", obj).onInit(initFunc0).onKey({"Escape":close}).onKey(tList.keyBindings());


	let l_nSkill;

	function onClick(c) {
		buttons[4].disabled = !c;
		buttons[5].disabled = !c;
	}
	function initFunc0() {
		tList.clear();
		initFunc();
	}
	function initFunc() {
		// setup buttons
		buttons[4].disabled = true;
		buttons[5].disabled = true;

		// Fill in the project information
		UpdateProject();

		// Fill in the chip information
		UpdateChip();

		// Fill in the source information
		tList.setContents(g_pChar.m_olSourceCode);
	}
	function UpdateProject() {
		// Fill in the date
		txtDate.textContent = g_szMonthNames[g_pChar.m_nMonth]+" "+(g_pChar.m_nDayOfMonth+1)+", "+g_pChar.m_nYear;

		// Fill in the project information
		if (g_pChar.m_nProjectType === -1) {
			prjType.textContent = "None";
			prjDays.textContent = "-";
			buttons[0].disabled = true;
			buttons[1].disabled = true;
			buttons[2].disabled = true;
		} else {
			if (g_pChar.m_nProjectType === IT_SOFTWARE) {
				prjType.textContent = GetProgramClassName(g_pChar.m_nProjectClass) + " - " + g_pChar.m_nProjectRating;
				l_nSkill = g_pChar.m_nProgrammingSkill;
			} else {
				prjType.textContent = GetChipName(g_pChar.m_nProjectClass) + " - " + g_pChar.m_nProjectRating;
				l_nSkill = g_pChar.m_nChipDesignSkill;
			}
			let nSkill = l_nSkill * (1 + g_pChar.m_nHardware[HW_DESIGN_ASSIST]);
			prjDays.textContent = Math.ceil(g_pChar.m_nProjectTimeLeft / nSkill);
			buttons[0].disabled = false;
			buttons[1].disabled = false;
			buttons[2].disabled = false;
		}
	}
	function UpdateChip() {
		if (g_pChar.m_pChipBurning === null) {
			chipType.textContent = "None";
			chipDays.textContent = "-";
		} else {
			chipType.textContent = GetChipName(g_pChar.m_pChipBurning.m_nClass) + " Level " + g_pChar.m_pChipBurning.m_nRating;
			chipDays.textContent = Math.ceil( g_pChar.m_nChipBurnTimeLeft / g_pChar.m_nHardware[HW_CHIP_BURNER] );
		}
	}

	function new_proj() {
		Popup.projnew().onYes(UpdateProject);
	}
	function work_day() {
		g_pChar.PassTime(1, () => {
			let nSkill = l_nSkill * (1 + g_pChar.m_nHardware[HW_DESIGN_ASSIST]);
			g_pChar.m_nProjectTimeLeft -= nSkill;

			if (g_pChar.m_nProjectTimeLeft <= 0)
				DoCompleteProject();

			initFunc();
		});
	}
	function work_week() {
		let nSkill = l_nSkill * (1 + g_pChar.m_nHardware[HW_DESIGN_ASSIST]);

		// Calculate days left
		let nDays = Math.ceil(g_pChar.m_nProjectTimeLeft / nSkill);

		// Calculate time until end of week or end of project
		let nTime = (7 - g_pChar.m_nDayOfWeek);
		if (nTime > nDays)
			nTime = nDays;
		g_pChar.PassTime(nTime, () => {
			g_pChar.m_nProjectTimeLeft -= nTime * nSkill;

			if (g_pChar.m_nProjectTimeLeft <= 0)
				DoCompleteProject();

			initFunc();
		});
	}
	function work_full() {
		let nSkill = l_nSkill * (1 + g_pChar.m_nHardware[HW_DESIGN_ASSIST]);

		// Calculate days left
		let nDays = Math.ceil(g_pChar.m_nProjectTimeLeft / nSkill);

		g_pChar.PassTime(nDays, () => {
			g_pChar.m_nProjectTimeLeft = 0;
			DoCompleteProject();

			initFunc();
		});
	}
	function DoCompleteProject() {
		// Make a roll to see if the project was successful
		let nTarget = 10 + g_pChar.m_nProjectRating - (l_nSkill + g_pChar.m_nHardware[HW_DESIGN_ASSIST]);

		if (DoDieRoll(nTarget) <= 0) {
			// Design flaw
			Popup.alert("You have discovered a flaw in your code. Additional time will be required.");

			g_pChar.m_nProjectInitialTime = Math.ceil(g_pChar.m_nProjectInitialTime / 4);
			g_pChar.m_nProjectTimeLeft = g_pChar.m_nProjectInitialTime;
			return;
		}

		// Project is complete
		Popup.alert("Your project is now complete.");

		// Create a new source
		let pSource = new Source;
		pSource.m_nType = g_pChar.m_nProjectType;
		pSource.m_nClass = g_pChar.m_nProjectClass;
		pSource.m_nRating = g_pChar.m_nProjectRating;

		// Add it to the list
		g_pChar.m_olSourceCode.push(pSource);

		// Clear the project
		g_pChar.m_nProjectType = -1;
	}

	function trash() {
		// Get the selected source
		let pSource = tList.getSelected();

		// See if this is the chip being burnt
		if (pSource === g_pChar.m_pChipBurning) {
			Popup.alert("That source is currently being used to burn a chip.");
			return;
		}

		// Ask for confirmation
		Popup.confirm("Are you sure you want to erase this source code?").onYes(() => {
			// Delete the program
			g_pChar.m_olSourceCode.remove(pSource);
			initFunc();
		});
	}

	function close() {
		Popup.close();
	}

	function sort_click(criteria) {
		// store the previously chosen program, to reselect it later
		let pSource = tList.getSelected();

		// comparison functions:
		let cmpByTypeClass = (a,b) => {
			if ( a.m_nType !== b.m_nType )
				return a.m_nType - b.m_nType;
			if ( a.m_nClass !== b.m_nClass )
				return a.m_nClass - b.m_nClass;
			return a.m_nRating - b.m_nRating;
		}
		let cmpByRating = (a,b) => a.m_nRating - b.m_nRating;

		let cmpFunc;
		switch (criteria) {
			case 0: cmpFunc = cmpByTypeClass; break;
			case 1: cmpFunc = cmpByRating; break;
			case 2: return; // ignore for now
			default: return;
		}

		let original = g_pChar.m_olSourceCode.slice(0);
		g_pChar.m_olSourceCode.sort((a,b) => {
			let result = cmpFunc(a,b);
			if (result) return result;
			return original.indexOf(a) - original.indexOf(b);
		});


		initFunc();
	}

	function build() {
		// Get the selected source
		let pSource = tList.getSelected();

		// Process depending on program/chip
		if (pSource.m_nType === IT_SOFTWARE) {
			let [,,nMaxLoad] = g_pChar.GetLoadRatings();

			// Make sure we can load this program without overloading the deck
			let bAllowLoad = true;
			if ( g_pChar.m_nCurrentLoad + GetProgramSize(pSource.m_nClass, pSource.m_nRating) > nMaxLoad )
				bAllowLoad = false;

			let name = GetProgramClassName(pSource.m_nClass) + " " + pSource.m_nRating;
			Popup.projbuild(name,bAllowLoad).onYes(buildProgram);
		} else { // IT_CHIP
			// Make sure we have a chip burner
			if (g_pChar.m_nHardware[HW_CHIP_BURNER] === 0) {
				Popup.alert("You do not own a chip burner.");
				return;
			}
			if (g_pChar.m_nChip[pSource.m_nClass] >= pSource.m_nRating) {
				Popup.alert("This chip is lower than what is already installed.");
				// FIXME: what happens if I special order a chip, then buy/cook an higher one before it arrives? R: My higher chip is replaced by the lower one :c
				return;
			}

			// Is there a chip already burning?
			if (g_pChar.m_pChipBurning !== null)
				Popup.confirm("You already have a chip in production. Do you wish to cancel it?").onYes(burnChip);
			else
				burnChip();

			function burnChip() {
				// Burn the chip
				g_pChar.m_pChipBurning = pSource;
				g_pChar.m_nChipBurnTimeLeft = GetChipComplexity(pSource.m_nClass) * pSource.m_nRating;
				UpdateChip();

				Popup.alert("The chip is now cooking.");
			}
		}
	}

	function buildProgram(R) {
		// Get the selected source
		let pSource = tList.getSelected();

		// Create a new program and add it to our list
		let pProgram = Program.create(pSource.m_nClass, pSource.m_nRating);
		pProgram.m_szName = R.name;
		pProgram.m_bLoadByDefault = R.load;

		// Add it to the user's software list (sorted)
		let i;
		for (i=0; i<g_pChar.m_olSoftware.length; i++) {
			let pListProgram = g_pChar.m_olSoftware[i];
			if (pListProgram.m_nClass > pProgram.m_nClass) break;
			if (pListProgram.m_nClass === pProgram.m_nClass && pListProgram.m_nRating < pProgram.m_nRating) break;
		}
		g_pChar.m_olSoftware.splice(i,0,pProgram);

		// Do something with the old ones?
		let toRemove = [];
		if (R.trash || R.unload) {
			g_pChar.m_olSoftware.forEach((pTmpProgram,i) => {
				if ( pTmpProgram !== pProgram && pTmpProgram.m_nClass === pProgram.m_nClass && pTmpProgram.m_nRating <= pProgram.m_nRating ) {

					// Replace any defaults
					if (pTmpProgram === g_pChar.m_pDefArmorProgram)
						g_pChar.m_pDefArmorProgram = pProgram;
					else if (pTmpProgram === g_pChar.m_pDefAttackProgram)
						g_pChar.m_pDefAttackProgram = pProgram;
					else if (pTmpProgram === g_pChar.m_pDefHideProgram)
						g_pChar.m_pDefHideProgram = pProgram;
					else if (pTmpProgram === g_pChar.m_pDefShieldProgram)
						g_pChar.m_pDefShieldProgram = pProgram;
					else if (pTmpProgram === g_pChar.m_pDefReflectProgram)
						g_pChar.m_pDefReflectProgram = pProgram;

					// Trash or unload the program
					if (R.trash)
						toRemove.unshift(i); // since we are still traversing the array, store deletions for later
					else
						pTmpProgram.m_bLoadByDefault = false;

				}
			});
		}
		toRemove.forEach(i => g_pChar.m_olSoftware.splice(i,1));

		Popup.alert("Program has been compiled and is now available for use.");

		// Recalculate load rating
		g_pChar.calcCurrentLoad();

		// Update the current ratings
		tList.redraw();
	}

}

