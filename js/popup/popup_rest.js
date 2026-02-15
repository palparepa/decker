"use strict";

// popup_rest.js

{
	function getHealHtml(title, withCost) {
		let R = [
			["tr", [
				["td", {colSpan:2}, [
					["div", {className:"restPerc",textContent:title}],
				]],
				["td", {rowSpan:3}, [
					["button", true, {textContent:"Go",style:{marginLeft:"1em",width:"40px"}}],
				]],
			]],
			["tr", [
				["td", {textContent:"Days:"}],
				["td", [
					["span"]
				]],
			]],
			["tr", [
				["td", {textContent:withCost?"Cost:":"\xa0"}], // nbsp
				["td", withCost?[["span"]]:[]],
			]],
		];
		return R;
	}

	let [obj,txtInfo,btnHome1,btnHomeA,btnHosp1,btnHospA,btnWaitD,btnWaitW,btnClose] = HTMLbuilder(
		["div", true, [
			["h2", {textContent:"Rest & Recuperate"}],
			["div", [
				["div", {style:{display:"grid",gridTemplateColumns:"auto 1fr",gridColumnGap:".5em"}}, [
					["div", {textContent:"Date:\nHealth:\nMoney:"}],
					["div", true],
				]],
				["div", {className:"flexH",style:{marginTop:".5em"}}, [
					["fieldset", [
						["legend", {textContent:"Home"}],
						["table", {style:{borderSpacing:0,borderCollapse:"collapse"}}, [
							...getHealHtml("Heal 5%", false),
							["tr", [
								["td", {style:{height:"1em"}}],
							]],
							...getHealHtml("Heal 100%", false),
						]],
					]],
					["fieldset", [
						["legend", {textContent:"Hospital"}],
						["table", {style:{borderSpacing:0,borderCollapse:"collapse"}}, [
							...getHealHtml("Heal 5%", true),
							["tr", [
								["td", {style:{height:"1em"}}],
							]],
							...getHealHtml("Heal 100%", true),
						]],
					]],
				]],
				["fieldset", [
					["legend", {textContent:"Rest Without Healing"}],
					["button", true, {textContent:"Wait 1 Day",style:{display:"block",marginBottom:"3px"}}],
					["button", true, {textContent:"Wait Week"}],
				]],
				["div", {className:"btnGroup"}, [
					["button", true, {textContent:"OK"}],
				]],
			]],
		]],
	);

	let spans = [...obj.getElementsByTagName("span")];
	Popup.onclick( btnHome1, home_one );
	Popup.onclick( btnHomeA, home_all );
	Popup.onclick( btnHosp1, hosp_one );
	Popup.onclick( btnHospA, hosp_all );
	Popup.onclick( btnWaitD, wait_day );
	Popup.onclick( btnWaitW, wait_week );
	Popup.onclick( btnClose, close );

	Popup.create("rest", obj).onInit(initFunc).onKey({"Escape":close});


	let l_nBaseTime, l_nFullTime, l_nBaseHospCost, l_nFullHospCost;

	function initFunc() {
		// Put basic stuff
		let szTxt = "";
		szTxt += g_szMonthNames[g_pChar.m_nMonth]+" "+(g_pChar.m_nDayOfMonth+1)+", "+g_pChar.m_nYear;
		szTxt += "\n";
		szTxt += (g_pChar.m_nHealthPhysical * HEALTH_INCREMENT) + "%";
		szTxt += "\n";
		szTxt += g_pChar.m_nCredits;
		txtInfo.textContent = szTxt;

		// Calculate the healing times and costs
		let nDamage = MAX_HEALTH - g_pChar.m_nHealthPhysical;
		l_nBaseTime = nDamage;
		l_nFullTime = Math.floor((nDamage * (nDamage + 2))/3); // not exact, since it includes a "discount"
		l_nBaseHospCost = 100 * l_nBaseTime;
		l_nFullHospCost = 100 * l_nFullTime;

		spans[0].textContent = l_nBaseTime;
		spans[1].textContent = l_nFullTime;
		spans[2].textContent = Math.ceil(l_nBaseTime/2); // hospital time
		spans[3].textContent = l_nBaseHospCost; // hospital cost
		spans[4].textContent = Math.ceil(l_nFullTime/2); // full hospital time
		spans[5].textContent = l_nFullHospCost; // full hospital cost

		// Enable/disable controls
		btnHome1.disabled = (nDamage === 0); // home heal
		btnHomeA.disabled = (nDamage === 0); // home heal all
		btnHosp1.disabled = ((nDamage === 0) || (g_pChar.m_nCredits < l_nBaseHospCost)); // hospital heal
		btnHospA.disabled = ((nDamage === 0) || (g_pChar.m_nCredits < l_nFullHospCost)); // hospital heal all
	}

	function close() {
		Popup.close();
	}

	function home_one() {
		g_pChar.PassTime(l_nBaseTime, () => {
			g_pChar.m_nHealthPhysical++;
			initFunc();
		});
	}
	function home_all() {
		g_pChar.PassTime(l_nFullTime, () => {
			g_pChar.m_nHealthPhysical = MAX_HEALTH;
			initFunc();
		});
	}
	function hosp_one() {
		g_pChar.PassTime(Math.ceil(l_nBaseTime/2), () => {
			g_pChar.m_nHealthPhysical++;
			g_pChar.m_nCredits -= l_nBaseHospCost;
			initFunc();
		});
	}
	function hosp_all() {
		g_pChar.PassTime(Math.ceil(l_nFullTime/2), () => {
			g_pChar.m_nHealthPhysical = MAX_HEALTH;
			g_pChar.m_nCredits -= l_nFullHospCost;
			initFunc();
		});
	}
	function wait_day() {
		g_pChar.PassTime(1, () => {
			initFunc();
		});
	}
	function wait_week() {
		let nTime = (7 - g_pChar.m_nDayOfWeek);
		g_pChar.PassTime(nTime, () => {
			initFunc();
		});
	}

}

