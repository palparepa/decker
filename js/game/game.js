"use strict";

// game.js


function MarkIceAsHostile() {
	// Mark all the ICE in this node as hostile.
	g_pChar.m_olCurrentIceList.forEach(pIce => {
		// Mark as not bypassed
		pIce.m_bBypassed = false;

		// If a tapeworm trying to erase a file, don't change
		if (pIce.m_nState === STATE_DESTROYING) return;

		// NOTE: Ice will try to sound alarm on its next action
		if ( pIce.m_nType === ICE_GATEWAY || pIce.m_nType === ICE_GUARDIAN || pIce.m_nType === ICE_TAPEWORM ) {
			// These ICE should always be in home node. If not, move there
			if (pIce.m_pCurrentNode === pIce.m_pHomeNode) {
				// ICE is home. Set to hostile guarding
				pIce.m_nState = STATE_GUARDING_H;
			} else {
				// ICE is not home. Set to moving
				pIce.m_nState = STATE_MOVING_H;
				pIce.m_pTargetNode = pIce.m_pHomeNode;
			}
		} else {
			// Attack, trace, and probe will attack
			pIce.m_nState = STATE_ATTACKING;
		}
	});
}

function DoClearTrace() {
	// Send a message
	MV.l_MessageView.AddMessage("Trace has been cancelled.", BLUE);

	// Clear the trace data
	g_pChar.m_pTraceIce = null;

	// Update the bar
	MV.UpdateBar(BAR_TRACE);
}

function DoRemoveProgram(pProgram) {
	// Check to see if this was a default/active program
	if (pProgram === g_pChar.m_pDefAttackProgram) {
		g_pChar.m_pDefAttackProgram = null;
		MV.UpdateControls();
	} else if (pProgram === g_pChar.m_pActiveArmor) {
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
	} else if (pProgram.m_nClass === PROGRAM_CLIENT && g_pChar.m_nClientProgramStatus !== 0) {
		g_pChar.m_nClientProgramStatus = 0;
		MV.UpdateNodeIcons();
	}

	// Recalculate the deck load
	g_pChar.calcCurrentLoad();

	// Update the program controls
	MV.SoftwareListUpdate();
}

function DoSetAlert(pIce, nAlertLevel) {
	// If the node is silenced, we cannot set an alarm
	if (pIce !== null && pIce.m_pCurrentNode.m_nActiveSilenceLevel) {
		// Automatically set ice to hostile
		if (pIce.m_pCurrentNode === g_pChar.m_pCurrentNode)
			MarkIceAsHostile();
		return;
	}

	// If we already are at red alert, ignore
	if (g_pChar.m_pSystem.m_nAlert === ALERT_RED) {
		// If the ice is in the same node as the player, or if the ice is chasing the player,
		// then route the IC to the player's node
		if (pIce === null || pIce.m_pCurrentNode === g_pChar.m_pCurrentNode) {
			g_pChar.m_pSystem.RouteResponseIC(g_pChar.m_pCurrentNode);
			MarkIceAsHostile();
		}
		return;
	}

	// New alert depends on current alert and requested alert
	if (g_pChar.m_pSystem.m_nAlert === ALERT_GREEN && nAlertLevel === ALERT_YELLOW) {
		// Do a yellow alert only
		MV.PlayGameSound(SOUND_YELLOWALERT);
		g_pChar.m_pSystem.m_nAlert = ALERT_YELLOW;

		// Send a message
		if (pIce !== null)
			MV.l_MessageView.AddMessage(pIce.m_szName+" in node "+pIce.m_pCurrentNode.m_szName+" signals a yellow alert.", ORANGE);
	} else {
		// Do a red alert
		MV.PlayGameSound(SOUND_REDALERT);
		g_pChar.m_pSystem.m_nAlert = ALERT_RED;

		// Set flag that alert was set
		g_pChar.m_dwRunFlags |= CRF_ALARMS_SET;

		// Send a message
		if (pIce !== null)
			MV.l_MessageView.AddMessage(pIce.m_szName+" in node "+pIce.m_pCurrentNode.m_szName+" signals a red alert!", RED);

		// Activate all IC
		g_pChar.m_pSystem.m_olIceList.forEach(pIce2 => {
			if (pIce2.m_nState === STATE_INACTIVE) {
				// Activate this ice
				pIce2.m_nState = STATE_GUARDING;
			}
		});

		// Send the response IC to the ice's node.
		if (pIce !== null)
			g_pChar.m_pSystem.RouteResponseIC(pIce.m_pCurrentNode);
		else
			g_pChar.m_pSystem.RouteResponseIC(g_pChar.m_pCurrentNode);

		// Mark the ice as hostile
		if (pIce === null || pIce.m_pCurrentNode === g_pChar.m_pCurrentNode)
			MarkIceAsHostile();
	}

	// Show the graphic
	if (pIce !== null && pIce.m_pCurrentNode === g_pChar.m_pCurrentNode)
		MV.l_NodeView.DrawAlert(pIce);

	// Do the graphic
	MV.l_abAlert.RedrawWindow();
}


