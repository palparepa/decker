"use strict";

// system.js

function System() {
	this.m_olAreaList = [];
	this.m_pSystemCPU = null;
	this.m_pSystemPortalOut = null;
	this.m_nRating = 0;

	this.m_olIceList = [];
	this.m_olDeadIceList = [];
	this.m_olNodeList = [];
	this.m_nAlert = ALERT_GREEN;
	this.m_nTurnsUntilCrash = 0;
	this.m_bExternalAlarmsDeactivated = false;
	this.m_bBackdoor = false;
	this.m_nIceReactivateTime = 0;
	this.m_nCorporation = null;
	this.m_bPasscodeAccessed = false;
}

System.prototype.Generate = function(nCorporation, nSystemSize, dwFlags) {
	this.m_nCorporation = nCorporation;
	this.m_nRating = nSystemSize;

	if (g_pChar.m_bSystemAlerts[g_pChar.m_pSystem.m_nCorporation]) {
		// Set yellow alert
		this.m_nAlert = ALERT_YELLOW;
	}

	let pArea;
	Node.prototype.numNode = 0; // restart node numbering

	//------------------------------------
	// Calculate basic stats for each area
	//------------------------------------
	let nAreaCount = Math.ceil(nSystemSize/4);      // 1 1 1 1 2 2 2 2 3 3 3 3 4 4 4 4 5 5 5 5
	let nAreaSize = (nSystemSize-1)%4 + nAreaCount; // 1 2 3 4 2 3 4 5 3 4 5 6 4 5 6 7 5 6 7 8 (initial size)
	let nAreaNumber = 0;
	let aAreaData = [];
	while (nAreaCount--)
		aAreaData.push([nAreaSize++, nAreaNumber++, 0]); // params for generate area

	// ensure areas have enough nodes for our current quest
	switch (g_pChar.m_pCurrentContract.m_nType) {
		// IO Quests
		case CONT_DEACTIVATE_IO:
		case CONT_ACTIVATE_IO:
		case CONT_SABOTAGE_IO:
			for (let nTarget = 0; nTarget < g_pChar.m_pCurrentContract.m_nNumTargets; nTarget++) {
				// Select a random area, increase its minimum IO number
				aAreaData[ Random(aAreaData.length) ][2]++;
			}
			break;
	}

	//-------------------------
	// Generate the actual map
	//-------------------------
	let oldNumNode = Node.prototype.numNode;
	aAreaData.forEach(params => {
		// Create an area. On a try block, in case it fails:
		let bTryAgain = true;
		while (bTryAgain) {
			pArea = new Area(this);
			bTryAgain = false;
			try {
				pArea.GenerateArea(...params);
			} catch(e) {
				if (e !== null) throw e;
				// it failed gracefully; we only need to restore node number
				bTryAgain = true;
				Node.prototype.numNode = oldNumNode;
			}
		}
		oldNumNode = Node.prototype.numNode;
		this.m_olAreaList.push(pArea);
		this.m_olNodeList = this.m_olNodeList.concat(pArea.m_olNodeList);
	});

	// Save the system portal
	this.m_pSystemPortalOut = pArea.m_pAreaPortalOut;


	//--------------------
	// Add the Quest data
	//--------------------

	// Process according to quest type
	switch (g_pChar.m_pCurrentContract.m_nType) {
		// Data Store quests
		case CONT_STEAL:
		case CONT_STEAL_ERASE:
		case CONT_ERASE:
		case CONT_EDIT:
			for (let nTarget = 0; nTarget < g_pChar.m_pCurrentContract.m_nNumTargets; nTarget++) {
				// Select a random area
				let pArea = this.m_olAreaList[ Random(this.m_olAreaList.length) ];

				// Create a list of DS nodes
				let olNodeList = [];
				pArea.m_olNodeList.forEach(pNode => {
					if (pNode.m_nType === NT_DS) {
						// Add the node to the list
						olNodeList.push(pNode);
					}
				});

				// Choose a random node
				let pNode = olNodeList[ Random(olNodeList.length) ];

				// Create a quest file
				let pFile = new DSfile;
				pFile.m_nType = FT_QUEST;
				pFile.Generate(pNode);

				// Add it to a random position in the file list for the node
				pNode.m_olFileList.splice( Random(pNode.m_olFileList.length+1), 0, pFile );

				// Set the node subtype
				pNode.m_nSubType = NST_DS_QUEST_NODE;
			}
			break;

		// IO Quests
		case CONT_DEACTIVATE_IO:
		case CONT_ACTIVATE_IO:
		case CONT_SABOTAGE_IO:
			// we already told each area how many quest nodes we need there.
			break;

		// CPU Quests
		case CONT_CRASH_SYS:
		case CONT_BACKDOOR:
			// The CPU is the node
			// No need to mark anything
			break;

		case CONT_RUN_PROGRAM:
			if (g_pChar.m_pCurrentContract.m_nTargetObject !== CT_NODE_CPU) {
				let nNodeType;
				if (g_pChar.m_pCurrentContract.m_nTargetObject === CT_NODE_IO)
					nNodeType = NT_IO;
				else
					nNodeType = NT_DS;

				for (let nTarget = 0; nTarget < g_pChar.m_pCurrentContract.m_nNumTargets; nTarget++) {
					// Select a random area
					let pArea = this.m_olAreaList[ Random(this.m_olAreaList.length) ];

					// Create a list of nodes
					let olNodeList = [];
					pArea.m_olNodeList.forEach(pNode => {
						if (pNode.m_nType === nNodeType && pNode.m_nSubType === 0) {
							// Add the node to the list
							olNodeList.push(pNode);
						}
					});

					// If no nodes left, we have a problem
					if (olNodeList.length === 0) {
						// shouldn't happen, since at least one IO and one DS are sure to exist in each area.
						console.error("This should never happen.");
						throw null;
					}

					// Choose a random node, set the quest flag for this node
					olNodeList[ Random(olNodeList.length) ].m_nSubType = 1; // NST_IO_QUEST_NODE or NST_DS_QUEST_NODE
				}
			}
			break;
	}

	//--------------
	// Generate ICE
	//--------------
	this.m_olNodeList.forEach(pNode => pNode.GenerateICE());
}




