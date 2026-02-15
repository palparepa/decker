"use strict";

// character.js


const g_szHardwareName = [
	"Chip Burner",
	"Surge Suppressor",
	"Neural Damper",
	"Trace Monitor",
	"Bio Monitor",
	"High Bandwidth Bus",
	"Proximity Mapper",
	"Design Assistant",
	"AntiTrace Proxy",
];

const g_bInitialProgramFlag = [
	true,	// PROGRAM_ATTACK
	false,	// PROGRAM_ATTACK_A
	false,	// PROGRAM_ATTACK_P
	false,	// PROGRAM_SLOW
	false,	// PROGRAM_VIRUS
	true,	// PROGRAM_SILENCE
	false,	// PROGRAM_CONFUSE
	false,	// PROGRAM_WEAKEN
	false,	// PROGRAM_SHIELD
	true,	// PROGRAM_SMOKE
	false,	// PROGRAM_DECOY
	true,	// PROGRAM_MEDIC
	true,	// PROGRAM_ARMOR
	true,	// PROGRAM_HIDE
	true,	// PROGRAM_DECEIVE
	false,	// PROGRAM_RELOCATE
	true,	// PROGRAM_ANALYZE
	true,	// PROGRAM_SCAN
	true,	// PROGRAM_EVALUATE
	true,	// PROGRAM_DECRYPT
	false,	// PROGRAM_REFLECT
];



function Character() {

	// Game settings
	this.m_bTooltips = false; // Tooltips enabled
	this.m_bIronMan = false; // Ironman Mode

	//------------------
	// Basic Attributes
	//------------------
	this.m_szName = "";				// Name
	this.m_nCredits = 100;			// Money
	this.m_nLifestyle = LS_STREET;	// Lifestyle
	this.m_nRepLevel = 0;			// Reputation Level
	this.m_nRepPoints = 0;			// Reputation Points

	// Character Skills
	this.m_nAttackSkill = 1;
	this.m_nDefenseSkill = 1;
	this.m_nStealthSkill = 1;
	this.m_nAnalysisSkill = 1;
	this.m_nProgrammingSkill = 1;
	this.m_nChipDesignSkill = 1;
	this.m_nSkillPoints = 0; // Skill points to increase skills

	// Other Attributes
	this.m_nImage = 0; // Image in matrix (avatar)
	this.m_bBackdoor = []; // Backdoors
	this.m_bSystemAlerts = []; // Systems in alert


	//------------------
	// Deck Components
	//------------------
	this.m_nChip = []; // Chips
	this.m_nChip[CHIP_CPU] = 1;
	this.m_nChip[CHIP_ATTACK] = 1;
	this.m_nChip[CHIP_DEFENSE] = 1;
	this.m_nChip[CHIP_STEALTH] = 1;
	this.m_nChip[CHIP_ANALYSIS] = 1;
	this.m_nChip[CHIP_COPROCESSOR] = 1;
	this.m_nHardware = []; // Hardware
	this.m_nHardware[HW_CHIP_BURNER	] = 0;
	this.m_nHardware[HW_SURGE_SUPP	] = 0;
	this.m_nHardware[HW_NEURAL_DAMPER] = 0;
	this.m_nHardware[HW_TRACE_MONITOR] = 0;
	this.m_nHardware[HW_BIO_MONITOR	] = 0;
	this.m_nHardware[HW_HIGH_BW_BUS	] = 0;
	for (let i = 0; i<NUM_HW_RESERVED; i++)
		this.m_nHardware[i] = 0;

	// Software
	this.m_olSoftware = [];
	this.m_nCurrentLoad = 0;
	this.m_nLoadStatus = 0;

	// Default Programs
	this.m_pDefAttackProgram = null;	// Default attack program
	this.m_pDefArmorProgram = null;		// Default armor program
	this.m_pDefShieldProgram = null;	// Default shield program
	this.m_pDefHideProgram = null;		// Default hide program
	this.m_pDefReflectProgram = null;	// Default reflect program

	//----------------------
	// Contract Information
	//----------------------
	this.m_olContracts = []; // Available Contracts
	this.m_pCurrentContract = null; // Current Contract

	//------------------
	// Projects
	//------------------
	this.m_olSourceCode = []; // Source Code

	// Current project
	this.m_nProjectType = -1;
	this.m_nProjectClass = 0;
	this.m_nProjectRating = 0;
	this.m_nProjectInitialTime = 0;
	this.m_nProjectTimeLeft = 0;

	// Chip being burned
	this.m_pChipBurning = null;
	this.m_nChipBurnTimeLeft = 0;

	//---------------
	// Items at Shop
	//---------------
	this.m_olShopList = [];

	// Item on order
	this.m_nOrderItemType = -1;
	this.m_nOrderItemClass = 0;
	this.m_nOrderItemRating = 0;
	this.m_nOrderTimeLeft = 0;

	//------------------
	// Game State
	//------------------
	// Game time
	this.m_nDayOfMonth = 0;
	this.m_nMonth = 0;
	this.m_nYear = 2132;
	this.m_nDayOfWeek = 0;

	this.m_bOnRun = false;	// Are we on a run?
	this.m_nRunTime = 0;	// Current time in the run (seconds)
	this.m_dwRunFlags = 0;	// Flags for use during run

	// Current health
	this.m_nHealthPhysical = MAX_HEALTH;
	this.m_nHealthMental = 0;
	this.m_nHealthDeck = 0;

	// Damage (temporary)
	this.m_nDamageMental = 0;
	this.m_nDamageDeck = 0;

	this.m_pSystem = null;					// Current System
	this.m_pCurrentNode = null;				// The node we are in
	this.m_ptNodeLoc = new Point(0,0);		// Location within the node

	this.m_pTargettedIce = null;	// ICE which is targetted
	this.m_olCurrentIceList = [];	// ICE list for current node
	this.m_nHighestDeceivedIce = 0;	// Highest rating of ICE deceived

	// Active Programs
	this.m_pActiveArmor = null;
	this.m_pActiveShield = null;
	this.m_pActiveHide = null;
	this.m_pActiveScan = null;
	this.m_pActiveReflect = null;
	this.m_pActiveBoost = null;
	this.m_nDecoyCount = 0;
	this.m_ptDecoyLocation = [];
	this.m_nClientProgramStatus = 0;

	// Trace information
	this.m_pTraceIce = null;		// The ice that started the trace
	this.m_nTraceInitialTime = 0;	// Total time for the trace to complete
	this.m_nTraceTurnsLeft = 0;		// Number of turns left on trace
	this.m_nTraceType = 0;			// Type of trace (Use trace sub-types)
	this.m_bTraced = false;			// Have we been traced

	// Transfer details
	this.m_pTransferProgram = null;
	this.m_pTransferFile = null;
	this.m_nTransferInitialTime = 0;
	this.m_nTransferTurnsLeft = 0;
	this.m_nFileTransferType = 0; // Download or edit

	// Scan/Eval status
	this.m_nCurrentScanMP = 0;
	this.m_posScanFile = null;

	this.calcCurrentLoad();
};