function DoDumpDecker(nCause) {
	let nSound;
	let szTxt;
	let bTrace = false;

	//-----------------------
	// Show the dump message
	//-----------------------
	switch (nCause) {
		case DUMP_DECK_DAMAGE:
			nSound = SOUND_DUMPDECKDAMAGE;
			szTxt = "You have been dumped!";
			if (g_pChar.m_pTraceIce !== null && g_pChar.m_pTraceIce.m_nSubType !== TST_NORMAL && g_pChar.m_bTraced)
				bTrace = true;
			break;
		case DUMP_UNCONS:
			nSound = SOUND_DUMPUNCONSCIOUS;
			szTxt = "You have fallen unconscious, and been dumped!";
			if (g_pChar.m_pTraceIce !== null && g_pChar.m_pTraceIce.m_nSubType !== TST_NORMAL && g_pChar.m_bTraced)
				bTrace = true;
			break;
		case DUMP_DEATH:
			nSound = SOUND_DUMPDEATH;
			if (g_pChar.m_nHardware[HW_BIO_MONITOR] >= 2) {
				// Saved by autodump
				szTxt = "You have been saved by your BioMonitor's AutoDump.";
				g_pChar.m_nHealthPhysical = 1;
			} else {
				// Death!
				Popup.alert("You have died!\n(Does anyone smell grey matter burning?)").then(() => {
					Popup.closeAll();
					Popup.welcome();
				});
				return;
			}
			break;
		case DUMP_TRACE:
			nSound = SOUND_DUMPTRACE;
			szTxt = "An extended trace has completed and you have been dumped as a result.";
			bTrace = true;
			break;
		case DUMP_TRACE_FRY:
			nSound = SOUND_DUMPTRACE;

			// Choose a random chip
			let iChip = Random(NUM_CHIPS);

			// If chip is already 0, no chance to fry
			let iSuccess;
			if (g_pChar.m_nChip[iChip] !== 0) {
				// Calculate the target number
				// Note that this is a roll of purely ICE vs (chip + surge protector)
				let iTargetNumber = 10 - g_pChar.m_pTraceIce.GetEffectiveRating(RATING_COMBAT, false) + (g_pChar.m_nChip[iChip] + g_pChar.m_nHardware[HW_SURGE_SUPP]);

				// Roll the die
				iSuccess = DoDieRoll(iTargetNumber);
			} else  {
				iSuccess = 0;
			}

			if (iSuccess < 1) {
				// Fry was unsuccessful
				szTxt = "An extended trace has completed and you have been dumped as a result.";
			} else {
				if (iSuccess > g_pChar.m_nChip[iChip])
					iSuccess = g_pChar.m_nChip[iChip];

				szTxt = "An extended trace has completed and you have been dumped as a result. In addition, your "+GetChipName(iChip)+" chip has been fried. The rating has been reduced by "+iSuccess+".";
				g_pChar.m_nChip[iChip] -= iSuccess;
			}
			bTrace = true;
			break;
		case DUMP_SYS_CRASH:
			nSound = SOUND_DUMPSYSCRASH;
			szTxt = "You have crashed the system.";
			break;
		case DUMP_SYS_OFFLINE:
			nSound = SOUND_DUMPSYSOFFLINE;
			szTxt = "The system has been taken offline due to an intruder alert.";
			break;
		case DUMP_DISCONNECT:
			nSound = SOUND_DUMPDISCONNECT;
			szTxt = "You have disconnected from the matrix.";
			break;
	}

	MV.PlayGameSound(nSound);
	// finish pending animations before continuing
	Anim.run(() => {
		Popup.alert(szTxt).then(() => {
			DoDumpDecker_2(nCause, bTrace);
		});
	});
}
function DoDumpDecker_2(nCause, bTrace) {
	//----------------------------
	// Check for completed traces
	//----------------------------
	// If trace completed, there is a 10% chance per system level of calling police
	let szTxt = null;
	if (bTrace) {
		// Check for Anti-trace Proxy
		if (g_pChar.m_nHardware[HW_PROXY]) {
			g_pChar.m_nHardware[HW_PROXY] = 0;

			szTxt = "An extended trace was completed against you. Your AntiTrace Proxy has destroyed itself to defeat the trace.";
		} else if (Random(10) <= Math.floor(g_pChar.m_pSystem.m_nCorporation/5)) {
			if (g_pChar.m_nLifestyle === LS_STREET)
				szTxt = "The police have been sent to arrest you. You are forced to abandon your home to avoid capture.";
			else
				szTxt = "The police have been sent to arrest you. You are forced to abandon your home to avoid capture.\nYour lifestyle has dropped to poverty.";

			g_pChar.m_nLifestyle = 0;

			// Clear all contracts, then generate new ones based on new lifestyle
			g_pChar.ClearContracts();
			g_pChar.GenerateContracts();
		}
	}

	if (szTxt)
		Popup.alert(szTxt).then(() => { DoDumpDecker_3(nCause) });
	else
		DoDumpDecker_3(nCause);
}
function DoDumpDecker_3(nCause) {
	//-------------------
	// Check for success
	//-------------------
	// Compute the results of the run
	let [szOverall, szBreakdown, nResult] = GetContractStatus(false, (nCause === DUMP_SYS_CRASH));

	// We now have success/failure. Compute other things

	// Get total values of files
	let nFileValue = 0;
	g_pChar.m_pSystem.BuildFileList(false).forEach(pFile => {
		if ((pFile.m_nState & STATE_IN_DECK) && !(pFile.m_nState & STATE_EDITED_D)) {
			// File is downloaded unedited. What type is it?
			if (pFile.m_nType === FT_VALUABLE) {
				// Just add to credits
				nFileValue += pFile.m_nValue;
			} else if (pFile.m_nType === FT_PROGRAM) {
				// Add the program to the deck
				let pProgram = Program.create(pFile.m_nContents, pFile.m_nValue);
				g_pChar.m_olSoftware.push(pProgram);
			} else if (pFile.m_nType === FT_P_SOURCE) {
				let pSource = new Source;
				pSource.m_nType = IT_SOFTWARE;
				pSource.m_nClass = pFile.m_nContents;
				pSource.m_nRating = pFile.m_nValue;
				g_pChar.m_olSourceCode.push(pSource);
			} else if (pFile.m_nType === FT_C_SOURCE) {
				let pSource = new Source;
				pSource.m_nType = IT_CHIP;
				pSource.m_nClass = pFile.m_nContents;
				pSource.m_nRating = pFile.m_nValue;
				g_pChar.m_olSourceCode.push(pSource);
			}
		}
	});

	// Compute the effects on reputation, skill points, and money
	let nPay = 0;
	let nSkillPoints = 0;
	let nRepChange = 0;
	if (nResult === -1) {
		// Lose points equal to run
		g_pChar.m_nRepPoints -= g_pChar.m_pCurrentContract.m_nDifficulty;
		if (g_pChar.m_nRepPoints < 0)
			g_pChar.m_nRepPoints = 0;

		if (g_pChar.m_nRepLevel>0 && g_pChar.m_nRepPoints < CalcRepPointsForNextLevel(g_pChar.m_nRepLevel-1)) {
			g_pChar.m_nRepLevel--;
			nRepChange = -1;
		}
	} else if (nResult === 0) {
		// Lose points equal to run/2
		g_pChar.m_nRepPoints -= Math.floor(g_pChar.m_pCurrentContract.m_nDifficulty/2);
		if (g_pChar.m_nRepPoints < 0)
			g_pChar.m_nRepPoints = 0;

		if (g_pChar.m_nRepLevel>0 && g_pChar.m_nRepPoints < CalcRepPointsForNextLevel(g_pChar.m_nRepLevel-1)) {
			g_pChar.m_nRepLevel--;
			nRepChange = -1;
		}
	} else { //if (nResult === 1)
		nPay = g_pChar.m_pCurrentContract.m_nPay;

		// Old way was  Points = Diff - (Skill - Diff). This gives away too many points
		// for low difficulty missions at higher skill levels.
		//nSkillPoints = 1 + (2 * g_pChar.m_pCurrentContract.m_nDifficulty) - g_pChar.GetEffectiveLevel();
		//if (nSkillPoints<0) nSkillPoints = 0;

		// New method is Diff - 25% per level below skill
		nSkillPoints = g_pChar.m_pCurrentContract.m_nDifficulty;
		let iDiff = g_pChar.GetEffectiveLevel() - g_pChar.m_pCurrentContract.m_nDifficulty;
		if (iDiff === 1) {
			// One level below: 75%
			nSkillPoints -= Math.floor(nSkillPoints/4);
		} else if (iDiff === 2) {
			// Two levels below: 50%
			nSkillPoints = Math.floor(nSkillPoints/2);
		} else if (iDiff === 3) {
			// Three levels below: 25%
			nSkillPoints = Math.floor(nSkillPoints/4);
		} else if (iDiff>=4) {
			// Four or more levels below: 0
			nSkillPoints = 0;
		}

		g_pChar.m_nRepPoints += g_pChar.m_pCurrentContract.m_nDifficulty;
		let nRepForNextLevel = CalcRepPointsForNextLevel(g_pChar.m_nRepLevel);
		if (g_pChar.m_nRepPoints >= nRepForNextLevel) {
			// Make sure we are not capped
			if (g_pChar.m_nRepLevel < (g_pChar.m_nLifestyle+1) * 4) {
				g_pChar.m_nRepLevel++;
				nRepChange = 1;
			} else {
				g_pChar.m_nRepPoints = (nRepForNextLevel - 1);
				nRepChange = 2;
			}
		} else {
			nRepChange = 0;
		}
	}
	let nTotal = nFileValue + nPay;

	// Update the character information
	g_pChar.m_nSkillPoints += nSkillPoints;
	g_pChar.m_nCredits += nTotal;

	// Fill in the dialog
	let dlgResult = {};
	dlgResult.m_contract = g_pChar.m_pCurrentContract.GetTypeText();
	dlgResult.m_summary = szBreakdown;
	dlgResult.m_result = szOverall;
	dlgResult.m_pay = nPay;
	dlgResult.m_total = nTotal;
	dlgResult.m_files = nFileValue;
	dlgResult.m_skill_pts = nSkillPoints;
	if (nRepChange === 0)
		dlgResult.m_rep = "No change";
	else if (nRepChange === 1)
		dlgResult.m_rep = "Raised to " + g_szRepLevelString[g_pChar.m_nRepLevel];
	else if (nRepChange === 2)
		dlgResult.m_rep = "Capped at " + g_szRepLevelString[g_pChar.m_nRepLevel];
	else
		dlgResult.m_rep = "Falls to " + g_szRepLevelString[g_pChar.m_nRepLevel];

	Popup.results(dlgResult).then(() => { DoDumpDecker_4(nResult) });
}
function DoDumpDecker_4(nResult) {
	// Set system alerts, if necessary
	if (g_pChar.m_pSystem.m_nAlert === ALERT_YELLOW) {
		// Stay in yellow for one day per (level/5)
		g_pChar.m_bSystemAlerts[g_pChar.m_pSystem.m_nCorporation] = Math.ceil(g_pChar.m_pSystem.m_nRating/5) + 1;
	} else if (g_pChar.m_pSystem.m_nAlert === ALERT_RED) {
		// Stay in yellow for one week per (level/5)
		g_pChar.m_bSystemAlerts[g_pChar.m_pSystem.m_nCorporation] = Math.ceil(g_pChar.m_pSystem.m_nRating/5) * 7 + 1;
	} else {
		// Leaving in green, so leave it that way
		g_pChar.m_bSystemAlerts[g_pChar.m_pSystem.m_nCorporation] = 0;
	}

	// Delete the current contract if failed or succeeded
	if (nResult !== 0)
		g_pChar.ClearCurrentContract();

	// Delete the system
	g_pChar.m_pSystem = null;
	g_pChar.m_olCurrentIceList = [];
	g_pChar.m_bOnRun = false;

	// Close this window, go back home
	Popup.close();
	Popup.homeview();

	// Let some time pass //FSO 7-24-01 Changed to 1 day
	g_pChar.PassTime(1, () => {
		//FSO 7-24-01
		// If contract was completed successfully, add a new one
		if (nResult === 1) {
			// Add a new contract
			let pContract = new Contract;
			pContract.Generate();
			g_pChar.m_olContracts.push(pContract);
		}
	});
}



