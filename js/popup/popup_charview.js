"use strict";

// popup_charview.js

{
	let [obj, txtName,txtRep,txtMoney,txtHealth, txtDate, sklAtt,sklDef,sklStl,sklAna,sklPrg,sklChp,sklUnused, txtStyle,txtCost,txtDue,txtUpgr] = HTMLbuilder(
		["div", true, {id:"popup_charview"}, [
			["h2", {textContent:"Character Information"}],
			["div", {className:"flexV"}, [
				["div", {className:"flexH",style:{justifyContent:"space-between"}}, [
					["div", {style:{lineHeight:"1.5"},textContent:"Name:\nReputation:\nMoney:\nPhysical Health: "}],
					["div", {style:{lineHeight:"1.5"}}, [
						["div", true], // txtName
						["div", true], // txtRep
						["div", true], // txtMoney
						["div", true], // txtHealth
					]],
					["div", true, {style:{flexGrow:1,textAlign:"right"}}], // txtDate
				]],
				["div", {className:"flexH",style:{marginTop:"1em"}}, [
					["fieldset", [
						["legend", {textContent:"Skills"}],
						["div", {style:{display:"grid",gridTemplateColumns:"auto 25px 1.5em auto",gridRowGap:"3px",alignItems:"center"}}, [
							["div", {style:{gridColumn:"3/4",gridRow:"1/7"}}],
							["div", {textContent:"Attack:"}],
							["div", true, {style:{textAlign:"right"}}], // sklAtt
							["button", {textContent:"+"}],
							["div", {textContent:"Defense:"}],
							["div", true, {style:{textAlign:"right"}}], // sklDef
							["button", {textContent:"+"}],
							["div", {textContent:"Stealth:"}],
							["div", true, {style:{textAlign:"right"}}], // sklStl
							["button", {textContent:"+"}],
							["div", {textContent:"Analysis:"}],
							["div", true, {style:{textAlign:"right"}}], // sklAna
							["button", {textContent:"+"}],
							["div", {textContent:"Programming:"}],
							["div", true, {style:{textAlign:"right"}}], // sklPrg
							["button", {textContent:"+"}],
							["div", {textContent:"Chip Design:"}],
							["div", true, {style:{textAlign:"right"}}], // sklChp
							["button", {textContent:"+"}],
							["div", {textContent:"Unused Skill Points:",style:{marginTop:"1em"}}],
							["div", true, {style:{textAlign:"right",marginTop:"1em"}}], // txtUnused
						]],
					]],
					["fieldset", [
						["legend", {textContent:"LifeStyle"}],
						["div", {style:{display:"grid",gridTemplateColumns:"auto auto auto",gridGap:"3px 10px",alignItems:"center"}}, [
							["div", {textContent:"Current Lifestyle:"}],
							["div", true], // txtStyle
							["button", {style:{visibility:"hidden"}}],
							["div", {textContent:"Monthly Cost:"}],
							["div", true], // txtCost
							["button", {style:{visibility:"hidden"}}],
							["div", {textContent:"Due in:"}],
							["div", true], // txtDue
							["button", {style:{visibility:"hidden"}}],
							["div", {textContent:"Cost to Upgrade:"}],
							["div", true], // txtUpgr
							["button", {textContent:"Upgrade",style:{width:"80px"}}],
						]],
					]],
				]],
				["div", {className:"btnGroup"}, [
					["button", {textContent:"View Deck"}],
					["button", {textContent:"Close"}],
				]],
			]],
		]],
	);


	let buttons = [...obj.getElementsByTagName("button")];
	Popup.onclick( buttons[0], upgrade_attack );
	Popup.onclick( buttons[1], upgrade_defense );
	Popup.onclick( buttons[2], upgrade_stealth );
	Popup.onclick( buttons[3], upgrade_analysis );
	Popup.onclick( buttons[4], upgrade_programming );
	Popup.onclick( buttons[5], upgrade_chipdesign );
	// buttons 6 to 8 are hidden placeholders so that the lines look well spaced
	Popup.onclick( buttons[9], upgrade_lifestyle );
	Popup.onclick( buttons[10], view_deck );
	Popup.onclick( buttons[11], close );

	Popup.create("charview", obj).onInit(initFunc).onKey({"Escape":close});


	function initFunc() {
		// basic character data
		let rep = g_szRepLevelString[g_pChar.m_nRepLevel];
		if (g_pChar.m_nRepLevel === ((g_pChar.m_nLifestyle + 1) * 4))
			rep += " (Max)";
		txtName.textContent = g_pChar.m_szName; // name
		txtRep.textContent = rep; // reputation
		txtMoney.textContent = g_pChar.m_nCredits; // money
		txtHealth.textContent = g_pChar.m_nHealthPhysical*HEALTH_INCREMENT + "%"; // health

		// other data (date / ironman)
		let extra = g_szMonthNames[g_pChar.m_nMonth] + " " + (g_pChar.m_nDayOfMonth+1) + ", " + g_pChar.m_nYear;
		if (g_pChar.m_bIronMan) extra += "\n(Ironman)";
		txtDate.textContent = extra;

		// skills
		sklAtt.textContent = g_pChar.m_nAttackSkill; // attack
		sklDef.textContent = g_pChar.m_nDefenseSkill; // defense
		sklStl.textContent = g_pChar.m_nStealthSkill; // stealth
		sklAna.textContent = g_pChar.m_nAnalysisSkill; // analysis
		sklPrg.textContent = g_pChar.m_nProgrammingSkill; // programming
		sklChp.textContent = g_pChar.m_nChipDesignSkill; // chip design
		sklUnused.textContent = g_pChar.m_nSkillPoints; // unused points

		// lifestyle
		txtStyle.textContent = g_pChar.GetLifestyleString(); // lifestyle
		txtCost.textContent = g_nLifestyleMonthlyCost[g_pChar.m_nLifestyle]; // rent
		let dueIn = (GetDays(g_pChar.m_nMonth,g_pChar.m_nYear) - g_pChar.m_nDayOfMonth);
		txtDue.textContent = (dueIn>1) ? (dueIn + " days") : "Tomorrow"; // due in
		if (g_pChar.m_nLifestyle !== MAX_LIFESTYLE)
			txtUpgr.textContent = g_nLifestyleMonthlyCost[g_pChar.m_nLifestyle+1] * LIFESTYLE_UPGRADE_FACTOR;
		else
			txtUpgr.textContent = "-";

		// disable/enable buttons
		if (g_pChar.m_bOnRun) {
			buttons[0].disabled = true;
			buttons[1].disabled = true;
			buttons[2].disabled = true;
			buttons[3].disabled = true;
			buttons[4].disabled = true;
			buttons[5].disabled = true;
			buttons[9].disabled = true;
		} else {
			buttons[0].disabled = (g_pChar.m_nAttackSkill > g_pChar.m_nSkillPoints);
			buttons[1].disabled = (g_pChar.m_nDefenseSkill > g_pChar.m_nSkillPoints);
			buttons[2].disabled = (g_pChar.m_nStealthSkill > g_pChar.m_nSkillPoints);
			buttons[3].disabled = (g_pChar.m_nAnalysisSkill > g_pChar.m_nSkillPoints);
			buttons[4].disabled = (g_pChar.m_nProgrammingSkill > g_pChar.m_nSkillPoints);
			buttons[5].disabled = (g_pChar.m_nChipDesignSkill > g_pChar.m_nSkillPoints);
			buttons[9].disabled = (g_pChar.m_nLifestyle===MAX_LIFESTYLE || g_pChar.m_nCredits < (g_nLifestyleMonthlyCost[g_pChar.m_nLifestyle+1] * LIFESTYLE_UPGRADE_FACTOR));
		}
	}

	function upgrade_attack() {
		g_pChar.m_nSkillPoints -= g_pChar.m_nAttackSkill;
		g_pChar.m_nAttackSkill++;
		initFunc();
	}
	function upgrade_defense() {
		g_pChar.m_nSkillPoints -= g_pChar.m_nDefenseSkill;
		g_pChar.m_nDefenseSkill++;
		initFunc();
	}
	function upgrade_stealth() {
		g_pChar.m_nSkillPoints -= g_pChar.m_nStealthSkill;
		g_pChar.m_nStealthSkill++;
		initFunc();
	}
	function upgrade_analysis() {
		g_pChar.m_nSkillPoints -= g_pChar.m_nAnalysisSkill;
		g_pChar.m_nAnalysisSkill++;
		initFunc();
	}
	function upgrade_programming() {
		g_pChar.m_nSkillPoints -= g_pChar.m_nProgrammingSkill;
		g_pChar.m_nProgrammingSkill++;
		initFunc();
	}
	function upgrade_chipdesign() {
		g_pChar.m_nSkillPoints -= g_pChar.m_nChipDesignSkill;
		g_pChar.m_nChipDesignSkill++;
		initFunc();
	}
	function upgrade_lifestyle() {
		g_pChar.m_nLifestyle++;
		g_pChar.m_nCredits -= (g_nLifestyleMonthlyCost[g_pChar.m_nLifestyle] * LIFESTYLE_UPGRADE_FACTOR);
		initFunc();

		Popup.alert("Lifestyle upgraded. New contracts and shop items are now available.");

		g_pChar.GenerateShopItems();
		g_pChar.ClearContracts();
		g_pChar.GenerateContracts();
	}
	function view_deck() {
		Popup.close();
		Popup.deckview();
	}
	function close() {
		Popup.close();
	}

}

