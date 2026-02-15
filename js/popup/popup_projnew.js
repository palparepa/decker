"use strict";

// popup_projnew.js

{
	let [obj,txtSkill,txtSource,txtTime,btnOk,btnNo] = HTMLbuilder(
		["div", true, [
			["h2", {textContent:"New Project"}],
			["div", [
				["div", {style:{display:"grid",gridTemplateColumns:"auto 1fr",gridGap:".5em",alignItems:"center"}}, [
					["div", {textContent:"Project Type:"}],
					["select"],
					["div", {textContent:"Skill:"}],
					["div", true],
					["div"],
					["div"],
					["div", {textContent:"Class:"}],
					["select"],
					["div", {textContent:"Source Available:"}],
					["div", true],
					["div"],
					["div"],
					["div", {textContent:"Rating:"}],
					["select"],
					["div", {textContent:"Estimated Time:"}],
					["div", true],
				]],
				["div", {className:"btnGroup"}, [
					["button", true, {textContent:"Start"}],
					["button", true, {textContent:"Cancel"}],
				]],
			]],
		]],
	);

	Popup.onclick( btnOk, start );
	Popup.onclick( btnNo, close );

	let selects = obj.getElementsByTagName("select");
	selects[0].onchange = FillInClassList;
	selects[1].onchange = FillInRatingList;
	selects[2].onchange = FillInMisc;

	Popup.create("projnew", obj).onInit(initFunc).onKey({"Escape":close});

	let l_type, l_class, l_rating;
	let l_nMaxRating, l_nSkill, l_nBaseTime;


	function initFunc() {
		selects[0].options.length = 0;
		selects[0].options[0] = new Option("Program", IT_SOFTWARE);
		selects[0].options[1] = new Option("Chip", IT_CHIP);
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
		}

		FillInRatingList();
	}
	function FillInRatingList() {
		l_class = +selects[1].value;

		// Find the maximum source level
		l_nMaxRating = 0;
		g_pChar.m_olSourceCode.forEach(pSource => {
			if ( pSource.m_nType === l_type && pSource.m_nClass === l_class )
				if (pSource.m_nRating > l_nMaxRating)
					l_nMaxRating = pSource.m_nRating;
		});

		// Fill in the source available
		txtSource.textContent = l_nMaxRating;

		// Fill in the list box
		selects[2].options.length = 0;

		if (l_type === IT_SOFTWARE)
			l_nSkill = g_pChar.m_nProgrammingSkill;
		else
			l_nSkill = g_pChar.m_nChipDesignSkill;
		txtSkill.textContent = l_nSkill;

		for (let i = 0; i < l_nSkill; i++)
			selects[2].options[i] = new Option(i+1, i+1);

		// Select an initial rating of the highest level
		selects[2].value = l_nSkill;

		// Update source and time
		FillInMisc();
	}
	function FillInMisc() {
		l_rating = +selects[2].value;

		// Get the complexity
		let nComplexity;
		if (l_type === IT_SOFTWARE)
			nComplexity = GetProgramComplexity(l_class); // Get time to write program
		else
			nComplexity = GetChipComplexity(l_class); // Get time to design chip

		// Get the estimated time
		let nNewTime;
		let nOldTime;
		let nRating = l_rating;
		if (nRating > l_nMaxRating) {
			// Doing an upgrade - use difference
			nNewTime = nComplexity * nRating * nRating;
			nOldTime = nComplexity * l_nMaxRating * l_nMaxRating;
			l_nBaseTime = nNewTime - nOldTime;
		} else {
			// Doing a downgrade - use lowest that is higher than desired
			let nBestFit = l_nMaxRating;
			g_pChar.m_olSourceCode.forEach(pSource => {
				// Find program/chip of the same type
				if ( pSource.m_nType === l_type && pSource.m_nClass === l_class )
					if ( pSource.m_nRating >= nRating && pSource.m_nRating < l_nMaxRating )
						nBestFit = pSource.m_nRating;
			});

			// Use difference of ratings for complexity time calculation
			l_nBaseTime = nComplexity * (nBestFit - nRating);

			// Set minimum time to 1
			if (l_nBaseTime <= 0)
				l_nBaseTime = 1;
		}

		// Base time is now computed. Divide base time by skill (including design assistant)
		let nSkill = l_nSkill * (1 + g_pChar.m_nHardware[HW_DESIGN_ASSIST]);
		txtTime.textContent = Math.ceil(l_nBaseTime / nSkill);
	}

	function start() {
		// If another project is active, confirm its cancellation
		if (g_pChar.m_nProjectType !== -1)
			Popup.confirm("You already have a project. Do you wish to cancel it to start this one?").onYes(doStart);
		else
			doStart();
	}
	function doStart() {
		// Start the new project
		g_pChar.m_nProjectType = l_type;
		g_pChar.m_nProjectClass = l_class;
		g_pChar.m_nProjectRating = l_rating;
		g_pChar.m_nProjectInitialTime = l_nBaseTime;
		g_pChar.m_nProjectTimeLeft = l_nBaseTime;

		Popup.close(true);
	}

	function close() {
		Popup.close();
	}

}