function DoEndPlayerTurn() {
	let szTxt;

	// Update target ice health
	MV.UpdateTargetInfo();

	//------------------
	// Handle transfers
	//------------------
	if (g_pChar.m_pTransferProgram !== null) {
		// Decrement the transfer time
		g_pChar.m_nTransferTurnsLeft--;

		// Check for completion
		if (g_pChar.m_nTransferTurnsLeft === 0) {
			MV.l_MessageView.AddMessage("Program "+g_pChar.m_pTransferProgram.m_szName+" has finished loading.", BLUE);

			// Adjust the loaded rating
			g_pChar.m_pTransferProgram.m_nLoadedRating = g_pChar.m_pTransferProgram.m_nRating;

			// In case we loaded something, recalculate
			g_pChar.calcCurrentLoad();

			// In case we are reloading the active shield, update the bar
			MV.UpdateBar(BAR_SHIELD);

			MV.PlayGameSound(SOUND_PROGRAMLOADED);

			// Add/update the program
			MV.SoftwareListUpdate();

			g_pChar.m_pTransferProgram = null;
		}
	} else if (g_pChar.m_pTransferFile !== null) {
		// Decrement the transfer time
		g_pChar.m_nTransferTurnsLeft--;

		// Check for completion
		if (g_pChar.m_nTransferTurnsLeft === 0) {
			// Transfer complete
			if (g_pChar.m_nFileTransferType === FO_EDIT) {
				// Edit complete
				MV.PlayGameSound(SOUND_EDITCOMPLETE);
				szTxt = "File "+g_pChar.m_pTransferFile.m_szName+" has been edited.";
				g_pChar.m_pTransferFile.m_nState |= STATE_EDITED_N;
			} else {
				// Download complete
				MV.PlayGameSound(SOUND_DOWNLOADCOMPLETE);
				szTxt = "File "+g_pChar.m_pTransferFile.m_szName+" has been downloaded.";
				g_pChar.m_pTransferFile.m_nState |= STATE_IN_DECK;
				if (g_pChar.m_pTransferFile.m_nState & STATE_EDITED_N) {
					// An edited file which is downloaded will have no value (even as a quest item)
					g_pChar.m_pTransferFile.m_nState |= STATE_EDITED_D;
				}
			}
			MV.l_MessageView.AddMessage(szTxt, BLUE);

			g_pChar.m_pTransferFile = null;
		}
	}
	MV.UpdateBar(BAR_TRANSFER);

	//---------------------------
	// Handles scans/evaluations
	//---------------------------
	if (g_pChar.m_pActiveScan !== null) {
		// get all files in order, but shifted so that the current file is first. Will make things easier...
		let curFiles = g_pChar.m_pCurrentNode.m_olFileList.slice(0);
		let p = g_pChar.m_pCurrentNode.m_olFileList.indexOf(g_pChar.m_posScanFile);
		curFiles = curFiles.slice(p).concat( curFiles.slice(0, p-1) );

		// If the current file is not ok, reset progress
		if ( !curFiles[0].IsValidForScanEval(g_pChar.m_pActiveScan.m_nClass) )
			g_pChar.m_nCurrentScanMP = 0;

		// Find first legal scan file
		while ( curFiles.length && !curFiles[0].IsValidForScanEval(g_pChar.m_pActiveScan.m_nClass) )
			curFiles.shift();
		g_pChar.m_posScanFile = curFiles.length ? curFiles[0] : null;
		let pFile = g_pChar.m_posScanFile;

		// If we reached the end, terminate the scan
		if (pFile === null) {
			// No valid files left
			if (g_pChar.m_pActiveScan.m_nClass === PROGRAM_SCAN)
				MV.PlayGameSound(SOUND_SCANCOMPLETE);
			else
				MV.PlayGameSound(SOUND_EVALCOMPLETE);
			MV.l_MessageView.AddMessage(g_pChar.m_pActiveScan.m_szName+" has completed.", BLUE);
			g_pChar.m_pActiveScan = null;
			MV.SoftwareListUpdate();
			MV.UpdateNodeIcons();
		} else {
			// Increment the amount scanned (Rating * 5mp per turn)
			g_pChar.m_nCurrentScanMP += (5 * g_pChar.m_pActiveScan.m_nLoadedRating);

			// Check to see if the file is scanned
			if (pFile.m_nSize <= g_pChar.m_nCurrentScanMP) {
				// Mark file as scanned/evaluated, then get the next file
				if (g_pChar.m_pActiveScan.m_nClass === PROGRAM_SCAN) {
					// Mark file as scanned
					pFile.m_nState |= STATE_SCAN;

					// Send a message
					MV.l_MessageView.AddMessage("File "+pFile.m_szName+" has been scanned. ("+pFile.GetScanString()+")", BLACK);

					// Check for target file //FSO 6-20-01
					if (pFile.m_nType === FT_QUEST) {
						g_pChar.m_pCurrentNode.m_nSpecialImage = NSI_DS_QUEST;
						MV.l_MapView.RedrawWindow();
					}
				} else {
					let szTxt;

					// Mark file as evaluated
					pFile.m_nState |= STATE_EVAL;

					// Process according to type
					if (pFile.m_nType === FT_VALUABLE) {
						// Send a message
						szTxt = "File "+pFile.m_szName+" has been evaluated. ("+pFile.m_nValue+")";
					} else if (pFile.m_nType === FT_CLUE) {
						// Send a message
						let MSGs = g_pChar.m_pSystem.MarkContractNodes();
						MSGs.forEach(msg => MV.l_MessageView.AddMessage(msg, BLUE));
						MV.l_MapView.RedrawWindow();

						szTxt = "File "+pFile.m_szName+" has been evaluated. <Clue>";
					} else if (pFile.m_nType === FT_PASSCODE) {
						g_pChar.m_pSystem.m_bPasscodeAccessed = true;

						MV.l_MessageView.AddMessage("Passcode file accessed!", BLUE);
						szTxt = "File "+pFile.m_szName+" has been evaluated. <Passcode>";
					} else if (pFile.m_nType === FT_PROGRAM) {
						szTxt = "File "+pFile.m_szName+" has been evaluated. <"+GetSoftwareText(pFile.m_nContents, pFile.m_nValue)+">";
					} else if (pFile.m_nType === FT_P_SOURCE) {
						szTxt = "File "+pFile.m_szName+" has been evaluated. <"+GetSoftwareText(pFile.m_nContents, pFile.m_nValue)+" Source>";
					} else if (pFile.m_nType === FT_C_SOURCE) {
						szTxt = "File "+pFile.m_szName+" has been evaluated. <"+GetChipName(pFile.m_nContents)+" "+pFile.m_nValue+" Source>";
					} else {
						console.error("No message for Evaluate program. File Type = "+pFile.m_nType);
					}

					MV.l_MessageView.AddMessage(szTxt, BLACK);
				}

				// Get the next file
				curFiles.shift();
				while ( curFiles.length && !curFiles[0].IsValidForScanEval(g_pChar.m_pActiveScan.m_nClass) )
					curFiles.shift();
				g_pChar.m_posScanFile = curFiles.length ? curFiles[0] : null;

				// See if we are done
				if (g_pChar.m_posScanFile === null) {
					// No valid files left
					if (g_pChar.m_pActiveScan.m_nClass === PROGRAM_SCAN)
						MV.PlayGameSound(SOUND_SCANCOMPLETE);
					else
						MV.PlayGameSound(SOUND_EVALCOMPLETE);

					MV.l_MessageView.AddMessage(g_pChar.m_pActiveScan.m_szName+" has completed.", BLUE);
					g_pChar.m_pActiveScan = null;
					MV.UpdateNodeIcons();
					MV.SoftwareListUpdate();
				} else {
					// Reduce the points scanned for the next file
					g_pChar.m_nCurrentScanMP -= g_pChar.m_posScanFile.m_nSize;
				}
			}
		}
	}

	//-------------------------
	// Handle special programs
	//-------------------------
	if (g_pChar.m_nClientProgramStatus !== 0) {
		// Decrement the timer
		g_pChar.m_nClientProgramStatus--;
		if (g_pChar.m_nClientProgramStatus === 0) {
			// Program complete
			MV.l_MessageView.AddMessage("Client program has completed execution.", BLUE);

			// Mark node as accessed
			g_pChar.m_pCurrentNode.m_bActivated = true;

			// Redraw icon
			MV.l_tProgramList.redraw();
		}
	}

	//-----------------------
	// Handle trace attempts
	//-----------------------
	if (g_pChar.m_pTraceIce !== null) {
		g_pChar.m_nTraceTurnsLeft--;

		if (g_pChar.m_nTraceTurnsLeft === 0) {
			// Trace is complete
			if (g_pChar.m_nTraceType === TST_NORMAL) {
				MV.l_MessageView.AddMessage(g_pChar.m_pTraceIce.m_szName+" has completed its trace. All ice will now be hostile.", RED);
				g_pChar.m_bTraced = true;
				g_pChar.m_pTraceIce = null;

				// Mark ice in current node as hostile
				MarkIceAsHostile();
			} else if (g_pChar.m_nTraceType === TST_DUMP) {
				// Ice dumps the decker
				DoDumpDecker(DUMP_TRACE);
				return;
			} else { //TRACE & FRY
				// Ice gets to randomly fry a chip
				DoDumpDecker(DUMP_TRACE_FRY);
				return;
			}
		}
	}
	MV.UpdateBar(BAR_TRACE);

	//---------------
	// Handle the ICE
	//---------------
	// First, sort according to sensor strength so that the higher rated ICE goes first
	// This allows the strongest (sensor-wise) ice to query the player first. This also
	// allows the strongest trace program to attack first.
	function cmpIce(pIce1,pIce2) {
		if (pIce1.HasQueried()) return -1;
		if (pIce2.HasQueried()) return 1;
		return (pIce2.GetEffectiveRating(RATING_SENSORS, false) - pIce1.GetEffectiveRating(RATING_SENSORS, false));
	}
	g_pChar.m_pSystem.m_olIceList.sort(cmpIce);


	// Now, do the ICE movement
	g_pChar.m_pSystem.m_olIceList.slice(0).forEach(pIce => { // work on a copy, since the array can be modified (ICE dying by themselves)
		// since an ICE can get killed by another, check that this ICE is still alive
		if ( g_pChar.m_pSystem.m_olIceList.indexOf(pIce) === -1 )
			return;

		pIce.DoAction();

		// Reset some ice stuff
		pIce.m_bWasAccessed = false;
	});

	//---------------
	// Handle damage
	//---------------
	// Do mental damage
	g_pChar.m_nHealthMental -= g_pChar.m_nDamageMental;
	MV.UpdateBar(BAR_MENTAL);

	// Check for dump
	if (g_pChar.m_nHealthMental < 1) {
		// Modify physical health
		g_pChar.m_nHealthPhysical += g_pChar.m_nHealthMental;
		MV.UpdateBar(BAR_LETHAL);

		// Dump the decker
		if (g_pChar.m_nHealthPhysical < 1) // FIXME: what if I lose both by mental and deck damage simultaneously? Should I receive both damages?
			DoDumpDecker(DUMP_DEATH);
		else
			DoDumpDecker(DUMP_UNCONS);
		return;
	}

	// Do deck damage
	g_pChar.m_nHealthDeck -= g_pChar.m_nDamageDeck;
	MV.UpdateBar(BAR_DECK);

	if (g_pChar.m_nHealthDeck < 1) {
		// Extra deck damage becomes physical damage
		g_pChar.m_nHealthPhysical += g_pChar.m_nHealthDeck;
		MV.UpdateBar(BAR_LETHAL);

		// Dump the decker
		if (g_pChar.m_nHealthPhysical < 1)
			DoDumpDecker(DUMP_DEATH);
		else
			DoDumpDecker(DUMP_DECK_DAMAGE);
		return;
	}

	// Reset damage
	g_pChar.m_nDamageMental = 0;
	g_pChar.m_nDamageDeck = 0;

	//----------------------
	// Handle node programs
	//----------------------
	g_pChar.m_pSystem.m_olAreaList.forEach(pArea => {
		pArea.m_olNodeList.forEach(pNode => {
			// Check silence
			if (pNode.m_nActiveSilenceLevel) {
				pNode.m_nActiveSilenceLevel--;
				if (pNode.m_nActiveSilenceLevel === 0)
					MV.l_MessageView.AddMessage("Node "+pNode.m_szName+" is no longer silenced.", ORANGE);
			}

			// Check smoke
			if (pNode.m_nActiveSmokeLevel) {
				pNode.m_nActiveSmokeLevel--;
				if (pNode.m_nActiveSmokeLevel === 0)
					MV.l_MessageView.AddMessage("Node "+pNode.m_szName+" is no longer smoked.", ORANGE);
			}
		});
	});

	//-----------------------
	// Handle boost programs
	//-----------------------
	if (g_pChar.m_pActiveBoost !== null) {
		g_pChar.m_pActiveBoost.m_nLoadedRating--;
		if (g_pChar.m_pActiveBoost.m_nLoadedRating === 0) {
			// Crash the program
			MV.l_MessageView.AddMessage("Your boost program "+g_pChar.m_pActiveBoost.m_szName+" has expired.", RED);
			DoRemoveProgram(g_pChar.m_pActiveBoost);
			MV.UpdateActiveBar();
		} else {
			// Just update it
			MV.l_tProgramList.redraw();
		}
	}

	//---------------------------
	// Check for system shutdown
	//---------------------------
	// If the system is in red alert and the external alarm system has not been deactivated,
	// then there is a chance that the system may be taken offline.
	if (g_pChar.m_pSystem.m_nAlert === ALERT_RED && g_pChar.m_pSystem.m_nTurnsUntilCrash === 0 && !g_pChar.m_pSystem.m_bExternalAlarmsDeactivated) {
		// Chance of shutdown relative to system level - .1% per system rating per turn
		if (Random(1000) < g_pChar.m_pSystem.m_nRating) {
			// System alert has been noticed. System will be taken offline in 15*#Areas seconds (turns)
			MV.PlayGameSound(SOUND_SHUTDOWN_COMMENCE);

			g_pChar.m_pSystem.m_nTurnsUntilCrash = Math.ceil(g_pChar.m_pSystem.m_nRating/4) * 15;
			MV.l_MessageView.AddMessage("System shutdown commencing. System will be offline in "+g_pChar.m_pSystem.m_nTurnsUntilCrash+" seconds.", RED);
			MV.l_abAlert.RedrawWindow();
		}
	} else if (g_pChar.m_pSystem.m_nTurnsUntilCrash) {
		// Check for shutdown in progress
		g_pChar.m_pSystem.m_nTurnsUntilCrash --;

		if (g_pChar.m_pSystem.m_nTurnsUntilCrash === 30)
			MV.l_MessageView.AddMessage("30 seconds until system shutdown.", RED);
		else if (g_pChar.m_pSystem.m_nTurnsUntilCrash === 10)
			MV.l_MessageView.AddMessage("10 seconds until system shutdown.", RED);
		else if (g_pChar.m_pSystem.m_nTurnsUntilCrash === 0) {
			// Time for shutdown
			DoDumpDecker(DUMP_SYS_OFFLINE);
			return;
		}
	}

	//-------------------------
	// Handle ICE reactivation
	//-------------------------
	if (g_pChar.m_pSystem.m_olDeadIceList.length > 0) {
		// Check the reactivate time
		if (g_pChar.m_pSystem.m_nIceReactivateTime === 0) {
			// Reset it
			g_pChar.m_pSystem.SetReactivateTime(false);
		} else {
			// Just decrement
			g_pChar.m_pSystem.m_nIceReactivateTime--;

			if (g_pChar.m_pSystem.m_nIceReactivateTime === 0) {
				// Time to reactivate something
				for (;;) {
					// Remove the lead ice from the list
					let pIce = g_pChar.m_pSystem.m_olDeadIceList.shift();

					// See if his area ice portal is active
					if (pIce.m_pHomeNode.m_pParentArea.m_pIceIONode !== null) {
						// Activate this ice
						pIce.m_nHealth = MAX_HEALTH;
						pIce.m_bBypassed = false;
						pIce.m_nSlowLevel = 0;
						pIce.m_bSkippedLastTurn = false;
						pIce.m_nConfusionLevel = 0;
						pIce.m_nWeakenLevel = false;
						pIce.m_nVirusLevel = false;
						pIce.m_pCurrentNode = pIce.m_pHomeNode.m_pParentArea.m_pIceIONode;
						if (pIce.m_nType === ICE_PROBE || pIce.m_bResponse)
							pIce.m_nState = STATE_SEARCHING;
						else
							pIce.m_nState = STATE_MOVING;
						pIce.m_bWasAccessed = false;
						pIce.m_pTargetNode = pIce.m_pHomeNode;

						g_pChar.m_pSystem.m_olIceList.push(pIce);

						pIce.DoMove(DIR_NONE);
						break;
					} else {
						// Forget about this ice
					}

					// If the ice list is empty, we are done
					if (g_pChar.m_pSystem.m_olDeadIceList.length === 0)
						break;
				}

				// If the dead ice list is not empty, reset the time
				if (g_pChar.m_pSystem.m_olDeadIceList.length > 0)
					g_pChar.m_pSystem.SetReactivateTime(true);
			}
		}
	}

	//--------------
	// Handle clock
	//--------------
	g_pChar.m_nRunTime++;
	MV.l_cvClock.update();

	//--------------------
	// Update other items
	//--------------------
	// Enable the buttons
	MV.UpdateControls();
	MV.UpdateTargetInfo(); // In case ice was harmed by virus or confusion
	MV.UpdateNodeIcons();
	MV.l_MessageView.AddSeparator();

	Anim.run();
}



