"use strict";

// popup_homeview.js

{
	let [obj] = HTMLbuilder(
		["div", true, {id:"popup_homeview"}, [
			["h2", {textContent:"Decker @ Home"}],
			["div", {style:{background:"#33f",color:"white"}}, [
				["li", [
					["button", {style:{backgroundPositionX:"0"}}],
					["span", {textContent:"View Character"}],
				]],
				["li", [
					["button", {style:{backgroundPositionX:"-24px"}}],
					["span", {textContent:"View Cyberdeck"}],
				]],
				["li", [
					["button", {style:{backgroundPositionX:"-48px"}}],
					["span", {textContent:"View Contracts"}],
				]],
				["li", [
					["button", {style:{backgroundPositionX:"-72px"}}],
					["span", {textContent:"Buy Hardware/Software"}],
				]],
				["li", [
					["button", {style:{backgroundPositionX:"-96px"}}],
					["span", {textContent:"Projects"}],
				]],
				["li", [
					["button", {style:{backgroundPositionX:"-120px"}}],
					["span", {textContent:"Rest and Recuperate"}],
				]],
				["li", [
					["button", {style:{backgroundPositionX:"-144px"}}],
					["span", {textContent:"Enter the Matrix"}],
				]],
				["li", [
					["button", {style:{backgroundPositionX:"-168px"}}],
					["span", {textContent:"Game Options"}],
				]],
			]],
		]],
	);


	let buttons = [...obj.getElementsByTagName("button")];
	Popup.onclick( buttons[0], view_char );
	Popup.onclick( buttons[1], view_deck );
	Popup.onclick( buttons[2], view_contract );
	Popup.onclick( buttons[3], view_shop );
	Popup.onclick( buttons[4], view_project );
	Popup.onclick( buttons[5], view_rest );
	Popup.onclick( buttons[6], view_matrix );
	Popup.onclick( buttons[7], view_options );

	Popup.create("homeview", obj);


	function view_char() {
		Popup.charview();
	}
	function view_deck() {
		Popup.deckview();
	}
	function view_contract() {
		if (g_pChar.m_pCurrentContract !== null) {
			// Contract selected
			Popup.contract();
		} else {
			// No contract selected
			Popup.contracts();
		}
	}
	function view_shop() {
		Popup.shopview();
	}
	function view_project() {
		Popup.projects();
	}
	function view_rest() {
		Popup.rest();
	}
	function view_options() {
		Popup.options();
	}

	function view_matrix() {
		// Make sure we have a contract
		if (g_pChar.m_pCurrentContract === null) {
			Popup.alert("No contract has been accepted.");
			return;
		}

		// Generate the system for this contract
		g_pChar.m_pSystem = new System();
		g_pChar.m_pSystem.Generate(g_pChar.m_pCurrentContract.m_nCorporation, g_pChar.m_pCurrentContract.m_nSystemSize, 0);

		// Reset some run-time data
		g_pChar.m_dwRunFlags = 0;
		g_pChar.m_nHealthMental = MAX_HEALTH;
		g_pChar.m_nHealthDeck = MAX_HEALTH;
		g_pChar.m_pTraceIce = null;
		g_pChar.m_nTraceInitialTime = 0;
		g_pChar.m_nTraceTurnsLeft = 0;
		g_pChar.m_pTargettedIce = null;
		g_pChar.m_pTraceIce = null;
		g_pChar.m_bTraced = false;
		g_pChar.m_pTransferProgram = null;
		g_pChar.m_pTransferFile = null;
		g_pChar.m_pActiveScan = null;
		g_pChar.m_pActiveBoost = null;
		g_pChar.m_nRunTime = 0;
		g_pChar.m_nDecoyCount = 0;
		g_pChar.m_nDamageMental = 0;
		g_pChar.m_nDamageDeck = 0;

		// Verify that the default attack program is loaded FIXME: how could this happen? And what if we end up overloaded?
		if (g_pChar.m_pDefAttackProgram !== null) {
			if ( !g_pChar.m_pDefAttackProgram.m_bLoadByDefault )
				console.warn("Default attack program not loaded. Loading");
			g_pChar.m_pDefAttackProgram.m_bLoadByDefault = true;
		}

		// Load the default programs
		g_pChar.calcCurrentLoad();

		// Set the active programs
		g_pChar.m_pActiveArmor   = g_pChar.m_pDefArmorProgram;
		g_pChar.m_pActiveShield  = g_pChar.m_pDefShieldProgram;
		g_pChar.m_pActiveHide    = g_pChar.m_pDefHideProgram;
		g_pChar.m_pActiveReflect = g_pChar.m_pDefReflectProgram;

		// Get the entry node
		let pEntryNode = g_pChar.m_pSystem.m_pSystemPortalOut;
		if (!g_pChar.m_bBackdoor[g_pChar.m_pCurrentContract.m_nCorporation]) {
			PlayGameSound(SOUND_ENTERMATRIX);
			view_matrix_2(pEntryNode);
			return;
		}

		Popup.confirm("You have a backdoor to this system. Use it?").then(R => {
			if (R) pEntryNode = g_pChar.m_pSystem.m_pSystemCPU;
			PlayGameSound(SOUND_ENTERMATRIX);
			view_matrix_2(pEntryNode);
		});
	}
	function view_matrix_2(pEntryNode) {
		// Set current node so map view won't crash
		g_pChar.m_pCurrentNode = pEntryNode;

		// Put the user in the matrix
		g_pChar.m_bOnRun = true;

		// Close this window and show the matrix's
		Popup.close();
		Popup.matrix(pEntryNode);
	}

}