Character.prototype.CreateNew = function(nBonus) {
	// Adjust for bonuses
	if (nBonus === BONUS_SKILLS) {
		this.m_nAttackSkill = 2;
		this.m_nDefenseSkill = 2;
		this.m_nStealthSkill = 2;
		this.m_nAnalysisSkill = 2;
		this.m_nProgrammingSkill = 2;
		this.m_nChipDesignSkill = 2;
	} else if (nBonus === BONUS_HARDWARE) {
		this.m_nChip[CHIP_CPU] = 2;
		this.m_nChip[CHIP_ATTACK] = 2;
		this.m_nChip[CHIP_DEFENSE] = 2;
		this.m_nChip[CHIP_STEALTH] = 2;
		this.m_nChip[CHIP_ANALYSIS] = 2;
		this.m_nChip[CHIP_COPROCESSOR] = 2;
	} else if (nBonus === BONUS_MONEY) {
		this.m_nCredits = 2000;
	}

	// Create initial programs
	for (let nType = 0; nType < NUM_PROGRAMS; nType++) {
		if (!g_bInitialProgramFlag[nType]) continue;

		let pProgram = Program.create(nType, (nBonus === BONUS_SOFTWARE) ? 2 : 1);

		pProgram.m_bLoadByDefault = true;
		this.m_olSoftware.push(pProgram);

		if (nType === PROGRAM_ATTACK)
			this.m_pDefAttackProgram = pProgram;
		else if (nType === PROGRAM_ARMOR)
			this.m_pDefArmorProgram = pProgram;
		else if (nType === PROGRAM_SHIELD)
			this.m_pDefShieldProgram = pProgram;
		else if (nType === PROGRAM_HIDE)
			this.m_pDefHideProgram = pProgram;
		else if (nType === PROGRAM_REFLECT)
			this.m_pDefReflectProgram = pProgram;
	}

	// Generate initial contracts
	this.GenerateContracts(true);

	// Generate initial shop items
	this.GenerateShopItems();
}

Character.prototype.GetLifestyleString = function() {
	return g_szLifestyleString[this.m_nLifestyle];
}

Character.prototype.calcCurrentLoad = function() {
	this.m_nCurrentLoad = 0;

	this.m_olSoftware.forEach(pProgram => {
		if (!this.m_bOnRun) {
			// Update loaded rating
			if (pProgram.m_bLoadByDefault) {
				pProgram.m_nLoadedRating = pProgram.m_nRating;
			} else {
				pProgram.m_nLoadedRating = 0;
			}
		}
		if (pProgram.m_nLoadedRating!=0) {
			this.m_nCurrentLoad += pProgram.GetSize();
		}
	});

	// Get the load modifier
	let [nLight, nHeavy, nMax] = this.GetLoadRatings();

	if (this.m_nCurrentLoad < nLight)
		this.m_nLoadStatus = LS_LIGHT;
	else if (this.m_nCurrentLoad > nHeavy)
		this.m_nLoadStatus = LS_HEAVY;
	else
		this.m_nLoadStatus = LS_NORMAL;
}