function AttemptNodeAccess() {
	// See if there is a guardian or active black ice present
	let pGuardIce = null;
	g_pChar.m_olCurrentIceList.forEach(pIce => {
		// Is this a guardian
		if (pIce.m_nType === ICE_GUARDIAN && pIce.m_pHomeNode === pIce.m_pCurrentNode) {
			// Always use guardian ice if present
			pGuardIce = pIce;
		} else if (pIce.m_nState === STATE_GUARDING && pIce.m_nType === ICE_ATTACK) {
			// Use the highest rated guarding black ice only if no guardian is present
			if ( pGuardIce !== null && pGuardIce.m_nType === ICE_GUARDIAN ) return;

			// This is a guarding black ice. Use the highest rated if no guardian is present
			if ( pGuardIce === null || pGuardIce.GetEffectiveRating(RATING_SENSORS, false) < pIce.GetEffectiveRating(RATING_SENSORS, false) )
				pGuardIce = pIce;
		}
	});

	// If no ice, or if we have bypassed it, we can access
	if (pGuardIce === null || pGuardIce.m_bBypassed)
		return true;

	// See if there is a hide program active
	if (g_pChar.m_pActiveHide === null) {
		MV.l_MessageView.AddMessage(pGuardIce.m_szName+" blocks your access.", BLACK);
	} else {
		// Try to use the hide program to bypass the ice
		if (DoRunProgramVsIce(g_pChar.m_pActiveHide, pGuardIce)) {
			// Hide succeeded. Print out a message saying so
			MV.l_MessageView.AddMessage(pGuardIce.m_szName+" was successfully bypassed by the "+g_pChar.m_pActiveHide.m_szName+" program.", BLACK);
			return true;
		} else {
			// We failed. Print out a message saying so
			MV.l_MessageView.AddMessage(pGuardIce.m_szName+" was not fooled by "+g_pChar.m_pActiveHide.m_szName+" program.", BLACK);
			pGuardIce.m_bWasAccessed = true;
		}
	}
	return false;
}

