"use strict";

// game_actions.js


function OnMapZoom() {
	MV.l_MapView.DoZoom();
}



function OnNextTarget(backwards) {
	// if no ice present, do nothing
	if (!g_pChar.m_olCurrentIceList.length) return;

	// get current ice index
	let i = g_pChar.m_olCurrentIceList.indexOf(g_pChar.m_pTargettedIce);

	// move the index, careful to not go off the list
	if (backwards) {
		i -= 1;
		if (i < 0) i = g_pChar.m_olCurrentIceList.length-1;
	} else {
		i += 1;
		if (i >= g_pChar.m_olCurrentIceList.length) i = 0;
	}

	// set it
	g_pChar.m_pTargettedIce = g_pChar.m_olCurrentIceList[i];

	MV.l_NodeView.Retarget();
	MV.UpdateTargetInfo();
	Anim.run();
}



function OnRunProgram() {
	let pProgram = MV.l_tProgramList.getSelected();
	if (!pProgram) return;
	DoRunProgram(pProgram);
}
function OnSetDefProgram() {
	// Get the selected program
	let pProgram = MV.l_tProgramList.getSelected();
	if (pProgram === null) return;

	// Set the new program as the default
	g_pChar.m_pDefAttackProgram = pProgram;

	// Change the image
	MV.l_tProgramList.redraw();

	MV.UpdateControls();
	Anim.run();
}
function OnLoadProgram() {
	Popup.transfer().onYes(() => {
		// Note - bar will update at DoEndPlayerTurn
		//MV.UpdateBar(BAR_TRANSFER);
		MV.l_MessageView.AddMessage("Transfer started.",BLACK);
		DoEndPlayerTurn();
	});
}
function OnStopProgram() {
	// Get the selected program
	let pProgram = MV.l_tProgramList.getSelected();
	if (pProgram === null) return;

	if (pProgram === g_pChar.m_pActiveArmor) {
		g_pChar.m_pActiveArmor = null;
		MV.UpdateActiveBar();
	} else if (pProgram === g_pChar.m_pActiveShield) {
		g_pChar.m_pActiveShield = null;
		MV.UpdateBar(BAR_SHIELD);
		MV.UpdateActiveBar();
	} else if (pProgram === g_pChar.m_pActiveHide) {
		g_pChar.m_pActiveHide = null;
		MV.UpdateActiveBar();
	} else if (pProgram === g_pChar.m_pActiveScan) {
		g_pChar.m_pActiveScan = null;
		MV.UpdateNodeIcons();
	} else if (pProgram === g_pChar.m_pActiveReflect) {
		g_pChar.m_pActiveReflect = null;
		MV.UpdateActiveBar();
	} else if (pProgram === g_pChar.m_pActiveBoost) {
		g_pChar.m_pActiveBoost = null;
		MV.UpdateActiveBar();
	} else
		return;

	MV.PlayGameSound(SOUND_STOPROGRAM);
	MV.l_MessageView.AddMessage(pProgram.m_szName+" stopped.", BLUE);

	// Update the program controls
	MV.SoftwareListUpdate();

	Anim.run();
}
function OnUnloadProgram() {
	// Get the selected program
	let pProgram = MV.l_tProgramList.getSelected();
	if (pProgram === null) return;

	MV.PlayGameSound(SOUND_UNLOADPROGRAM);

	pProgram.m_nLoadedRating = 0;
	MV.l_MessageView.AddMessage(pProgram.m_szName+" unloaded.", BLUE);
	DoRemoveProgram(pProgram);

	Anim.run();
	DoEndPlayerTurn();
}



function OnMoveN() {
	if ( MV.l_bmbButton[1].isEnabled() )
		DoMove(DIR_NORTH);
}
function OnMoveE() {
	if ( MV.l_bmbButton[5].isEnabled() )
		DoMove(DIR_EAST);
}
function OnMoveS() {
	if ( MV.l_bmbButton[7].isEnabled() )
		DoMove(DIR_SOUTH);
}
function OnMoveW() {
	if ( MV.l_bmbButton[3].isEnabled() )
		DoMove(DIR_WEST);
}

function OnWait() {
	DoEndPlayerTurn();
}



function OnViewChar() { Popup.charview(); }
function OnViewDeck() { Popup.deckview(); }
function OnViewContract() { Popup.contract(); }