// returns load ratings. Array [light, normal, heavy]
Character.prototype.GetLoadRatings = function() {
	let nSum = this.m_nChip[CHIP_CPU] + Math.min(this.m_nChip[CHIP_COPROCESSOR], this.m_nChip[CHIP_CPU]);

	return [ 10*nSum, 20*nSum, 30*nSum ];
}


// bFirst: if true, generates one extra contract, as easy as possible
Character.prototype.GenerateContracts = function(bFirst) {
	// Generate 1..3+(Rep/5) contracts (1 = 1..3, 5 = 1..4, etc.)
	let nMax = 3 + Math.floor(this.m_nRepLevel/5);
	let nCount = 1 + Random(nMax);

	// Generate up to the maximum number
	if (nCount + this.m_olContracts.length > nMax)
		nCount = nMax - this.m_olContracts.length;

	if (bFirst) {
		let pContract = new Contract;
		pContract.Generate(true);
		this.m_olContracts.push(pContract);
	}
	while (nCount-- > 0) {
		let pContract = new Contract;
		pContract.Generate();
		this.m_olContracts.push(pContract);
	}
}

Character.prototype.ClearContracts = function() {
	this.m_olContracts = [];
}

Character.prototype.ClearCurrentContract = function() {
	// If no contract, nothing to do
	if (this.m_pCurrentContract === null) return;

	// If this is a 'run program' contract, delete the client program(s)
	if (this.m_pCurrentContract.m_nType === CONT_RUN_PROGRAM) {
		for (let i=this.m_olSoftware.length-1; i>=0; i--) {
			if (this.m_olSoftware[i].m_nClass === PROGRAM_CLIENT)
				this.m_olSoftware.splice(i,1);
		}
		this.calcCurrentLoad();
	}

	// Delete the contract
	this.m_pCurrentContract = null;
}



// Generate initial shop items
Character.prototype.GenerateShopItems = function() {
	let iCount;

	// Clear out the old items
	this.ClearShopItems();

	//-------------------
	// Generate software
	//-------------------
	// Get number to have on sale (3d4)
	iCount = 3 + Random(4) + Random(4) + Random(4);

	// Create the items
	for (let i=0; i<iCount; i++) {
		// Allocate a new item
		let pItem = new ShopItem;

		// Generate until we get a non-duplicate
		do {
			pItem.Generate(IT_SOFTWARE);
		} while (this.FindShopItem(pItem));

		// Add the item to the list
		this.m_olShopList.push(pItem);
	}

	//-------------------
	// Generate hardware
	//-------------------
	// Get number to have on sale (1d4)
	iCount = 1 + Random(4);

	// Create the items
	for (let i=0; i<iCount; i++) {
		// Allocate a new item
		let pItem = new ShopItem;

		// Generate until we get a non-duplicate
		do {
			pItem.Generate(IT_HARDWARE);
		} while (this.FindShopItem(pItem));

		// Add the item to the list
		this.m_olShopList.push(pItem);
	}

	//-------------------
	// Generate chips
	//-------------------
	// Get number to have on sale (2d4)
	iCount = 2 + Random(4) + Random(4);

	// Create the items
	for (let i=0; i<iCount; i++) {
		// Allocate a new item
		let pItem = new ShopItem;

		// Generate until we get a non-duplicate
		do  {
			pItem.Generate(IT_CHIP);
		} while (this.FindShopItem(pItem));

		// Add the item to the list
		this.m_olShopList.push(pItem);
	}
}

Character.prototype.ClearShopItems = function() {
	this.m_olShopList = [];
}

Character.prototype.FindShopItem = function(pItem) {
	let bFound = false;
	this.m_olShopList.forEach(pListItem => {
		if ( pItem.m_nType === pListItem.m_nType && pItem.m_nSubType === pListItem.m_nSubType && pItem.m_nRating === pListItem.m_nRating )
			bFound = true;
	});

	return bFound;
}

Character.prototype.FindProgram = function(nType, bLoaded=true) {
	let pHighestProgram = null;

	// Scan the software list
	// Look for the highest rated program of this type
	this.m_olSoftware.forEach(pProgram => {
		if (pProgram.m_nClass !== nType) return;

		if (bLoaded) { // Only consider loaded programs
			if (pProgram.m_nLoadedRating <= 0) return;
			if ( pHighestProgram === null || pProgram.m_nLoadedRating > pHighestProgram.m_nLoadedRating )
				pHighestProgram = pProgram;
		} else { // Consider all programs
			if ( pHighestProgram === null || pProgram.m_nRating > pHighestProgram.m_nRating )
				pHighestProgram = pProgram;
		}
	});

	return pHighestProgram;
}