function DoMove(nDir) {
	// Make sure that direction is open
	if (g_pChar.m_pCurrentNode.m_pAdjNode[nDir] === null)
		return;

	// See if there is ICE blocking this direction. Find the gateway guarding the corresponding direction, if any
	let pIce = g_pChar.m_olCurrentIceList.find(p => p.m_nType === ICE_GATEWAY && p.m_nSubType === nDir && p.m_pHomeNode === p.m_pCurrentNode);
	if (pIce && !pIce.m_bBypassed) {
		// There is a undeceived gateway
		// If we have a HIDE program active, try it
		if (g_pChar.m_pActiveHide !== null) {
			// Try to use the hide program to bypass the ice
			if (DoRunProgramVsIce(g_pChar.m_pActiveHide, pIce)) {
				// Hide succeeded. Print out a message saying so
				MV.l_MessageView.AddMessage(pIce.m_szName+" was successfully bypassed by the "+g_pChar.m_pActiveHide.m_szName+" program.", BLACK);

				// Continue on to move code below.
			} else {
				// We failed. Print out a message saying so
				MV.l_MessageView.AddMessage(pIce.m_szName+" was not fooled by the "+g_pChar.m_pActiveHide.m_szName+" program.", BLACK);
				pIce.m_bWasAccessed = true;

				DoEndPlayerTurn();
				return;
			}
		} else {
			// Put out a message and mark the ice as needing to query
			MV.l_MessageView.AddMessage(pIce.m_szName+" blocks you passage.", BLACK);

			DoEndPlayerTurn();
			return;
		}
	}

	DoLeaveNode();
	MV.PlayGameSound(SOUND_MOVE);
	DoEnterNode(g_pChar.m_pCurrentNode.m_pAdjNode[nDir], OppDir(nDir));

	// End the turn
	DoEndPlayerTurn();
}