function OnGetFile() {
	if (!AttemptNodeAccess()) {
		DoEndPlayerTurn();
	} else {
		Popup.fileaccess(FO_GET).onYes(() => {
			MV.PlayGameSound(SOUND_DOWNLOADFILE);
			MV.l_MessageView.AddMessage("Transfer started.",BLACK);
			DoEndPlayerTurn();
		});
	}
}
function OnEditFile() {
	if (!AttemptNodeAccess()) {
		DoEndPlayerTurn();
	} else {
		Popup.fileaccess(FO_EDIT).onYes(() => {
			MV.PlayGameSound(SOUND_EDITFILE);
			MV.l_MessageView.AddMessage("Transfer started.",BLACK);
			DoEndPlayerTurn();
		});
	}
}
function OnEraseFile() {
	if (!AttemptNodeAccess()) {
		DoEndPlayerTurn();
	} else {
		Popup.fileaccess(FO_ERASE).onYes(() => {
			MV.PlayGameSound(SOUND_ERASEFILE);
			MV.l_MessageView.AddMessage("File erased.",BLACK);
			DoEndPlayerTurn();
		});
	}
}


function OnUseIO() {
	if (AttemptNodeAccess()) {
		MV.PlayGameSound(SOUND_USEIO);

		// Process depending on type
		switch (g_pChar.m_pCurrentNode.m_nSubType) {
			case NST_IO_ALARM:
				MV.l_MessageView.AddMessage("External alarms have been deactivated.", BLUE);
				g_pChar.m_pSystem.m_bExternalAlarmsDeactivated = true;
				g_pChar.m_pCurrentNode.m_bActivated = true;
				break;
			case NST_IO_ICE_PORT:
				MV.l_MessageView.AddMessage("Ice port has been closed. No reinforcements will appear.", BLUE);
				g_pChar.m_pCurrentNode.m_pParentArea.m_pIceIONode = null;
				g_pChar.m_pCurrentNode.m_bActivated = true;
				break;
			case NST_IO_MATRIX:
				MV.l_MessageView.AddMessage("Connection made to deck. High speed I/O now available in this area.", BLUE);
				g_pChar.m_pCurrentNode.m_bActivated = true;
				break;
			case NST_IO_QUEST_NODE:
				if (g_pChar.m_pCurrentContract.m_nType !== CONT_RUN_PROGRAM) {
					let szTxt;
					if (g_pChar.m_pCurrentContract.m_nType === CONT_DEACTIVATE_IO)
						szTxt = "You have deactivated the "+g_pChar.m_pCurrentContract.GetTargetObjectText()+".";
					else if (g_pChar.m_pCurrentContract.m_nType === CONT_ACTIVATE_IO)
						szTxt = "You have activated the "+g_pChar.m_pCurrentContract.GetTargetObjectText()+".";
					else //CONT_SABOTAGE_IO
						szTxt = "You have sabotaged the "+g_pChar.m_pCurrentContract.GetTargetObjectText()+".";

					MV.l_MessageView.AddMessage(szTxt, BLUE);
					g_pChar.m_pCurrentNode.m_bActivated = true;
					break;
				}
				// Else this is a run-program node, so fall through
			default:
				// Useless node. Chance of setting alarm
				if (Random(3)===0) {
					// Set an alert
					MV.l_MessageView.AddMessage("You have accidentally triggered an alarm!", RED);

					// Do a red alert
					DoSetAlert(null, ALERT_RED);
				} else {
					// Tell the user that nothing happened
					MV.l_MessageView.AddMessage("Nothing happens!", BLUE);
				}
				break;
		}

		MV.UpdateControls();
	}
	DoEndPlayerTurn();
}


