"use strict";

// matrixView.js


// graphic elements of the matrix screen. Filled during screen creation
var MV = {
	l_cvClock : null,
	l_MessageView : null,
	l_abAlert : null,
	l_hbHealthBar : [], // 7 health bars
	l_nbNodeName : null,
	l_nbIceName : null,
	l_abActiveChar : null,
	l_abActiveNode : null,
	l_abActiveIce : null,
	l_idIcePic : null,
	l_MapView : null,
	l_NodeView : null,
	l_bmbSoftButton : [], // software buttons
	l_bmbButton : [], // matrix main buttons
	l_coverBio : null,
	l_coverTrace : null,
	l_tProgramList : null, // programs list

	SetCovers : null,
	UpdateTargetInfo : null,
	UpdateControls : null,
	UpdateNodeIcons : null,
	UpdateActiveBar : null,
	UpdateBar : null,
	DoQuery : null,
	SoftwareListUpdate : null,
	UpdateProgramRating : null,
	PlayGameSound : null,
};


MV.SetCovers = function() {
	if (g_pChar.m_nHardware[HW_BIO_MONITOR] === 0)
		MV.l_coverBio.style.visibility = "visible";
	else
		MV.l_coverBio.style.visibility = "hidden";
	if (g_pChar.m_nHardware[HW_TRACE_MONITOR] === 0)
		MV.l_coverTrace.style.visibility = "visible";
	else
		MV.l_coverTrace.style.visibility = "hidden";
}


// update state of matrix's main buttons
MV.UpdateControls = function() {
	// Look for hostile ICE and for ice guarding the exits
	let bHostileIce = false;
	let bQueried = false;
	let bIceGuarding = [false,false,false,false];
	let bGuardianIce = false;
	let bBlackIce = false;
	g_pChar.m_olCurrentIceList.forEach(pIce => {
		if (pIce.m_nState & STATE_MASK_HOSTILE)
			bHostileIce = true;

		if (pIce.HasQueried())
			bQueried = true;

		if (pIce.m_nType === ICE_GATEWAY && pIce.m_pHomeNode === pIce.m_pCurrentNode)
			bIceGuarding[pIce.m_nSubType] = true;
		else if (pIce.m_nType === ICE_GUARDIAN && pIce.m_pHomeNode === pIce.m_pCurrentNode)
			bGuardianIce = true;
		else if (pIce.m_nType === ICE_ATTACK || pIce.m_nType === ICE_TRACE)
			bBlackIce = true;
	});

	// Movement buttons
	[ [1,DIR_NORTH], [3,DIR_WEST], [5,DIR_EAST], [7,DIR_SOUTH] ].forEach(([btn,dir]) => {
		if ( g_pChar.m_pCurrentNode.m_pAdjNode[dir] === null )
			MV.l_bmbButton[btn].enable(false);
		else
			MV.l_bmbButton[btn].enable( bIceGuarding[dir] === false || (!bHostileIce && !bQueried) );
	});

	// Use default program buttons
	MV.l_bmbButton[0].enable( g_pChar.m_pDefAttackProgram !== null && (g_pChar.m_pTargettedIce !== null || g_pChar.m_pDefAttackProgram.m_nClass === PROGRAM_ATTACK_A) ); // attack
	MV.l_bmbButton[2].enable( g_pChar.FindProgram(PROGRAM_DECEIVE) !== null && g_pChar.m_pTargettedIce !== null ); // deceive
	MV.l_bmbButton[6].enable( g_pChar.FindProgram(PROGRAM_ANALYZE) !== null && g_pChar.m_pTargettedIce !== null ); // view ice
	MV.l_bmbButton[8].enable( (g_pChar.m_pCurrentNode.m_nType === NT_DS || g_pChar.m_pCurrentNode.m_nType === NT_IO) && g_pChar.FindProgram(PROGRAM_SCAN) !== null ); // scan

	// Software control buttons
	let pProgram = MV.l_tProgramList.getSelected();
	if (pProgram === null) {
		MV.l_bmbSoftButton[0].disable(); // run
		MV.l_bmbSoftButton[1].disable(); // set default
		MV.l_bmbSoftButton[3].disable(); // stop
		MV.l_bmbSoftButton[4].disable(); // unload
	} else {
		MV.l_bmbSoftButton[0].enable();
		MV.l_bmbSoftButton[1].enable(pProgram.m_nClass === PROGRAM_ATTACK || pProgram.m_nClass === PROGRAM_ATTACK_A || pProgram.m_nClass === PROGRAM_ATTACK_P || pProgram.m_nClass === PROGRAM_VIRUS);
		MV.l_bmbSoftButton[3].enable(pProgram === g_pChar.m_pActiveArmor || pProgram === g_pChar.m_pActiveHide || pProgram === g_pChar.m_pActiveShield || pProgram === g_pChar.m_pActiveReflect || pProgram === g_pChar.m_pActiveBoost || pProgram === g_pChar.m_pActiveScan);
		MV.l_bmbSoftButton[4].enable(pProgram.m_nLoadedRating !== 0);
	}

	// Node access buttons - No access allowed if hostile guardian or black ice present, or if player has been queried.
	if ( (bQueried || bHostileIce) && (bGuardianIce || bBlackIce) ) {
		MV.l_bmbButton[12].disable();
		MV.l_bmbButton[13].disable();
		MV.l_bmbButton[14].disable();
		MV.l_bmbButton[15].disable();
	} else {
		MV.l_bmbButton[12].enable(true, "ds"); // get file
		MV.l_bmbButton[13].enable(true, "ds"); // edit file
		MV.l_bmbButton[14].enable(true, "ds"); // erase file

		MV.l_bmbButton[12].enable(!g_pChar.m_pCurrentNode.m_bActivated, "io"); // use io
		MV.l_bmbButton[12].enable(g_pChar.m_pSystem.m_nAlert === ALERT_YELLOW || (g_pChar.m_pSystem.m_nAlert === ALERT_RED && !bGuardianIce), "sec"); // kill alarm
		MV.l_bmbButton[13].enable(g_pChar.m_bTraced, "sec"); // kill trace

		MV.l_bmbButton[12].enable(true, "cpu"); // get map
		MV.l_bmbButton[12].enable(true, "spu"); // get map
		MV.l_bmbButton[13].enable(!g_pChar.m_pSystem.m_nTurnsUntilCrash && !bGuardianIce, "cpu"); // crash
		MV.l_bmbButton[14].enable(g_pChar.m_pSystem.m_nTurnsUntilCrash !== 0, "cpu"); // kill shutdown
		MV.l_bmbButton[14].enable(g_pChar.m_pSystem.m_nTurnsUntilCrash !== 0, "spu"); // kill shutdown
		MV.l_bmbButton[15].enable(true, "cpu"); // backdoor

		MV.l_bmbButton[12].enable(g_pChar.m_pCurrentNode !== g_pChar.m_pSystem.m_pSystemPortalOut, "prt"); // enter portal
	}
}