function DoLeaveNode() {
	// Cancel any file transfer in progress (but not programs)
	if (g_pChar.m_pTransferFile !== null) {
		g_pChar.m_pTransferFile = null;
		MV.l_MessageView.AddMessage("File transfer cancelled.", BLACK);
		MV.UpdateBar(BAR_TRANSFER);
	}

	// Cancel any scan/eval in progress
	if (g_pChar.m_pActiveScan !== null) {
		g_pChar.m_pActiveScan = null;
		MV.UpdateNodeIcons();
	}

	// Cancel any client program execution
	if (g_pChar.m_nClientProgramStatus !== 0) {
		g_pChar.m_nClientProgramStatus = 0;
		MV.l_MessageView.AddMessage("Client program execution cancelled.", BLACK);
		MV.UpdateNodeIcons();
	}

	// Change the state of all ice in the node we are leaving
	g_pChar.m_olCurrentIceList.forEach(pIce => {
		switch (pIce.m_nState) {
			case STATE_MOVING:
				// Black ice moving. If not bypassed, they will want to query
				if (!pIce.m_bBypassed)
					pIce.m_nState = STATE_SEARCHING;
				break;
			case STATE_GUARDING_H:
				// Change them back to guarding
				pIce.m_nState = STATE_GUARDING;
				break;
			// All others stay the same
		}
	});
}