function OnGetMap() {
	// Attempt node access
	if (AttemptNodeAccess()) {
		MV.PlayGameSound(SOUND_GETMAP);

		// Map all of the nodes in this area
		g_pChar.m_pCurrentNode.m_pParentArea.m_olNodeList.forEach(pNode => {
			pNode.m_bMapped = true;

			// Handle special map icons
			if (pNode.m_nType === NT_IO) {
				if (pNode.m_nSubType === NST_IO_ALARM)
					pNode.m_nSpecialImage = NSI_IO_ALARM;
				else if (pNode.m_nSubType === NST_IO_ICE_PORT)
					pNode.m_nSpecialImage = NSI_IO_ICE_PORT;
				else if (pNode.m_nSubType === NST_IO_MATRIX)
					pNode.m_nSpecialImage = NSI_IO_MATRIX;
			} else if (pNode.m_nType === NT_COP) {
				if (pNode.m_nSubType === NST_COP_SECURITY)
					pNode.m_nSpecialImage = NSI_COP_SECURITY;
			}
		});

		MV.l_MapView.RedrawWindow();
		MV.l_MessageView.AddMessage("Area map acquired.", BLACK);
	}
	DoEndPlayerTurn();
}
function OnKillShutDown() {
	// Attempt node access
	if (AttemptNodeAccess()) {
		// Make a roll of attack skill versus the system rating
		let iTargetNumber = 8 + (2*g_pChar.m_pSystem.m_nRating) - g_pChar.GetEffectiveRating(RATING_ATTACK);

		// Roll the die
		let iSuccess = DoDieRoll(iTargetNumber);

		// Check for success
		if (iSuccess>0) {
			MV.PlayGameSound(SOUND_CANCELSHUTDOWN);

			MV.l_MessageView.AddMessage("System shutdown halted.", BLUE);
			g_pChar.m_pSystem.m_nTurnsUntilCrash = 0;

			// Do the graphic
			MV.l_abAlert.RedrawWindow();
		} else {
			MV.l_MessageView.AddMessage("Failed to cancel shutdown.", BLACK);

			if (iSuccess === -1) {
				// Critical failure. Set alarm
				MV.l_MessageView.AddMessage("Oops! You have triggered an alert.", RED);
				DoSetAlert(null, ALERT_RED);
			}
		}
	}
	DoEndPlayerTurn();
}
function OnCrashSystem() {
	// Attempt node access
	if (AttemptNodeAccess()) {
		// Make a roll of attack skill versus the system rating
		let iTargetNumber = 10 + (2*g_pChar.m_pSystem.m_nRating) - g_pChar.GetEffectiveRating(RATING_ATTACK);

		// Roll the die
		let iSuccess = DoDieRoll(iTargetNumber);

		// Check for success
		if (iSuccess>0) {
			MV.PlayGameSound(SOUND_CRASHSYSTEM);

			// Crash the system
			DoDumpDecker(DUMP_SYS_CRASH);
			return;
		} else {
			// A failed attempt at crashing always sets an alert
			MV.l_MessageView.AddMessage("System crash failed. You have triggered an alert.", RED);
			DoSetAlert(null, ALERT_RED);
		}
	}
	DoEndPlayerTurn();
}
function OnBackdoor() {
	// Attempt node access
	if (AttemptNodeAccess()) {
		// Make a roll of analysis skill versus the system rating
		let iTargetNumber = 12 + (2*g_pChar.m_pSystem.m_nRating) - g_pChar.GetEffectiveRating(RATING_ANALYSIS);

		// Roll the die
		let iSuccess = DoDieRoll(iTargetNumber);

		// Check for success
		if (iSuccess>0) {
			MV.PlayGameSound(SOUND_CREATEBACKDOOR);

			MV.l_MessageView.AddMessage("Backdoor successfully created.", BLUE);
			g_pChar.m_pSystem.m_bBackdoor = true;
			g_pChar.m_bBackdoor[g_pChar.m_pCurrentContract.m_nCorporation] = iSuccess;
		} else {
			MV.l_MessageView.AddMessage("Backdoor creation failed.", BLACK);

			if (iSuccess === -1) {
				// Critical failure. Set alarm
				MV.l_MessageView.AddMessage("Oops! You have triggered an alert.", RED);
				DoSetAlert(null, ALERT_RED);
			}
		}
	}
	DoEndPlayerTurn();
}


