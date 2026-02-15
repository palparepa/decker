"use strict";

// popup_contract.js

// shows a single contract. If none provided, shows currently accepted contract

{
	let [obj,txtType,txtTarget,txtDiff,txtPay,txtDays,txtDescr,txtStatus,txtResult,btnOk,btnNo] = HTMLbuilder(
		["div", true, [
			["h2", {textContent:"Contract Information"}],
			["div", [
				["div", {style:{display:"grid",gridTemplateColumns:"auto 1fr",gridGap:"3px"}}, [
					["div", {textContent:"Type:",style:{width:"1px"}}],
					["div", true],
					["div", {textContent:"Target:"}],
					["div", true],
					["div", {textContent:"Difficulty:"}],
					["div", true],
					["div", {textContent:"Pay:"}],
					["div", true],
					["div", {textContent:"Deadline:"}],
					["div", true],
					["div", {textContent:"Description:",style:{gridColumn:"span 2"}}],
					["div", true, {style:{paddingLeft:"2em",paddingBottom:"3em",maxWidth:"400px",whiteSpace:"pre-wrap",gridColumn:"span 2"}}],
					["div", true, {style:{gridColumn:"span 2"}}],
					["div", true, {style:{paddingLeft:"2em",maxWidth:"400px",whiteSpace:"pre-wrap",gridColumn:"span 2"}}],
				]],
				["div", {className:"btnGroup"}, [
					["button", true],
					["button", true, {textContent:"Close"}],
				]],
			]],
		]],
	);

	Popup.onclick( btnOk, accept );
	Popup.onclick( btnNo, close );

	Popup.create("contract", obj).onInit(initFunc).onKey({"Escape":close});


	function initFunc(pContract) {
		if (!pContract) {
			pContract = g_pChar.m_pCurrentContract;
			btnOk.textContent = "Accepted";
			btnOk.disabled = true;
		} else {
			btnOk.textContent = "Accept";
			btnOk.disabled = false;
		}

		txtType.textContent = pContract.GetTypeText();
		txtTarget.textContent = pContract.m_szSystemName + " ("+pContract.m_nSystemSize+")";
		txtDiff.textContent = (pContract.m_nDifficulty * 5) + "%";
		txtPay.textContent = pContract.m_nPay + "cr";
		txtDays.textContent = pContract.m_nDaysLeft + " days";
		txtDescr.textContent = pContract.GetDescriptiveText();

		if (g_pChar.m_bOnRun) {
			let [szTmp1, szTmp2] = GetContractStatus(true, false);
			txtStatus.textContent = "Status: "+szTmp1;
			txtResult.textContent = szTmp2;
		} else {
			// Hide status
			txtStatus.textContent = "";
			txtResult.textContent = "";
		}
	}

	function accept() {
		Popup.close(true);
	}
	function close() {
		Popup.close();
	}

}