Character.prototype.GetEffectiveRating = function(nType) {
	let nRating = 0;

	switch (nType) {
		case RATING_ATTACK:
			nRating = Math.min(this.m_nChip[CHIP_ATTACK], this.m_nChip[CHIP_CPU]) + this.m_nAttackSkill;
			if (this.m_pCurrentNode.m_nActiveSmokeLevel)
				nRating -= 4;
			if (this.m_pActiveBoost !== null && this.m_pActiveBoost.m_nClass === PROGRAM_ATTACK_BOOST)
				nRating += 3;
			break;
		case RATING_DEFENSE:
			nRating = Math.min(this.m_nChip[CHIP_DEFENSE], this.m_nChip[CHIP_CPU]) + this.m_nDefenseSkill;
			if (this.m_pCurrentNode.m_nActiveSmokeLevel)
				nRating += 4;
			if (this.m_pActiveBoost !== null && this.m_pActiveBoost.m_nClass === PROGRAM_DEFENSE_BOOST)
				nRating += 3;
			break;
		case RATING_STEALTH:
			nRating = Math.min(this.m_nChip[CHIP_STEALTH], this.m_nChip[CHIP_CPU]) + this.m_nStealthSkill;
			if (this.m_pCurrentNode.m_nActiveSmokeLevel)
				nRating += 4;
			if (this.m_pActiveBoost !== null && this.m_pActiveBoost.m_nClass === PROGRAM_STEALTH_BOOST)
				nRating += 3;
			if (this.m_bTraced) nRating -= 4; // If traced, reduce the rating
			break;
		case RATING_ANALYSIS:
			nRating = Math.min(this.m_nChip[CHIP_ANALYSIS], this.m_nChip[CHIP_CPU]) + this.m_nAnalysisSkill;
			if (this.m_pCurrentNode.m_nActiveSmokeLevel)
				nRating -= 4;
			if (this.m_pActiveBoost !== null && this.m_pActiveBoost.m_nClass === PROGRAM_ANALYSIS_BOOST)
				nRating += 3;
			break;
	}

	// Modify by deck load
	if (this.m_nLoadStatus === LS_LIGHT)
		nRating += 1;
	else if (this.m_nLoadStatus === LS_HEAVY)
		nRating -= 2;

	// If running a client program, reduce all ratings
	if (this.m_nClientProgramStatus !== 0)
		nRating -= 3;

	// Modify by deck condition - half normal
	nRating += Math.floor( GetConditionModifier(this.m_nHealthDeck) / 2 );

	// Modify by physical condition (Use lower of stun/lethal)
	nRating += GetConditionModifier( Math.min(this.m_nHealthMental, this.m_nHealthPhysical) );

	return nRating;
}

function TotalPoints(nSkill) {
	return (nSkill * (nSkill-1)) / 2;
}

Character.prototype.GetEffectiveLevel = function() {
	// Compute the total skill points earned
	let nTotal = this.m_nSkillPoints;
	nTotal += TotalPoints(this.m_nAttackSkill);
	nTotal += TotalPoints(this.m_nDefenseSkill);
	nTotal += TotalPoints(this.m_nStealthSkill);
	nTotal += TotalPoints(this.m_nAnalysisSkill);
	nTotal += TotalPoints(this.m_nProgrammingSkill);
	nTotal += TotalPoints(this.m_nChipDesignSkill);

	// Divide the total by 6 to get average
	nTotal = Math.floor( nTotal/6 );

	// Now, compute the average skill level if we divided the skills evenly
	let nLevel = 1;
	while (nTotal >= nLevel) {
		nTotal -= nLevel;
		nLevel++;
	}

	return nLevel;
}

Character.prototype.GetCurrentItemLevel = function(nType, nSubType) {
	if (nType === IT_SOFTWARE) {
		// Look for the highest rated program of this type
		let nMax = 0;
		this.m_olSoftware.forEach(pProgram => {
			if ( pProgram.m_nClass === nSubType && pProgram.m_nRating > nMax )
				nMax = pProgram.m_nRating;
		});
		return nMax;
	} else if (nType === IT_HARDWARE) {
		return this.m_nHardware[nSubType];
	} else if (nType === IT_CHIP) {
		return this.m_nChip[nSubType];
	} else {
		return 0; // shouldn't happen
	}
}


// Executes "then" if player survives. Closes everything and restarts if they die.
Character.prototype.PassTime = function(nDays, then) {
	let endGame = false;
	let msgs = [];

	// Update the current game time
	this.m_nDayOfMonth += nDays;
	while ( this.m_nDayOfMonth >= GetDays(this.m_nMonth,this.m_nYear) ) {
		this.m_nDayOfMonth -= GetDays(this.m_nMonth,this.m_nYear);
		this.m_nMonth++;
		if (this.m_nMonth === 12) {
			this.m_nMonth = 0;
			this.m_nYear++;
		}

		// Reduce system backdoor times
		this.m_bBackdoor.forEach((val,idx,arr) => {
			if (val > 0)
				arr[idx]--;
		});

		// Collect rent
		let txtMonth = "-- End of "+g_szMonthNames[(g_pChar.m_nMonth+11)%12]+" --\n\n";
		if (this.m_nCredits >= g_nLifestyleMonthlyCost[this.m_nLifestyle]) {
			this.m_nCredits -= g_nLifestyleMonthlyCost[this.m_nLifestyle];

			msgs.push(txtMonth+"Your monthly rent of "+g_nLifestyleMonthlyCost[this.m_nLifestyle]+"cr has been collected.");
		} else {
			while (this.m_nCredits < g_nLifestyleMonthlyCost[this.m_nLifestyle]) {
				if (this.m_nLifestyle === 0) {
					msgs.push(txtMonth+"You are broke. Some thugs come to 'repossess' all of your possessions, including your cyberdeck.\nGame over.");
					endGame = true;
					break;
				} else {
					this.m_nLifestyle--;
				}
			}
			if (endGame) break;

			this.m_nCredits -= g_nLifestyleMonthlyCost[this.m_nLifestyle];
			msgs.push(txtMonth+"You do not have enough money for rent. Your lifestyle has been downgraded to "+this.GetLifestyleString()+".\n\nYour new monthly rent of "+g_nLifestyleMonthlyCost[this.m_nLifestyle]+"cr has been collected.");
		}
	}

	if (msgs.length) {
		Popup.alert(msgs).then(() => {
			if (endGame) {
				Popup.closeAll();
				Popup.welcome();
				return;
			}
			this.PassTime2(nDays, then);
		});
	} else {
		this.PassTime2(nDays, then);
	}
}