// update health bars (and similar)
MV.UpdateBar = function(nBar) {
	if ( nBar === BAR_DECK || nBar === BAR_ALL )
		MV.l_hbHealthBar[BAR_DECK].set( g_pChar.m_nHealthDeck );

	if ( nBar === BAR_MENTAL || nBar === BAR_ALL )
		MV.l_hbHealthBar[BAR_MENTAL].set( g_pChar.m_nHealthMental );

	if ( nBar === BAR_LETHAL || nBar === BAR_ALL )
		MV.l_hbHealthBar[BAR_LETHAL].set( g_pChar.m_nHealthPhysical );

	if ( nBar === BAR_SHIELD || nBar === BAR_ALL ) {
		if (g_pChar.m_pActiveShield === null)
			MV.l_hbHealthBar[BAR_SHIELD].set( 0 );
		else
			MV.l_hbHealthBar[BAR_SHIELD].set( g_pChar.m_pActiveShield.m_nLoadedRating, g_pChar.m_pActiveShield.m_nRating );
	}

	if ( nBar === BAR_TRANSFER || nBar === BAR_ALL ) {
		if (g_pChar.m_pTransferFile === null && g_pChar.m_pTransferProgram === null)
			MV.l_hbHealthBar[BAR_TRANSFER].set( 0 );
		else
			MV.l_hbHealthBar[BAR_TRANSFER].set( g_pChar.m_nTransferTurnsLeft, g_pChar.m_nTransferInitialTime );
	}

	if ( nBar === BAR_TRACE || nBar === BAR_ALL ) {
		if (g_pChar.m_pTraceIce === null)
			MV.l_hbHealthBar[BAR_TRACE].set( 0 );
		else
			MV.l_hbHealthBar[BAR_TRACE].set( g_pChar.m_nTraceTurnsLeft, g_pChar.m_nTraceInitialTime );
	}

	if ( nBar === BAR_ICE || nBar === BAR_ALL ) {
		if (g_pChar.m_pTargettedIce === null)
			MV.l_hbHealthBar[BAR_ICE].set( 0 );
		else
			MV.l_hbHealthBar[BAR_ICE].set( g_pChar.m_pTargettedIce.m_nHealth );
	}
}

// update active programs bar
MV.UpdateActiveBar = function() {
	MV.l_abActiveChar.add(PROGRAM_ARMOR, g_pChar.m_pActiveArmor !== null);
	MV.l_abActiveChar.add(PROGRAM_SHIELD, g_pChar.m_pActiveShield !== null);
	MV.l_abActiveChar.add(PROGRAM_HIDE, g_pChar.m_pActiveHide !== null);
	MV.l_abActiveChar.add(PROGRAM_REFLECT, g_pChar.m_pActiveReflect !== null);

	// Boost
	if (g_pChar.m_pActiveBoost === null)
		MV.l_abActiveChar.remove(PROGRAM_ATTACK_BOOST);
	else
		MV.l_abActiveChar.add(g_pChar.m_pActiveBoost.m_nClass);
}