function OnKillAlarm() {
	// If green alert, nothing to do
	if (g_pChar.m_pSystem.m_nAlert === ALERT_GREEN) {
		MV.l_MessageView.AddMessage("There is no alert to cancel.", BLACK);
		return;
	}

	// Attempt node access
	if (AttemptNodeAccess()) {
		// Make a roll of attack skill versus the system rating
		let iTargetNumber = 10 + (2*g_pChar.m_pSystem.m_nRating) - g_pChar.GetEffectiveRating(RATING_ATTACK);

		// Roll the die
		let iSuccess = DoDieRoll(iTargetNumber);

		// Check for success
		if (iSuccess>0) {
			MV.PlayGameSound(SOUND_CANCELALERT);

			MV.l_MessageView.AddMessage("Alert cancelled.",BLUE);

			// If red alert, send all ICE to home nodes
			if (g_pChar.m_pSystem.m_nAlert === ALERT_RED) {
				g_pChar.m_pSystem.m_olIceList.forEach(pIce => {
					if (pIce.m_nType === ICE_ATTACK || pIce.m_nType === ICE_TRACE) {
						pIce.m_nState = STATE_MOVING;
						pIce.m_pTargetNode = pIce.m_pHomeNode;
					} else if (pIce.m_nType === ICE_PROBE) {
						pIce.m_nState = STATE_SEARCHING;
					} else {
						// Gateway, guardian, tapeworm should already be at home or
						// going there. Just set to non-hostile
						pIce.m_nState &= (~STATE_MASK_HOSTILE);
					}
				});

				// Downgrade alert
				g_pChar.m_pSystem.m_nAlert = ALERT_YELLOW;
			} else {
				// Go from yellow to green
				g_pChar.m_pSystem.m_nAlert = ALERT_GREEN;
			}

			// Do the graphic
			MV.l_abAlert.RedrawWindow();
		} else {
			MV.l_MessageView.AddMessage("Failed to cancel alert.", BLACK);

			if (iSuccess === -1) {
				// Critical failure. Set alarm
				MV.l_MessageView.AddMessage("Oops! You have triggered an alert.", RED);
				DoSetAlert(null, ALERT_RED);
			}
		}
	}
	DoEndPlayerTurn();
}
function OnKillTrace() {
	// Attempt node access
	if (AttemptNodeAccess()) {
		// Make a roll of attack skill versus the system rating
		let iTargetNumber = 10 + (2*g_pChar.m_pSystem.m_nRating) - g_pChar.GetEffectiveRating(RATING_ATTACK);

		// Roll the die
		let iSuccess = DoDieRoll(iTargetNumber);

		// Check for success
		if (iSuccess>0) {
			MV.PlayGameSound(SOUND_CANCELTRACE);

			MV.l_MessageView.AddMessage("Trace has been removed.", BLUE);
			g_pChar.m_bTraced = false;

			// Do the graphic
			MV.l_abAlert.RedrawWindow();
		} else {
			MV.l_MessageView.AddMessage("Failed to remove trace.", BLACK);

			if (iSuccess === -1) {
				// Critical failure. Set alarm
				MV.l_MessageView.AddMessage("Oops! You have triggered an alert.", RED);
				DoSetAlert(null, ALERT_RED);
			}
		}
	}
	DoEndPlayerTurn();
}


function OnEnterPortal() {
	// Attempt node access
	if (AttemptNodeAccess()) {
		DoLeaveNode();

		MV.PlayGameSound(SOUND_ENTERPORTAL);

		// Find the current area in the list
		let p = g_pChar.m_pSystem.m_olAreaList.indexOf(g_pChar.m_pCurrentNode.m_pParentArea);

		// Is this a portal in or portal out
		if (g_pChar.m_pCurrentNode === g_pChar.m_pCurrentNode.m_pParentArea.m_pAreaPortalIn) {
			// Go inwards
			let pArea = g_pChar.m_pSystem.m_olAreaList[p-1];
			DoEnterNode(pArea.m_pAreaPortalOut, DIR_CENTER);
		} else {
			// Go outwards
			let pArea = g_pChar.m_pSystem.m_olAreaList[p+1];
			DoEnterNode(pArea.m_pAreaPortalIn, DIR_CENTER);
		}
	}
	DoEndPlayerTurn();
}



function OnUseNode() {
	let options = [];

	switch (g_pChar.m_pCurrentNode.m_nType) {
		case NT_CPU:
			options.push([ "Get an area map", OnGetMap, MV.l_bmbButton[12].isEnabled() ]);
			options.push([ "Crash the system", OnCrashSystem, MV.l_bmbButton[13].isEnabled() ]);
			options.push([ "Cancel a system shutdown", OnKillShutDown, MV.l_bmbButton[14].isEnabled() ]);
			options.push([ "Create a backdoor", OnBackdoor, MV.l_bmbButton[15].isEnabled() ]);
			break;
		case NT_SPU:
			options.push([ "Get an area map", OnGetMap, MV.l_bmbButton[12].isEnabled() ]);
			options.push([ "Cancel a system shutdown", OnKillShutDown, MV.l_bmbButton[14].isEnabled() ]);
			break;
		case NT_DS:
			options.push([ "Get a file", OnGetFile, MV.l_bmbButton[12].isEnabled() ]);
			options.push([ "Edit a file", OnEditFile, MV.l_bmbButton[13].isEnabled() ]);
			options.push([ "Erase a file", OnEraseFile, MV.l_bmbButton[14].isEnabled() ]);
			break;
		case NT_IO:
			options.push([ "Activate I/O", OnUseIO, MV.l_bmbButton[12].isEnabled() ]);
			break;
		case NT_PORTAL_IN:
		case NT_PORTAL_OUT:
			options.push([ "Enter portal", OnEnterPortal, MV.l_bmbButton[12].isEnabled() ]);
			break;
		case NT_COP:
			if (g_pChar.m_pCurrentNode.m_nSubType === NST_COP_SECURITY) {
				// only show controls if node's subtype is known
				if ( g_pChar.m_pCurrentNode.m_nSpecialImage === NSI_COP_SECURITY ) {
					options.push([ "Cancel an alert", OnKillAlarm, MV.l_bmbButton[12].isEnabled() ]);
					options.push([ "Remove a completed trace", OnKillTrace, MV.l_bmbButton[13].isEnabled() ]);
				}
			}
			break;
	}

	if (!options.length)
		Popup.alert("No actions available in this node.");
	else
		Popup.usenode(options);
}



