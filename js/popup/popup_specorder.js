"use strict";

// popup_specorder.js

{
	let [obj,txtCost,txtTime,btnOk,btnNo] = HTMLbuilder(
		["div", true, [
			["h2", {textContent:"Special Order"}],
			["div", [
				["div", {className:"flexH"}, [
					["div", {style:{margin:".5em"},textContent:"Type:\n"}, [
						["select"],
					]],
					["div", {style:{margin:".5em"},textContent:"Class:\n"}, [
						["select", {style:{minWidth:"150px"}}],
					]],
					["div", {style:{margin:".5em"},textContent:"Rating:\n"}, [
						["select"],
					]],
				]],
				["div", {style:{marginTop:".5em"}}, [
					["span", {textContent:"Cost:"}],
					["span", true],
				]],
				["div", {style:{marginTop:".5em"}}, [
					["span", {textContent:"Time:"}],
					["span", true],
				]],
				["div", {className:"btnGroup"}, [
					["button", true, {textContent:"Order"}],
					["button", true, {textContent:"Cancel"}],
				]],
			]],
		]],
	);

	Popup.onclick( btnOk, order );
	Popup.onclick( btnNo, close );

	let selects = [...obj.getElementsByTagName("select")];
	selects[0].onchange = FillInClassList;
	selects[1].onchange = FillInRatingList;
	selects[2].onchange = FillInMisc;

	Popup.create("specorder", obj).onInit(initFunc).onKey({"Escape":close});

	let l_type, l_class, l_rating;
	let l_nPrice, l_nTime;


	function initFunc() {
		selects[0].options.length = 0;
		selects[0].options[0] = new Option("Program", IT_SOFTWARE);
		selects[0].options[1] = new Option("Chip", IT_CHIP);
		selects[0].options[2] = new Option("Hardware", IT_HARDWARE);
		FillInClassList();
	}
	function FillInClassList() {
		selects[1].options.length = 0;
		l_type = +selects[0].value;

		switch (l_type) {
			case IT_SOFTWARE:
				for (let i=0; i<NUM_PROGRAMS; i++)
					if (i !== PROGRAM_CLIENT)
						selects[1].options[i] = new Option(GetProgramClassName(i), i);
				break;
			case IT_CHIP:
				for (let i=0; i<NUM_CHIPS; i++)
					selects[1].options[i] = new Option(GetChipName(i), i);
				break;
			case IT_HARDWARE:
				for (let i=0; i<NUM_HW; i++)
					selects[1].options[i] = new Option(GetHardwareName(i), i);
				break;
		}

		FillInRatingList();
	}
	function FillInRatingList() {
		l_class = +selects[1].value;
		let nMax;

		// Get the maximum rating
		if (l_type === IT_SOFTWARE || l_type === IT_CHIP)
			nMax = 6 + 2 * g_pChar.m_nLifestyle;
		else
			nMax = GetMaxHardwareRating(l_class);

		// Fill in the list box
		selects[2].options.length = 0;
		for (let i = 0; i < nMax; i++) {
			selects[2].options[i] = new Option(i+1, i+1);
		}

		// Update source and time
		FillInMisc();
	}
	function FillInMisc() {
		l_rating = +selects[2].value;

		// Get base price according to type
		if (l_type === IT_SOFTWARE)
			l_nPrice = GetSoftwarePrice(l_class, l_rating);
		else if (l_type === IT_CHIP)
			l_nPrice = GetChipPrice(l_class, l_rating);
		else // IT_HARDWARE
			l_nPrice = GetHardwarePrice(l_class, l_rating);

		// double it, because we are ordering
		l_nPrice *= 2;
		txtCost.textContent = l_nPrice+" cr";

		// If user doesn't have enough money, disable the OK button
		btnOk.disabled = ( l_nPrice > g_pChar.m_nCredits );

		// Time is dependant on price
		if (l_nPrice < 500)
			l_nTime = 2;
		else if (l_nPrice < 1000)
			l_nTime = 3;
		else if (l_nPrice < 5000)
			l_nTime = 4;
		else if (l_nPrice < 10000)
			l_nTime = 5;
		else if (l_nPrice < 50000)
			l_nTime = 6;
		else
			l_nTime = 7;

		// Software is quicker
		if (l_type === IT_SOFTWARE)
			l_nTime--;

		txtTime.textContent = l_nTime+" days";
	}

	function order() {
		// Make sure this is usable
		if (l_type === IT_SOFTWARE) {
			let bFound = false;
			g_pChar.m_olSoftware.forEach(pProgram => {
				if ( pProgram.m_nClass === l_class && pProgram.m_nRating === l_rating )
					bFound = true;
			});
			if (bFound) {
				Popup.alert("You already have a program of this rating.");
				return;
			}
		} else if (l_type === IT_CHIP) {
			if (g_pChar.m_nChip[l_class] >= l_rating) {
				Popup.alert("You already have this chip of equal or higher rating.");
				return;
			}
		} else { // IT_HARDWARE
			if (g_pChar.m_nHardware[l_class] >= l_rating) {
				Popup.alert("You already have this item of equal or higher rating.");
				return;
			}
		}

		// Set the order information
		g_pChar.m_nOrderItemType = l_type;
		g_pChar.m_nOrderItemClass = l_class;
		g_pChar.m_nOrderItemRating = l_rating;
		g_pChar.m_nOrderTimeLeft = l_nTime;

		// Subtract the money
		g_pChar.m_nCredits -= l_nPrice;

		// Close and show a confirmation message
		Popup.close();
		Popup.alert("Order has been placed.");
	}
	function close() {
		Popup.close();
	}

}