MV.UpdateNodeIcons = function() {
	// Silence
	MV.l_abActiveNode.add(PROGRAM_SILENCE, g_pChar.m_pCurrentNode.m_nActiveSilenceLevel > 0);

	// Smoke
	MV.l_abActiveNode.add(PROGRAM_SMOKE, g_pChar.m_pCurrentNode.m_nActiveSmokeLevel > 0);

	// Scan/Eval
	if (g_pChar.m_pActiveScan === null)
		MV.l_abActiveNode.remove(PROGRAM_SCAN);
	else
		MV.l_abActiveNode.add(g_pChar.m_pActiveScan.m_nClass);

	// Special
	MV.l_abActiveNode.add(PROGRAM_CLIENT, g_pChar.m_nClientProgramStatus > 0);
}

MV.UpdateTargetInfo = function() {
	if (g_pChar.m_pTargettedIce !== null) {
		// Show the name
		MV.l_nbIceName.set(g_pChar.m_pTargettedIce.m_szName);

		// Show picture
		if (g_pChar.m_pTargettedIce.m_nState & STATE_MASK_HOSTILE)
			MV.l_idIcePic.setColor(RED);
		else if (g_pChar.m_pTargettedIce.HasQueried())
			MV.l_idIcePic.setColor(YELLOW);
		else
			MV.l_idIcePic.setColor(GREEN);
		MV.l_idIcePic.setImage(g_pChar.m_pTargettedIce.m_nImage);

		MV.l_abActiveIce.add(PROGRAM_SLOW, g_pChar.m_pTargettedIce.m_nSlowLevel);
		MV.l_abActiveIce.add(PROGRAM_VIRUS, g_pChar.m_pTargettedIce.m_nVirusLevel);
		MV.l_abActiveIce.add(PROGRAM_CONFUSE, g_pChar.m_pTargettedIce.m_nConfusionLevel);
		MV.l_abActiveIce.add(PROGRAM_WEAKEN, g_pChar.m_pTargettedIce.m_nWeakenLevel);
		MV.l_abActiveIce.add(PROGRAM_ANALYZE, g_pChar.m_pTargettedIce.m_nAnalyzed);
	} else {
		MV.l_abActiveIce.remove(PROGRAM_SLOW);
		MV.l_abActiveIce.remove(PROGRAM_VIRUS);
		MV.l_abActiveIce.remove(PROGRAM_CONFUSE);
		MV.l_abActiveIce.remove(PROGRAM_WEAKEN);
		MV.l_abActiveIce.remove(PROGRAM_ANALYZE);
		MV.l_nbIceName.set("");
		MV.l_idIcePic.setImage(-1);
		MV.l_idIcePic.setColor(BLUE);
	}

	// Show health bar
	MV.UpdateBar(BAR_ICE);

	// Update the buttons
	MV.UpdateControls();
}

MV.DoQuery = function(pIce) {
	// Send a message
	MV.l_MessageView.AddMessage(pIce.m_szName+" has queried you.", RED);

	// Show the graphic
	MV.l_NodeView.DrawQuery(pIce);
}

MV.SoftwareListUpdate = function() {
	// set up the loaded programs' list
	Anim.add(() => {
		MV.l_tProgramList.setContents( g_pChar.m_olSoftware.filter(p => p.m_nLoadedRating > 0), false );
	});

	MV.UpdateControls();
}

MV.UpdateProgramRating = function() {
	MV.l_tProgramList.redraw();
}

MV.UpdateNodeAccessButtons = function() {
	let mode = null;
	switch (g_pChar.m_pCurrentNode.m_nType) {
		case NT_CPU:
			mode = "cpu";
			break;
		case NT_SPU:
			mode = "spu";
			break;
		case NT_DS:
			mode = "ds";
			break;
		case NT_IO:
			mode = "io";
			break;
		case NT_PORTAL_IN:
		case NT_PORTAL_OUT:
			mode = "prt";
			break;
		case NT_COP:
			if (g_pChar.m_pCurrentNode.m_nSubType === NST_COP_SECURITY) {
				// only show controls if node's subtype is known
				if ( g_pChar.m_pCurrentNode.m_nSpecialImage === NSI_COP_SECURITY )
					mode = "sec";
			}
			break;
	}
	MatrixButton.setMode(mode);
	tooltip.redraw();
}

MV.PlayGameSound = function(nSound) {
	Anim.add(() => {
		PlayGameSound(nSound);
	});
}

