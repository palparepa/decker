"use strict";

// popup_shopview.js

{
	let [obj,h2,tList,curMoney,btnBuy,btnSpec,btnNo] = HTMLbuilder(
		["div", true, [
			["h2", true],
			["div", [
				["div", {textContent:"Items for Sale"}],
				["div", true, {className:"tableList"}],
				["div", {style:{marginTop:".5em"},textContent:"Credits: "}, [
					["span", true],
				]],
				["div", {className:"btnGroup"}, [
					["button", true, {textContent:"Purchase"}],
					["button", true, {textContent:"Special Order"}],
					["button", true, {textContent:"Close"}],
				]],
			]],
		]],
	);

	// Shop names
	const g_szShopName = [
		"Thrifty Electronics",		// LS_STREET
		"The Little Warez Shop",	// LS_LOW
		"The Matrix Emporium",		// LS_MED
		"Hacker's Haven",			// LS_HIGH
		"Nullspace",				// LS_ELITE
	];

	tList = new tableList( tList, 200, "shoplist" );
	tList.onClick = onClick;
	tList.setColumns([
		[ null,      pItem => pItem.m_nType ],
		[ "Item",    pItem => pItem.m_szText ],
		[ "Cost",    pItem => pItem.m_nPrice + "cr" ],
		[ "Current", pItem => g_pChar.GetCurrentItemLevel(pItem.m_nType, pItem.m_nSubType) || "-" ], // rating
	]);


	Popup.onclick( btnBuy, purchase );
	Popup.onclick( btnSpec, specialOrder );
	Popup.onclick( btnNo, close );

	Popup.create("shopview", obj).onInit(initFunc0).onKey({"Escape":close}).onKey(tList.keyBindings());


	function onClick(p) {
		btnBuy.disabled = (p===null);
	}
	function initFunc0() {
		h2.textContent = g_szShopName[g_pChar.m_nLifestyle];
		tList.clear();
		initFunc();
	}
	function initFunc() {
		curMoney.textContent = g_pChar.m_nCredits;
		btnBuy.disabled = true;

		// set up the shop list
		tList.setContents(g_pChar.m_olShopList);
	}

	function purchase() {
		let pItem = tList.getSelected();

		// See if we have enough money
		if (g_pChar.m_nCredits < pItem.m_nPrice) {
			Popup.alert("You cannot afford this.");
			return;
		}

		// Process depending on type
		switch (pItem.m_nType) {
			case IT_SOFTWARE:
				// Look for program of equivalent level or greater
				let bFound = null;
				g_pChar.m_olSoftware.forEach(pProgram => {
					if (pProgram.m_nClass === pItem.m_nSubType) {
						if (pProgram.m_nRating === pItem.m_nRating) {
							bFound = false;
						} else if (pProgram.m_nRating > pItem.m_nRating) {
							if (bFound === null)
								bFound = true;
						}
					}
				});

				if (bFound === false) {
					Popup.alert("You already own this type of program");
					return;
				}
				if (bFound === true)
					Popup.confirm("You already own a stronger version of this program. Do you still wish to buy it?").onYes(soft_purchase);
				else
					soft_purchase();

				function soft_purchase() {
					// Get the money
					g_pChar.m_nCredits -= pItem.m_nPrice;

					// Buy the program
					let pProgram = Program.create(pItem.m_nSubType, pItem.m_nRating);

					// Add it to the user's software list (sorted)
					let i;
					for (i=0; i<g_pChar.m_olSoftware.length; i++) {
						let pListProgram = g_pChar.m_olSoftware[i];
						if (pListProgram.m_nClass > pProgram.m_nClass) break;
						if (pListProgram.m_nClass === pProgram.m_nClass && pListProgram.m_nRating < pProgram.m_nRating) break;
					}
					g_pChar.m_olSoftware.splice(i,0,pProgram);

					Popup.alert("Program purchased.");
					initFunc();
				}
				break;

			case IT_HARDWARE:
				// Look for hardware of equivalent level or greater
				if (g_pChar.m_nHardware[pItem.m_nSubType] >= pItem.m_nRating) {
					Popup.alert("You already own this type of hardware.");
					return;
				}

				// Check for chip burner and chips active
				if ( pItem.m_nSubType === HW_CHIP_BURNER && g_pChar.m_pChipBurning !== null )
					Popup.confirm("Your currently have chips cooking. If you upgrade, these will be destroyed. Continue?").onYes(hard_purchase);
				else
					hard_purchase();

				function hard_purchase() {
					if ( pItem.m_nSubType === HW_CHIP_BURNER )
						g_pChar.m_pChipBurning = null;

					// Check for refund
					if (g_pChar.m_nHardware[pItem.m_nSubType] !== 0) {
						let iRefund = Math.floor( GetHardwarePrice(pItem.m_nSubType,g_pChar.m_nHardware[pItem.m_nSubType]) / 2 );
						Popup.alert("Hardware purchased. You sold your old hardware for "+iRefund+"cr.");
						g_pChar.m_nCredits += iRefund;
					} else {
						Popup.alert("Hardware purchased.");
					}

					// Set the hardware item
					g_pChar.m_nHardware[pItem.m_nSubType] = pItem.m_nRating;

					// Get the money
					g_pChar.m_nCredits -= pItem.m_nPrice;

					// Remove the item
					g_pChar.m_olShopList.remove(pItem);

					initFunc();
				}
				break;

			case IT_CHIP:
				// Look for hardware of equivalent level or greater
				if (g_pChar.m_nChip[pItem.m_nSubType] >= pItem.m_nRating) {
					Popup.alert("You already own a chip of this rating or higher.");
					return;
				}

				Popup.alert("Chip purchased.");

				// Save the chip
				g_pChar.m_nChip[pItem.m_nSubType] = pItem.m_nRating;

				// Get the money
				g_pChar.m_nCredits -= pItem.m_nPrice;

				// Remove the item
				g_pChar.m_olShopList.remove(pItem);
				break;
		}

		initFunc();
	}
	function specialOrder() {
		// Is an order in progress
		if (g_pChar.m_nOrderItemType !== -1) {
			Popup.alert("Your order will arrive in "+g_pChar.m_nOrderTimeLeft+" days.");
		} else {
			Popup.specorder();
		}
	}
	function close() {
		Popup.close();
	}

}