System.prototype.RouteResponseIC = function(pNode) {
	this.m_olIceList.forEach(pIce => {
		// Is this response IC?
		if (!pIce.m_bResponse) return;

		// If this ice is hostile, it has already found the player
		if (pIce.m_nState & STATE_MASK_HOSTILE) return;

		// Is it in the same area
		if (pIce.m_pCurrentNode.m_pParentArea === pNode.m_pParentArea) {
			// Is it already in this node?
			if (pIce.m_pCurrentNode !== pNode) {
				// Send it to the target node
				pIce.m_nState = STATE_MOVING;
				pIce.m_pTargetNode = pNode;
			} else {
				// Ice is in the same node. If player is here, attack
				if (pIce.m_pCurrentNode === g_pChar.m_pCurrentNode) {
					pIce.m_nState = STATE_ATTACKING;
				} else {
					// Not here, so set to wander
					pIce.m_nState = STATE_SEARCHING;
				}
			}
		} else {
			// Activate, but set to wander
			pIce.m_nState = STATE_SEARCHING;
		}

	});
}

System.prototype.SetReactivateTime = function(bAlreadyActive) {
	// Set the time that it takes to actually rebuild and activate the ice
	this.m_nIceReactivateTime = (10 - (this.m_nRating>>2)); // 10..5 turns

	// If we are not currently activating ICE, the system is assumed
	// to be scanning for crashed ice only occasionally, so add a random
	// amount to the total.
	if (!bAlreadyActive) {
		let nScanTime;

		// First, compute the dead ice scan time according to alert status.
		if (this.m_nAlert === ALERT_RED) {
			// For red alert, check for dead ice often
			nScanTime = (21 - this.m_nRating); // 20..1 turns
		} else {
			// For green/yellow alert, check for dead ice occasionally
			nScanTime = (31 - this.m_nRating); // 30..11 turns
		}

		// Now, assume that a random amount of the scan time is already gone.
		nScanTime -= Random(nScanTime);

		// Add the scan time to the reactivation time
		this.m_nIceReactivateTime += nScanTime;
	}
}

System.prototype.BuildFileList = function(bContractOnly) {
	let olFiles = [];
	this.m_olAreaList.forEach(pArea => {
		pArea.m_olNodeList.forEach(pNode => {
			pNode.m_olFileList.forEach(pFile => {
				if (!bContractOnly || pFile.m_nType === FT_QUEST)
					olFiles.push(pFile);
			});
		});
	});
	return olFiles;
}

System.prototype.BuildNodeList = function(nType, bContractOnly) {
	let olNodes = [];
	this.m_olAreaList.forEach(pArea => {
		pArea.m_olNodeList.forEach(pNode => {
			if (pNode.m_nType === nType) {
				if (bContractOnly) {
					if (nType === NT_IO && pNode.m_nSubType === NST_IO_QUEST_NODE)
						olNodes.push(pNode);
					else if (nType === NT_DS && pNode.m_nSubType === NST_DS_QUEST_NODE)
						olNodes.push(pNode);
					// Add other nodes as needed
				} else {
					olNodes.push(pNode);
				}
			}
		});
	});
	return olNodes;
}


