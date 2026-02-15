"use strict";

// popup_results.js

{
	let [obj,txtContract,txtResult,txtSummary,payMiss,payFiles,payTotal,txtRep,txtSkill,btnClose] = HTMLbuilder(
		["div", true, {style:{minWidth:"600px"}}, [
			["h2", {textContent:"Mission Results"}],
			["div", [
				["div", {style:{display:"grid",gridTemplateColumns:"auto 1fr",gridGap:"3px 1em"}}, [
					["div", {textContent:"Contract:"}],
					["div", true],
					["div", {textContent:"Result:"}],
					["div", true],
					["div", {textContent:"Task Summary:"}],
					["div", true, {style:{paddingLeft:"2em",gridColumn:"span 2"}}],
				]],
				["div", {style:{display:"grid",gridTemplateColumns:"auto auto 1fr auto 1fr",gridTemplateRows:"auto auto auto auto",gridGap:"3px .5em",gridAutoFlow:"column",paddingTop:"5em"}}, [
							["div", {textContent:"Mission Pay:"}],
							["div", {textContent:"File Values:"}],
							["div", {style:{padding:0,gridColumn:"span 2"}}, [["hr"]]],
							["td", {textContent:"Total Earned:"}],

							["div", true, {style:{textAlign:"right"}}],
							["div", true, {style:{textAlign:"right"}}],
							["div", true, {style:{textAlign:"right"}}],

							["div", {style:{gridRow:"span 4"}}],

							["div", {textContent:"Reputation: "}, [["span", true]]],
							["div", {textContent:"Skill Points Gained: "}, [["span", true]]],
				]],
				["div", {className:"btnGroup"}, [
					["button", true, {textContent:"OK"}],
				]],
			]],
		]],
	);



	Popup.onclick( btnClose, close );

	Popup.create("results", obj).onInit(initFunc).onKey({"Escape":close});


	function initFunc(dlgResult) {
		txtContract.textContent = dlgResult.m_contract;
		txtResult.textContent = dlgResult.m_result;
		txtSummary.textContent = dlgResult.m_summary;

		payMiss.textContent = dlgResult.m_pay;
		payFiles.textContent = dlgResult.m_files;
		payTotal.textContent = dlgResult.m_total;

		txtRep.textContent = dlgResult.m_rep;
		txtSkill.textContent = dlgResult.m_skill_pts;
	}

	function close() {
		Popup.close();
	}

}