Character.prototype.PassTime2 = function(nDays, then) {
	let msgs = [];

	// Update available contract times
	let toRemove = [];
	this.m_olContracts.forEach((pContract,i,arr) => {
		if (pContract.m_nDaysLeft <= nDays) {
			// Contract expired. Possibly create a new one to replace it
			if (Random(2)===0) {
				let pCont = new Contract;
				pCont.Generate();
				arr[i] = pCont;
			} else {
				// Delete it
				toRemove.unshift(i);
			}
		} else {
			pContract.m_nDaysLeft -= nDays;

			// Increase pay by 10% per day
			for (let i=0; i<nDays; i++)
				pContract.m_nPay += Math.floor(pContract.m_nPay / 10);
		}
	});
	toRemove.forEach(i => g_pChar.m_olContracts.splice(i,1));

	// Update current contract deadline
	if (this.m_pCurrentContract !== null) {
		if (this.m_pCurrentContract.m_nDaysLeft <= nDays) {
			// Contract failed
			let szTxt = "The deadline for your contract has passed. Your reputation has suffered as a result.";

			this.m_nRepPoints -= this.m_pCurrentContract.m_nDifficulty;
			if (this.m_nRepPoints < 0)
				this.m_nRepPoints = 0;

			if ( this.m_nRepLevel > 0 && this.m_nRepPoints < CalcRepPointsForNextLevel(this.m_nRepLevel-1) ) {
				this.m_nRepLevel--;
				szTxt += "\n\nFalls to " + g_szRepLevelString[g_pChar.m_nRepLevel] + ".";
			}

			msgs.push(szTxt);

			// Remove the contract
			this.ClearCurrentContract();
		} else {
			this.m_pCurrentContract.m_nDaysLeft -= nDays;
		}
	}

	// Update day of week
	this.m_nDayOfWeek += nDays;

	// If new week, generate new contracts and shop items
	if (this.m_nDayOfWeek >= 7) {
		this.m_nDayOfWeek %= 7;

		this.GenerateShopItems();
		this.GenerateContracts();

		msgs.push("New contracts and shop items available.");
	}

	if (msgs.length) {
		Popup.alert(msgs).then(() => {
			this.PassTime3(nDays, then);
		});
	} else {
		this.PassTime3(nDays, then);
	}
}

Character.prototype.PassTime3 = function(nDays, then) {
	// Update cooking chip
	if (this.m_pChipBurning !== null) {
		this.m_nChipBurnTimeLeft -= (nDays * this.m_nHardware[HW_CHIP_BURNER]);
		if (this.m_nChipBurnTimeLeft <= 0) {
			// Chip burn complete
			let szTxt = "Your new Rating "+this.m_pChipBurning.m_nRating+" "+GetChipName(this.m_pChipBurning.m_nClass)+" chip is done. Do you wish to install it? (Old chip is rating "+this.m_nChip[this.m_pChipBurning.m_nClass]+")";

			Popup.confirm(szTxt).then(R => {
				if (R) {
					this.m_nChip[this.m_pChipBurning.m_nClass] = this.m_pChipBurning.m_nRating;
					szTxt = "Chip has been installed.";
				} else {
					szTxt = "Chip has been discarded.";
				}
				Popup.alert(szTxt).then(() => {
					this.m_pChipBurning = null;
					this.PassTime4(nDays, then);
				});
				return;
			});
			return;
		}
	}
	this.PassTime4(nDays, then);
}