System.prototype.MarkContractNodes = function() {
	let MSGs = [];
	let contType = g_pChar.m_pCurrentContract.m_nType;

	if (contType === CONT_STEAL || contType === CONT_STEAL_ERASE || contType === CONT_ERASE || contType === CONT_EDIT || (contType === CONT_RUN_PROGRAM && g_pChar.m_pCurrentContract.m_nTargetObject === CT_NODE_DS)) {
		this.m_olNodeList.forEach(pNode => {
			if (pNode.m_nType === NT_DS && pNode.m_nSubType === NST_DS_QUEST_NODE) {
				// Mark this node
				pNode.m_bMapped = true;
				pNode.m_nSpecialImage = NSI_DS_QUEST;

				MSGs.push("Contract Node: Area "+pNode.m_pParentArea.m_nAreaNumber+" Node "+pNode.m_szName);
			}
		});
	} else if (contType === CONT_DEACTIVATE_IO || contType === CONT_ACTIVATE_IO || contType === CONT_SABOTAGE_IO || (contType === CONT_RUN_PROGRAM && g_pChar.m_pCurrentContract.m_nTargetObject === CT_NODE_IO)) {
		this.m_olNodeList.forEach(pNode => {
			if (pNode.m_nType === NT_IO && pNode.m_nSubType === NST_IO_QUEST_NODE) {
				// Mark this node
				pNode.m_bMapped = true;
				pNode.m_nSpecialImage = NSI_IO_QUEST;

				MSGs.push("Contract Node: Area "+pNode.m_pParentArea.m_nAreaNumber+" Node "+pNode.m_szName);
			}
		});
	}

	return MSGs;
}



System.prototype.Save = function(Buffer) {
	// Write the corporation
	Buffer.addInteger(this.m_nCorporation);

	// Write the area list
	Buffer.addWord(this.m_olAreaList.length);
	this.m_olAreaList.forEach(pArea => {
		// Write the item
		pArea.Save(Buffer);
	});

	// Skip the CPU. It is always the first node

	// Write the system portal (it will be in the last area)
	Buffer.addElement(this.m_pSystemPortalOut, this.m_olAreaList[this.m_olAreaList.length-1].m_olNodeList);

	// Write the ice list
	Buffer.addWord(this.m_olIceList.length);
	this.m_olIceList.forEach(pIce => {
		// Write the item
		pIce.Save(Buffer, this);
	});

	// Write the dead ice list
	Buffer.addWord(this.m_olDeadIceList.length);
	this.m_olDeadIceList.forEach(pIce => {
		// Write the item
		pIce.Save(Buffer, this);
	});

	// Write the basic properties
	Buffer.addInteger(this.m_nAlert);
	Buffer.addInteger(this.m_nRating);
	Buffer.addInteger(this.m_nTurnsUntilCrash);
	Buffer.addInteger(this.m_bExternalAlarmsDeactivated);
	Buffer.addInteger(this.m_bBackdoor);
	Buffer.addInteger(this.m_nIceReactivateTime);
	Buffer.addInteger(this.m_bPasscodeAccessed);
}

System.prototype.Load = function(Buffer, version, pChar) {
	// Read the corporation
	if (version < 6)
		this.m_nCorporation = pChar.m_pCurrentContract.m_nCorporation;
	else
		this.m_nCorporation = Buffer.getInteger();

	// Read the area list
	for (let i = Buffer.getWord(); i > 0; i--) {
		let pArea = new Area(this);
		pArea.Load(Buffer, version);
		this.m_olAreaList.push(pArea);

		// Add this area's nodes to our list
		this.m_olNodeList = this.m_olNodeList.concat(pArea.m_olNodeList);
	}

	// Get the CPU. It is always the first node of the first area
	this.m_pSystemCPU = this.m_olAreaList[0].m_olNodeList[0];

	// Read the system portal (it will be in the last area)
	this.m_pSystemPortalOut = Buffer.getElement( this.m_olAreaList[this.m_olAreaList.length-1].m_olNodeList );

	// Read the ice list
	for (let i = Buffer.getWord(); i > 0; i--) {
		let pIce = new Ice;
		pIce.Load(Buffer, version, this);
		this.m_olIceList.push(pIce);
	}

	// Read the dead ice list
	for (let i = Buffer.getWord(); i > 0; i--) {
		let pIce = new Ice;
		pIce.Load(Buffer, version, this);
		this.m_olDeadIceList.push(pIce);
	}

	// Read the basic properties
	this.m_nAlert = Buffer.getInteger();
	this.m_nRating = Buffer.getInteger();
	this.m_nTurnsUntilCrash = Buffer.getInteger();
	this.m_bExternalAlarmsDeactivated = !!Buffer.getInteger();
	this.m_bBackdoor = !!Buffer.getInteger();
	this.m_nIceReactivateTime = Buffer.getInteger();
	if (version >= 10)
		this.m_bPasscodeAccessed = !!Buffer.getInteger();
}