function DoEnterNode(pNode, nDirFrom) {
	// Generate a location for the player, and put him in it
	g_pChar.m_ptNodeLoc = pNode.ChooseLocation(nDirFrom);
	g_pChar.m_pCurrentNode = pNode;

	// Choose locations for decoys
	for (let i=0; i<g_pChar.m_nDecoyCount; i++)
		g_pChar.m_ptDecoyLocation[i] = pNode.ChooseLocation(nDirFrom);

	// Clear the targetted ice
	g_pChar.m_pTargettedIce = null;
	MV.UpdateTargetInfo();

	// Clear the highest deceived ICE
	g_pChar.m_nHighestDeceivedIce = 0;

	// Mark the node as mapped
	g_pChar.m_pCurrentNode.m_bMapped = true;

	// If mapper hardware installed, mark adjacent nodes as mapped
	if (g_pChar.m_nHardware[HW_MAPPER]>0)
		for (let i = 0; i < 4; i++)
			if (g_pChar.m_pCurrentNode.m_pAdjNode[i] !== null)
				g_pChar.m_pCurrentNode.m_pAdjNode[i].m_bMapped = true;

	// Build an ICE list for the node
	g_pChar.m_olCurrentIceList = [];
	g_pChar.m_pSystem.m_olIceList.forEach(pIce => {
		if (pIce.m_pCurrentNode === pNode) {
			g_pChar.m_olCurrentIceList.push(pIce);

			// Reset some flags on the ICE
			pIce.m_bWasAccessed = false;
			pIce.m_bBypassed = false;
		}
	});

	// If we have been traced, mark the ice as hostile
	if (g_pChar.m_bTraced)
		MarkIceAsHostile();

	// Update the node access buttons
	MV.UpdateNodeAccessButtons();

	// Output a message
	MV.l_MessageView.AddMessage("Entering node "+pNode.m_szName+".", BLACK);

	// Redraw the node
	MV.l_NodeView.RedrawWindow();

	// Redraw the map
	MV.l_MapView.DoMove();

	// Redraw the node name
	MV.l_nbNodeName.set(g_pChar.m_pCurrentNode.m_szName);

	// Update the controls
	MV.UpdateControls();
}