function OnAttack() {
	// Run the default attack program
	if (g_pChar.m_pDefAttackProgram === null)
		Popup.alert("No default attack program specified.");
	else
		DoRunProgram(g_pChar.m_pDefAttackProgram);
}

function OnDeceive() {
	// Run the highest rated deceive program
	let pProgram = g_pChar.FindProgram(PROGRAM_DECEIVE);
	if (pProgram === null)
		Popup.alert("No Deceive program loaded.");
	else
		DoRunProgram(pProgram);
}

function OnViewIce() {
	if (g_pChar.m_pTargettedIce === null)
		return;
	Popup.icedata();
}

function OnScan() {
	// Run the highest rated program
	let pProgram = g_pChar.FindProgram(PROGRAM_SCAN);
	if (pProgram === null)
		Popup.alert("No Scan program loaded.");
	else
		DoRunProgram(pProgram);
}

function OnEvaluate() {
	// Run the highest rated program
	let pProgram = g_pChar.FindProgram(PROGRAM_EVALUATE);
	if (pProgram === null)
		Popup.alert("No Evaluate program loaded.");
	else
		DoRunProgram(pProgram);
}

function OnAnalyze() {
	// Run the highest rated analize program
	let pProgram = g_pChar.FindProgram(PROGRAM_ANALYZE);
	if (pProgram === null)
		Popup.alert("No Analyze program loaded.");
	else
		DoRunProgram(pProgram);
}

function OnSilence() {
	// Run the highest rated program
	let pProgram = g_pChar.FindProgram(PROGRAM_SILENCE);
	if (pProgram === null)
		Popup.alert("No Silence program loaded.");
	else
		DoRunProgram(pProgram);
}

function OnSmoke() {
	// Run the highest rated program
	let pProgram = g_pChar.FindProgram(PROGRAM_SMOKE);
	if (pProgram === null)
		Popup.alert("No Smoke program loaded.");
	else
		DoRunProgram(pProgram);
}

function OnMedic() {
	// Run the highest rated program
	let pProgram = g_pChar.FindProgram(PROGRAM_MEDIC);
	if (pProgram === null)
		Popup.alert("No Medic program loaded.");
	else
		DoRunProgram(pProgram);
}

function OnRelocate() {
	// Run the highest rated program
	let pProgram = g_pChar.FindProgram(PROGRAM_RELOCATE);
	if (pProgram === null)
		Popup.alert("No Relocate program loaded.");
	else
		DoRunProgram(pProgram);
}

function OnDecrypt() {
	// Run the highest rated program
	let pProgram = g_pChar.FindProgram(PROGRAM_DECRYPT);
	if (pProgram === null)
		Popup.alert("No Decrypt program loaded.");
	else
		DoRunProgram(pProgram);
}



function OnOptions() {
	Popup.options();
}
function OnDisconnect() {
	Popup.confirm("Are you sure you wish to disconnect?", {noDefault:true}).onYes( () => DoDumpDecker(DUMP_DISCONNECT) );
}



function OnKeyPress(event) {
	if (event.altKey || event.ctrlKey || event.metaKey) return;
	let key = (event.shiftKey ? "S+" : "") + event.key;

	switch (key) {
		case "ArrowUp":     OnMoveN(); break;
		case "ArrowDown":   OnMoveS(); break;
		case "ArrowLeft":   OnMoveW(); break;
		case "ArrowRight":  OnMoveE(); break;
		case "Tab":         OnNextTarget(false); break;
		case "S+Tab":       OnNextTarget(true); break;
		case "A": case "a": OnAttack(); break;
		case "D": case "d": OnDeceive(); break;
		case "V": case "v": OnViewIce(); break;
		case "Z": case "z": OnAnalyze(); break;
		case "S": case "s": OnScan(); break;
		case "E": case "e": OnEvaluate(); break;
		case "W": case "w": OnWait(); break;
		case "L": case "l": OnSilence(); break;
		case "K": case "k": OnSmoke(); break;
		case "M": case "m": OnMedic(); break;
		case "R": case "r": OnRelocate(); break;
		case "C": case "c": OnDecrypt(); break;
		case "U": case "u": OnUseNode(); break;
		default: return;
	}
	event.preventDefault();
}