Character.prototype.PassTime4 = function(nDays, then) {
	let msg = null;

	// Update any shop orders
	if (this.m_nOrderItemType !== -1) {
		this.m_nOrderTimeLeft -= nDays;

		if (this.m_nOrderTimeLeft <= 0) {
			msg = "Your order has arrived.";

			if (this.m_nOrderItemType === IT_SOFTWARE) {
				// Create a new program
				let pProgram = Program.create(this.m_nOrderItemClass, this.m_nOrderItemRating);
				this.m_olSoftware.push(pProgram);
			} else if (this.m_nOrderItemType === IT_CHIP) {
				this.m_nChip[this.m_nOrderItemClass] = this.m_nOrderItemRating;
			} else { //IT_HARDWARE
				this.m_nHardware[this.m_nOrderItemClass] = this.m_nOrderItemRating;
			}

			// Clear the order
			this.m_nOrderItemType = -1;
		}
	}

	// Update system alerts
	this.m_bSystemAlerts.forEach((val,idx,arr) => {
		if (val > nDays)
			arr[idx] -= nDays;
		else
			arr[idx] = 0;
	});

	if (msg) {
		Popup.alert(msg).then(() => {
			if (then) then();
		});
	} else {
		if (then) then();
	}
}




Character.prototype.Save = function(Buffer) {
	// Basic Attributes
	Buffer.addString(this.m_szName);
	Buffer.addInteger(this.m_bIronMan);
	Buffer.addInteger(this.m_bTooltips);
	Buffer.addInteger(this.m_nCredits);
	Buffer.addInteger(this.m_nLifestyle);
	Buffer.addInteger(this.m_nRepLevel);
	Buffer.addInteger(this.m_nRepPoints);
	Buffer.addInteger(this.m_nAttackSkill);
	Buffer.addInteger(this.m_nDefenseSkill);
	Buffer.addInteger(this.m_nStealthSkill);
	Buffer.addInteger(this.m_nAnalysisSkill);
	Buffer.addInteger(this.m_nProgrammingSkill);
	Buffer.addInteger(this.m_nChipDesignSkill);
	Buffer.addInteger(this.m_nSkillPoints);
	Buffer.addInteger(this.m_nImage);
	Buffer.addByteArray(this.m_bBackdoor, NUM_CORP);
	Buffer.addByteArray(this.m_bSystemAlerts, NUM_CORP);

	// Chips
	for (let i=0; i<NUM_CHIPS; i++)
		Buffer.addInteger(this.m_nChip[i]);

	// Hardware
	for (let i=0; i<NUM_HW_RESERVED; i++)
		Buffer.addInteger(this.m_nHardware[i]);

	// Software
	Buffer.addWord(this.m_olSoftware.length);
	this.m_olSoftware.forEach(pProgram => {
		// Write the program
		pProgram.Save(Buffer);
	});
	// No need to write current load or load status

	// Default Programs
	Buffer.addElement(this.m_pDefAttackProgram, this.m_olSoftware);
	Buffer.addElement(this.m_pDefArmorProgram, this.m_olSoftware);
	Buffer.addElement(this.m_pDefShieldProgram, this.m_olSoftware);
	Buffer.addElement(this.m_pDefHideProgram, this.m_olSoftware);
	Buffer.addElement(this.m_pDefReflectProgram, this.m_olSoftware);

	// Contracts
	Buffer.addWord(this.m_olContracts.length);
	this.m_olContracts.forEach(pContract => {
		// Write the program
		pContract.Save(Buffer);
	});
	if (this.m_pCurrentContract === null)
		Buffer.addBoolean(false);
	else {
		Buffer.addBoolean(true);
		this.m_pCurrentContract.Save(Buffer);
	}

	// Source code
	Buffer.addWord(this.m_olSourceCode.length);
	this.m_olSourceCode.forEach(pSource => {
		// Write the source
		pSource.Save(Buffer);
	});

	// Current Project
	Buffer.addInteger(this.m_nProjectType);
	Buffer.addInteger(this.m_nProjectClass);
	Buffer.addInteger(this.m_nProjectRating);
	Buffer.addInteger(this.m_nProjectInitialTime);
	Buffer.addInteger(this.m_nProjectTimeLeft);

	// Chip being burned
	Buffer.addElement(this.m_pChipBurning, this.m_olSourceCode);
	Buffer.addInteger(this.m_nChipBurnTimeLeft);

	// Shop items
	Buffer.addWord(this.m_olShopList.length);
	this.m_olShopList.forEach(pItem => {
		// Write the source
		pItem.Save(Buffer);
	});

	// Item on order
	Buffer.addInteger(this.m_nOrderItemType);
	Buffer.addInteger(this.m_nOrderItemClass);
	Buffer.addInteger(this.m_nOrderItemRating);
	Buffer.addInteger(this.m_nOrderTimeLeft);

	// Game State
	Buffer.addInteger(this.m_nDayOfMonth);
	Buffer.addInteger(this.m_nMonth);
	Buffer.addInteger(this.m_nYear);
	Buffer.addInteger(this.m_nDayOfWeek);

	Buffer.addInteger(this.m_bOnRun);
	Buffer.addInteger(this.m_nRunTime);

	Buffer.addInteger(this.m_nHealthPhysical);
	Buffer.addInteger(this.m_nHealthMental);
	Buffer.addInteger(this.m_nHealthDeck);
	// Skip damage

	// System
	if (this.m_bOnRun) {
		this.m_pSystem.Save(Buffer);

		Buffer.addInteger(this.m_dwRunFlags);

		// Current node
		Buffer.addElement(this.m_pCurrentNode, this.m_pSystem.m_olNodeList);

		// Location in node
		Buffer.addPoint(this.m_ptNodeLoc);

		// Targetted Ice
		Buffer.addElement(this.m_pTargettedIce, this.m_pSystem.m_olIceList);

		Buffer.addInteger(this.m_nHighestDeceivedIce);

		// Skip current ice list - can rebuild

		// Active Programs
		Buffer.addElement(this.m_pActiveArmor, this.m_olSoftware);
		Buffer.addElement(this.m_pActiveShield, this.m_olSoftware);
		Buffer.addElement(this.m_pActiveHide, this.m_olSoftware);
		Buffer.addElement(this.m_pActiveScan, this.m_olSoftware);
		Buffer.addElement(this.m_pActiveReflect, this.m_olSoftware);
		Buffer.addElement(this.m_pActiveBoost, this.m_olSoftware);

		Buffer.addInteger(this.m_nDecoyCount);
		for (let i=0; i < this.m_nDecoyCount; i++)
			Buffer.addPoint(this.m_ptDecoyLocation[i]);

		Buffer.addInteger(this.m_nClientProgramStatus);

		// Trace information
		Buffer.addElement(this.m_pTraceIce, this.m_pSystem.m_olIceList);
		Buffer.addInteger(this.m_nTraceInitialTime);
		Buffer.addInteger(this.m_nTraceTurnsLeft);
		Buffer.addInteger(this.m_nTraceType);
		Buffer.addInteger(this.m_bTraced);

		// Transfer details
		Buffer.addElement(this.m_pTransferProgram, this.m_olSoftware);
		Buffer.addElement(this.m_pTransferFile, this.m_pCurrentNode.m_olFileList);
		Buffer.addInteger(this.m_nTransferInitialTime);
		Buffer.addInteger(this.m_nTransferTurnsLeft);
		Buffer.addInteger(this.m_nFileTransferType);

		// Scan/Eval status
		Buffer.addInteger(this.m_nCurrentScanMP);
		Buffer.addElement(this.m_posScanFile, this.m_pCurrentNode.m_olFileList);
	}
}


