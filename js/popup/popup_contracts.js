"use strict";

// popup_contracts.js

{
	let [obj,tList,btnView,btnAccept,btnClose] = HTMLbuilder(
		["div", true, [
			["h2", {textContent:"Available Contracts"}],
			["div", {className:"flexV"}, [
				["div", true, {className:"tableList"}],
				["div", {className:"btnGroup"}, [
					["button", true, {textContent:"View"}],
					["button", true, {textContent:"Accept"}],
					["button", true, {textContent:"Close"}],
				]],
			]],
		]],
	);

	tList = new tableList( tList, 200, "contractlist" );
	tList.onClick = onClick;
	tList.onDblClick = view;
	tList.setColumns([
		[ "Type",       pContract => pContract.GetTypeText() ],
		[ "Difficulty", pContract => (pContract.m_nDifficulty*5) + "%" ],
		[ "Target",     pContract => pContract.m_szSystemName+" ("+pContract.m_nSystemSize+")" ],
		[ "Deadline",   pContract => pContract.m_nDaysLeft + " days" ],
		[ "Pay",        pContract => pContract.m_nPay + "cr" ],
	]);

	Popup.onclick( btnView, view );
	Popup.onclick( btnAccept, accept );
	Popup.onclick( btnClose, close );

	Popup.create("contracts", obj).onInit(initFunc).onKey({"Escape":close}).onKey(tList.keyBindings());

	function onClick(p) {
		btnView.disabled = (p===null);
		btnAccept.disabled = (p===null);
	}
	function initFunc() {
		// set up the contract list
		tList.clear();
		tList.setContents(g_pChar.m_olContracts);
		// disable View & Accept button
		btnView.disabled = true;
		btnAccept.disabled = true;
	}

	function view() {
		let theContract = tList.getSelected();
		if (!theContract) return;

		Popup.contract(theContract).onYes(() => {
			accept();
		});
	}

	function accept() {
		let theContract = tList.getSelected();
		if (!theContract) return;

		// User has accepted contract
		g_pChar.m_pCurrentContract = theContract;
		g_pChar.m_olContracts.remove(theContract); // remove contract from list

		// If this is a Run Program contract, add the program to the user's deck
		if (theContract.m_nType === CONT_RUN_PROGRAM) {
			// Add the program to run
			let nRating = Math.ceil( (theContract.m_nCorporation+1) / 5 );
			let pProgram = Program.create(PROGRAM_CLIENT, nRating);
			g_pChar.m_olSoftware.push(pProgram);
		}

		Popup.close();
	}

	function close() {
		Popup.close();
	}

}