Character.prototype.Load = function(Buffer, version) {
	// Basic Attributes
	this.m_szName = Buffer.getString();
	if (version >= 10) {
		this.m_bIronMan = !!Buffer.getInteger();
		this.m_bTooltips = !!Buffer.getInteger();
	}
	this.m_nCredits = Buffer.getInteger();
	this.m_nLifestyle = Buffer.getInteger();
	this.m_nRepLevel = Buffer.getInteger();
	this.m_nRepPoints = Buffer.getInteger();
	this.m_nAttackSkill = Buffer.getInteger();
	this.m_nDefenseSkill = Buffer.getInteger();
	this.m_nStealthSkill = Buffer.getInteger();
	this.m_nAnalysisSkill = Buffer.getInteger();
	this.m_nProgrammingSkill = Buffer.getInteger();
	this.m_nChipDesignSkill = Buffer.getInteger();
	this.m_nSkillPoints = Buffer.getInteger();
	this.m_nImage = Buffer.getInteger();
	if (this.m_nImage >= MAX_AVATAR) this.m_nImage = 0; // Make sure image is valid
	this.m_bBackdoor = Buffer.getByteArray(NUM_CORP);
	if (version >= 6)
		this.m_bSystemAlerts = Buffer.getByteArray(NUM_CORP);

	// Chips
	for (let i=0; i<NUM_CHIPS; i++)
		this.m_nChip[i] = Buffer.getInteger();

	// Hardware
	if (version <= 1) {
		let i;
		for (i=0; i<NUM_HW_0_1; i++)
			this.m_nHardware[i] = Buffer.getInteger();
		while (i<NUM_HW_RESERVED)
			this.m_nHardware[i++] = 0;
	} else {
		for (let i=0; i<NUM_HW_RESERVED; i++)
			this.m_nHardware[i] = Buffer.getInteger();
	}

	// Software
	for (let i = Buffer.getWord(); i > 0; i--)
		this.m_olSoftware.push( Program.Load(Buffer, version) );

	// Default Programs
	this.m_pDefAttackProgram = Buffer.getElement(this.m_olSoftware);
	this.m_pDefArmorProgram = Buffer.getElement(this.m_olSoftware);
	this.m_pDefShieldProgram = Buffer.getElement(this.m_olSoftware);
	this.m_pDefHideProgram = Buffer.getElement(this.m_olSoftware);
	if (version < 10)
		this.m_pDefReflectProgram = null;
	else
		this.m_pDefReflectProgram = Buffer.getElement(this.m_olSoftware);

	// Contracts
	for (let i = Buffer.getWord(); i > 0; i--) {
		let pContract = new Contract();
		pContract.Load(Buffer, version);
		this.m_olContracts.push(pContract);
	}
	if (Buffer.getBoolean() === false)
		this.m_pCurrentContract = null;
	else {
		this.m_pCurrentContract = new Contract();
		this.m_pCurrentContract.Load(Buffer, version);
	}

	// Source Code
	for (let i = Buffer.getWord(); i > 0; i--) {
		let pSource = new Source();
		pSource.Load(Buffer, version);
		this.m_olSourceCode.push(pSource);
	}

	// Current Project
	this.m_nProjectType = Buffer.getInteger();
	this.m_nProjectClass = Buffer.getInteger();
	this.m_nProjectRating = Buffer.getInteger();
	this.m_nProjectInitialTime = Buffer.getInteger();
	this.m_nProjectTimeLeft = Buffer.getInteger();

	// Chip being burned
	this.m_pChipBurning = Buffer.getElement(this.m_olSourceCode);
	this.m_nChipBurnTimeLeft = Buffer.getInteger();

	// Shop items
	for (let i = Buffer.getWord(); i > 0; i--) {
		let pItem = new ShopItem();
		pItem.Load(Buffer, version);
		this.m_olShopList.push(pItem);
	}

	// Item on order
	this.m_nOrderItemType = Buffer.getInteger();
	this.m_nOrderItemClass = Buffer.getInteger();
	this.m_nOrderItemRating = Buffer.getInteger();
	this.m_nOrderTimeLeft = Buffer.getInteger();

	// Game State
	this.m_nDayOfMonth = Buffer.getInteger();
	this.m_nMonth = Buffer.getInteger();
	this.m_nYear = Buffer.getInteger();
	this.m_nDayOfWeek = Buffer.getInteger();

	this.m_bOnRun = !!Buffer.getInteger();
	this.m_nRunTime = Buffer.getInteger();

	this.m_nHealthPhysical = Buffer.getInteger();
	this.m_nHealthMental = Buffer.getInteger();
	this.m_nHealthDeck = Buffer.getInteger();
	// Skip damage

	// Check version - prior to 0.6, System was created at contract creation.
	//                 On version 0.6 and later, only create when on run.
	// System
	let bThere;
	if (version < 6)
		bThere = Buffer.getBoolean();
	else
		bThere = this.m_bOnRun;

	if (!bThere) {
		this.m_pSystem = null;
	} else {
		this.m_pSystem = new System();
		this.m_pSystem.Load(Buffer, version, this);

		if (version >= 1006)
			this.m_dwRunFlags = Buffer.getInteger();
		else {
			if (this.m_pSystem.m_nAlert === ALERT_RED) {
				// Set flag that alert was set
				this.m_dwRunFlags |= CRF_ALARMS_SET;
			}
		}

		// Current area/node
		this.m_pCurrentNode = Buffer.getElement(this.m_pSystem.m_olNodeList);

		// Location in node
		this.m_ptNodeLoc = Buffer.getPoint();

		// Targetted Ice
		this.m_pTargettedIce = Buffer.getElement(this.m_pSystem.m_olIceList);

		// Rebuild current ice list
		this.m_pSystem.m_olIceList.forEach(pIce => {
			if (pIce.m_pCurrentNode === this.m_pCurrentNode)
				this.m_olCurrentIceList.push(pIce);
		});

		this.m_nHighestDeceivedIce = Buffer.getInteger();

		// Active Programs
		this.m_pActiveArmor = Buffer.getElement(this.m_olSoftware);
		this.m_pActiveShield = Buffer.getElement(this.m_olSoftware);
		this.m_pActiveHide = Buffer.getElement(this.m_olSoftware);
		this.m_pActiveScan = Buffer.getElement(this.m_olSoftware);
		if (version < 10) {
			this.m_pActiveReflect = null;
			this.m_pActiveBoost = null;
		} else {
			this.m_pActiveReflect = Buffer.getElement(this.m_olSoftware);
			this.m_pActiveBoost = Buffer.getElement(this.m_olSoftware);
		}

		this.m_nDecoyCount = Buffer.getInteger();
		for (let i=0; i < this.m_nDecoyCount; i++)
			this.m_ptDecoyLocation[i] = Buffer.getPoint();

		if (version < 1010)
			this.m_nClientProgramStatus = 0;
		else
			this.m_nClientProgramStatus = Buffer.getInteger();

		// Trace information
		this.m_pTraceIce = Buffer.getElement(this.m_pSystem.m_olIceList);
		this.m_nTraceInitialTime = Buffer.getInteger();
		this.m_nTraceTurnsLeft = Buffer.getInteger();
		this.m_nTraceType = Buffer.getInteger();
		this.m_bTraced = !!Buffer.getInteger();

		// Transfer details
		this.m_pTransferProgram = Buffer.getElement(this.m_olSoftware);
		this.m_pTransferFile = Buffer.getElement(this.m_pCurrentNode.m_olFileList);
		this.m_nTransferInitialTime = Buffer.getInteger();
		this.m_nTransferTurnsLeft = Buffer.getInteger();
		this.m_nFileTransferType = Buffer.getInteger();

		// Scan/Eval status
		this.m_nCurrentScanMP = Buffer.getInteger();
		this.m_posScanFile = Buffer.getElement(this.m_pCurrentNode.m_olFileList);

		// Fix for previous versions
		if (version < 6 && !this.m_bOnRun) {
			// Delete the current system
			this.m_pSystem = null;
		}
	}

	// Calculate the current load
	this.calcCurrentLoad();
}

