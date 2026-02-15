"use strict";

// node.js



// Node grid template data
const g_nGridTemplateCPU = [
	[1,1,1,0,0,0,1,1,1],
	[1,1,0,0,0,0,0,1,1],
	[1,0,0,0,0,0,0,0,1],
	[0,0,0,1,1,1,0,0,0],
	[0,0,0,1,1,1,0,0,0],
	[0,0,0,1,1,1,0,0,0],
	[1,0,0,0,0,0,0,0,1],
	[1,1,0,0,0,0,0,1,1],
	[1,1,1,0,0,0,1,1,1],
];
const g_nGridTemplateSPU = [
	[1,1,1,0,0,0,1,1,1],
	[1,1,0,0,0,0,0,1,1],
	[1,0,0,0,0,0,0,0,1],
	[0,0,0,1,0,1,0,0,0],
	[0,0,0,0,0,0,0,0,0],
	[0,0,0,1,0,1,0,0,0],
	[1,0,0,0,0,0,0,0,1],
	[1,1,0,0,0,0,0,1,1],
	[1,1,1,0,0,0,1,1,1],
];
const g_nGridTemplateCOP = [
	[1,1,1,0,0,0,1,1,1],
	[1,1,1,0,0,0,1,1,1],
	[1,1,0,0,0,0,0,1,1],
	[1,0,0,0,0,0,0,0,1],
	[0,0,0,0,1,0,0,0,0],
	[1,0,0,0,0,0,0,0,1],
	[1,1,0,0,0,0,0,1,1],
	[1,1,1,0,0,0,1,1,1],
	[1,1,1,0,0,0,1,1,1],
];
const g_nGridTemplatePortal = [
	[0,0,0,0,0,0,0,0,0],
	[0,0,0,0,0,0,0,0,0],
	[0,0,0,0,0,0,0,0,0],
	[0,0,0,0,1,0,0,0,0],
	[0,0,0,0,1,0,0,0,0],
	[0,0,0,0,1,0,0,0,0],
	[0,0,0,0,0,0,0,0,0],
	[0,0,0,0,0,0,0,0,0],
	[0,0,0,0,0,0,0,0,0],
];
const g_nGridTemplateDS = [
	[1,1,0,0,0,0,0,0,1],
	[0,0,0,0,0,0,0,0,0],
	[0,1,0,1,0,0,1,0,0],
	[0,0,0,1,1,0,0,0,0],
	[0,0,0,0,1,0,1,0,0],
	[0,0,0,1,0,0,0,0,0],
	[1,0,0,0,0,1,0,0,0],
	[0,0,0,0,0,0,0,1,1],
	[0,1,0,0,0,0,0,1,1],
];
const g_nGridTemplateIO = [
	[1,1,1,0,0,0,1,1,1],
	[1,0,0,0,0,0,0,0,1],
	[1,0,0,0,0,0,0,0,1],
	[0,0,0,0,0,0,0,0,0],
	[0,0,0,0,0,0,0,0,0],
	[0,0,0,0,0,0,0,0,0],
	[1,0,0,0,0,0,0,0,1],
	[1,0,0,0,0,0,0,0,1],
	[1,1,1,0,0,0,1,1,1],
];
const g_nGridTemplateJunction = [
	[1,1,1,1,0,1,1,1,1],
	[1,1,1,0,0,0,1,1,1],
	[1,1,0,0,0,0,0,1,1],
	[1,0,0,0,0,0,0,0,1],
	[0,0,0,0,0,0,0,0,0],
	[1,0,0,0,0,0,0,0,1],
	[1,1,0,0,0,0,0,1,1],
	[1,1,1,0,0,0,1,1,1],
	[1,1,1,1,0,1,1,1,1],
];
const g_NodeGridTemplate = [
	g_nGridTemplateCPU,
	g_nGridTemplateSPU,
	g_nGridTemplateCOP,
	g_nGridTemplateDS,
	g_nGridTemplateIO,
	g_nGridTemplateJunction,
	g_nGridTemplatePortal,
	g_nGridTemplatePortal,
];




function Node(pParentArea, nNodeType, nSubType=0) {
	this.m_pParentArea = pParentArea;			// Parent area
	this.m_nType = nNodeType;					// Node Type
	this.m_nSubType = nSubType;					// Sub Type
	this.m_nCluster = 0;						// Cluster #
	this.m_pAdjNode = [null,null,null,null];	// Adjacent nodes
	this.m_ptLocation = new Point(0,0);			// Current location
	this.m_olFileList = [];						// File list for datastores
	this.m_nActiveSmokeLevel = 0;				// Level of active smoke program
	this.m_nActiveSilenceLevel = 0;				// Level of active silence program
	this.m_bActivated = false;					// Has it been activated?
	this.m_bMapped = false;						// Has this node been mapped?
	this.m_nSpecialImage = -1;					// Special image on the map

	this.m_nNodeNumber = Node.prototype.numNode++;

	// Temporary data
	this.m_bProcessed = 0;
}
Node.prototype.numNode = 0;



// Choose a location dependant on desired direction. Returns null if there is no space
Node.prototype.ChooseLocation = function(nDir) {
	switch (nDir) {
		case DIR_NORTH	:
			return this.ChooseClosestLocation(new Point(4,0));
		case DIR_EAST	:
			return this.ChooseClosestLocation(new Point(8,4));
		case DIR_SOUTH	:
			return this.ChooseClosestLocation(new Point(4,8));
		case DIR_WEST	:
			return this.ChooseClosestLocation(new Point(0,4));
		case DIR_CENTER	:
			return this.ChooseClosestLocation(new Point(4,4));
		case DIR_NONE	:
		default:
			return this.ChooseAnyLocation(); // Choose any location
	}
}

// Returns null if there is no space
Node.prototype.ChooseClosestLocation = function(pt) {
	let ptLoc = new Point(pt.x,pt.y);

	// Get a pointer to the background map for this node
	let pGrid = g_NodeGridTemplate[this.m_nType];

	// Try for the target location
	if ( pGrid[ptLoc.y][ptLoc.x]===0 && this.IsEmptyLocation(ptLoc) )
		return ptLoc;

	// Target is not empty, so try expanding radius until one is found
	let nMinX = ptLoc.x;
	let nMaxX = ptLoc.x;
	let nMinY = ptLoc.y;
	let nMaxY = ptLoc.y;
	while ( nMinX!==0 || nMaxX!==8 || nMinY!==0 || nMaxY!==8 ) {
		// Expand the range of locations
		if ( nMinX !== 0 ) nMinX--;
		if ( nMaxX !== 8 ) nMaxX++;
		if ( nMinY !== 0 ) nMinY--;
		if ( nMaxY !== 8 ) nMaxY++;

		// Set the tries
		let nTries = 100;

		let nRangeX = 1 + nMaxX - nMinX;
		let nRangeY = 1 + nMaxY - nMinY;

		while (nTries--) {
			// Choose a random point in range
			ptLoc.x = Random(nRangeX) + nMinX;
			ptLoc.y = Random(nRangeY) + nMinY;

			if ( pGrid[ptLoc.y][ptLoc.x]===0 && this.IsEmptyLocation(ptLoc) )
				return ptLoc;
		}
	}

	// Node seems full. Try again, at any location
	return this.ChooseAnyLocation();
}

// Returns null if there is no space
Node.prototype.ChooseAnyLocation = function() {
	// Get a pointer to the background map for this node
	let pGrid = g_NodeGridTemplate[this.m_nType];

	// Set the tries
	let nTries = 100;

	while (nTries--) {
		// Choose a random point in range
		let ptLoc = new Point( Random(9), Random(9) );
		if ( pGrid[ptLoc.y][ptLoc.x]===0 && this.IsEmptyLocation(ptLoc) )
			return ptLoc;
	}

	// Node seems full. Try again, at every single location
	for (let y=0; y<=8; y++) for (let x=0; x<=8; x++) {
		let ptLoc = new Point(x,y);
		if ( pGrid[ptLoc.y][ptLoc.x]===0 && this.IsEmptyLocation(ptLoc) )
			return ptLoc;
	}

	// Node is completely full. FIXME: what to do?
	return null;
}

Node.prototype.IsEmptyLocation = function(ptLoc) {
	// Is the character at this location
	if (g_pChar.m_pCurrentNode === this) {
		// Is character at this spot?
		if ( ptLoc.sameAs(g_pChar.m_ptNodeLoc) )
			return false;

		// Is a decoy at this location
		for (let i=0; i < g_pChar.m_nDecoyCount; i++) {
			if ( ptLoc.sameAs(g_pChar.m_ptDecoyLocation[i]) )
				return false;
		}
	}

	// Look for ICE at this location
	return !g_pChar.m_pSystem.m_olIceList.find(pIce => {
		return ( pIce.m_pCurrentNode===this && ptLoc.sameAs(pIce.m_ptNodeLoc) );
	});
}



// nClusterNumber = Numero
// nDirFrom = integer
// nSubNodes = Numero
// bHasCOP = Numero (bool)
Node.prototype.CreateClusters = function(nClusterNumber, nDirFrom, nSubNodes, bHasCOP) {
	// If this is a junction, process the sub nodes, and decide on gateway.
	// This is because at this point, only junctions and the CPU/SPU have multiple connections.
	if (this.m_nType === NT_JUNC) {
		for (let nDir = 0; nDir < 4; nDir++) {
			// Ignore the direction we just came from
			if (nDir === nDirFrom) continue;

			// Process if there is a connection
			if (this.m_pAdjNode[nDir] !== null)
				this.m_pAdjNode[nDir].CreateClusters( nClusterNumber, OppDir(nDir), nSubNodes, bHasCOP);
		}

		// Decide if we need to create a cluster.
		// Basically, we must have at least 1 coprocessor and 4 other nodes total
		if (bHasCOP.get() && nSubNodes.get() >= 4) {
			// Set the cluster numbers for all the the nodes
			this.MarkNewCluster(nClusterNumber, nDirFrom);
			nClusterNumber.inc();

			// Reset the pertinent information
			bHasCOP.set(false);
			nSubNodes.set(0);
		}
	}
	// Is this a portal?
	if (this.m_nType === NT_PORTAL_IN || this.m_nType === NT_PORTAL_OUT) {
		// Portal automatically qualifies as a cluster unto itself
		this.m_nCluster = nClusterNumber.get();
		nClusterNumber.inc();
	}
	// Is this a coprocessor?
	if (this.m_nType === NT_COP) {
		bHasCOP.set(true);
	}

	nSubNodes.inc();
}

// nClusterNumber = Numero
// nDirFrom = integer
Node.prototype.MarkNewCluster = function(nClusterNumber, nDirFrom) {
	// Set the sub-nodes cluster number
	for (let nDir = 0; nDir < 4; nDir++) {
		// Ignore parent direction
		if (nDir === nDirFrom) continue;

		// Mark if there is a connection and the connected node is in the same cluster as us
		if (this.m_pAdjNode[nDir] !== null && this.m_pAdjNode[nDir].m_nCluster === this.m_nCluster)
			this.m_pAdjNode[nDir].MarkNewCluster(nClusterNumber, OppDir(nDir));
	}

	// Set our cluster number;
	this.m_nCluster = nClusterNumber.get();
}

// nDirFrom = integer
Node.prototype.MarkPaths = function(nDirFrom) {
	// Mark this node
	this.m_bProcessed = this.m_pAdjNode[nDirFrom].m_bProcessed+1;

	// Mark adjacent nodes
	for (let nDir = 0; nDir<4; nDir++) {
		// Ignore parent node
		if (nDir === nDirFrom) continue;

		// If no node, ignore
		if (this.m_pAdjNode[nDir] === null) continue;

		// If sibling node value is higher, process it
		if (this.m_pAdjNode[nDir].m_bProcessed > this.m_bProcessed+1)
			this.m_pAdjNode[nDir].MarkPaths(OppDir(nDir));
	}
}

Node.prototype.CreateFileList = function() {
	// Generate the number of files (5d4)
	let nNumFiles = 5 + Random2(5,4);

	//FSO 12-17-01 Change chance of valuable file.
	//nAreas = Math.ceil(this.m_pParentArea.m_pSystem.m_nRating / 4);
	//nChance = 12 - (nAreas*2);
	let nChance = 10;

	// Add each file
	for (let nFile = 0; nFile < nNumFiles; nFile++) {
		// Create a file
		let pFile = new DSfile;

		// Generate the type (Chance of valuable computed above)
		let nRoll = Random(100);
		if (nRoll < nChance) {
			// Valuable file
			pFile.m_nType = FT_VALUABLE;
		} else if (g_pChar.m_pCurrentContract.HintAvailable() && nRoll === 99) {
			// 1% chance of hint file
			pFile.m_nType = FT_CLUE;
		} else if (nRoll === 98) {
			// 1% chance of a passcode file
			pFile.m_nType = FT_PASSCODE;
		} else if (nRoll === 97) {
			// 1% chance of a program/source

			// Roll again to determine type (70% program, 20% source, 10% chip source)
			nRoll = Random(100);
			if (nRoll < 70)
				pFile.m_nType = FT_PROGRAM;
			else if (nRoll < 90)
				pFile.m_nType = FT_P_SOURCE;
			else
				pFile.m_nType = FT_C_SOURCE;
		}

		// Generate the file contents based on type
		pFile.Generate(this);

		// Add the file to the list
		this.m_olFileList.push(pFile);
	}
}



Node.prototype.GenerateICE = function() {
	let nRoll;

	// Get the difficulty level of this mission. This will be the base ICE difficulty
	let nDifficulty = g_pChar.m_pSystem.m_nRating;

	//--------------------------
	// Generate the GATEWAY ice
	//--------------------------
	// Gateway is generated at any entry which crosses a cluster boundary
	for (let nDir = 0; nDir<4; nDir++) {
		if ( this.m_pAdjNode[nDir] === null || this.m_pAdjNode[nDir].m_nCluster === this.m_nCluster ) continue;

			// Generate a gateway ice here
			let pIce = new Ice;
			pIce.m_nType = ICE_GATEWAY;
			pIce.m_nSubType = nDir;
			pIce.m_nRating = nDifficulty;
			pIce.m_pHomeNode = this;
			pIce.m_nState = STATE_GUARDING;

			// Adjust the rating if this is a CPU/SPU, or if we are connecting to one.
			nRoll = Random(20);
			if ( this.m_nType === NT_CPU || this.m_nType === NT_SPU || this.m_pAdjNode[nDir].m_nType === NT_CPU || this.m_pAdjNode[nDir].m_nType === NT_SPU )
				pIce.m_nRating++;

			// Now, do a random adjustment to rating. (10% +1, 5% +2) FIXME: either comment or code is wrong
			nRoll = Random(20);
			if (nRoll===0) {
				// Must be at least Lv 2
				if (nDifficulty >= 2)
					pIce.m_nRating++;
			} else if (nRoll<=2) {
				// Must be at least Lv 4
				if (nDifficulty >= 4)
					pIce.m_nRating += 2;
			}

			// Load the ICE data
			pIce.LoadInitData();

			// Put the ICE in the node. Since gateway is the first ICE to go into a node,
			// we can automatically assign a location at the doorway.
			pIce.m_pCurrentNode = this;
			if (nDir===DIR_NORTH)
				pIce.m_ptNodeLoc = new Point(4,0);
			else if (nDir===DIR_EAST)
				pIce.m_ptNodeLoc = new Point(8,4);
			else if (nDir===DIR_WEST)
				pIce.m_ptNodeLoc = new Point(0,4);
			else //if (nDir===DIR_SOUTH)
				pIce.m_ptNodeLoc = new Point(4,8);

			// Add the ICE to the system's ICE list
			g_pChar.m_pSystem.m_olIceList.push(pIce);
	}

	//-------------------------------------
	// Generate the other ICE
	//-------------------------------------
	// No ICE in a junction
	if (this.m_nType === NT_JUNC)
		return;

	// Get the number of ICE.
	// This is a roll 0..4, +1 for SPU/Portal IN, +2 for CPU/COP/Security
	// 0 = no ice. 1 = 1 ice. 2,3 = 2 ice. 4,5 = 3 ice
	nRoll = Random(4);
	if ( this.m_nType === NT_SPU || this.m_nType === NT_PORTAL_IN || this.m_nType === NT_PORTAL_OUT )
		nRoll++;
	else if ( this.m_nType === NT_CPU || this.m_nType === NT_COP || (this.m_nType === NT_COP && this.m_nSubType === NST_COP_SECURITY) ) // FIXME: redundant? or not intended for a standard COP?
		nRoll += 2;

	let nNumIce;
	if (nRoll===0)
		nNumIce = 0;
	else if (nRoll === 1)
		nNumIce = 1;
	else if (nRoll <= 3)
		nNumIce = 2;
	else
		nNumIce = 3;

	if (nNumIce > 2 && Config.difficulty < 1) nNumIce = 2;

	// If this is the system portal, max at 1 ice to make it a little easier to get in
	if ( this.m_pParentArea.m_pSystem.m_pSystemPortalOut === this && nNumIce > 1 )
		nNumIce = 1;

	// Create the ICEs
	while (nNumIce--) {
		let pIce = new Ice;
		let nDir = DIR_NONE;

		// Set the type.
		if (nNumIce===0) {
			// First ice is always white. For COP, it is probe. For all others, it is guardian.
			if ( this.m_nType === NT_COP && this.m_nSubType !== NST_COP_SECURITY ) {
				pIce.m_nType = ICE_PROBE;
				pIce.m_nState = STATE_SEARCHING;
			} else if ( this === this.m_pParentArea.m_pAreaPortalOut ) {
				// This is the system portal. Guardian is useless.
				// Make this a response attack ice.
				pIce.m_nType = ICE_ATTACK;
				pIce.m_nState = STATE_INACTIVE;
				pIce.m_bResponse = true;
			} else {
				// For all other nodes, first ICE is guardian
				pIce.m_nType = ICE_GUARDIAN;
				pIce.m_nState = STATE_GUARDING;
				nDir = DIR_CENTER;
			}
		} else if (nNumIce===1) {
			// Second ice is random black ice. (75% attack, 25% trace)
			// No Trace ice on L1 and L2
			if ( nDifficulty > 2 && Random(4) === 0 )
				pIce.m_nType = ICE_TRACE;
			else
				pIce.m_nType = ICE_ATTACK;

			// Ice is response if it is in a coprocessor
			if ( this.m_nType === NT_COP && this.m_nSubType !== NST_COP_SECURITY )
				pIce.m_bResponse = true;
			pIce.m_nState = STATE_INACTIVE;
		} else {
			// Third ice is always attack
			pIce.m_nType = ICE_ATTACK;

			// Ice is response if it is in a coprocessor
			if ( this.m_nType === NT_COP && this.m_nSubType !== NST_COP_SECURITY )
				pIce.m_bResponse = true;
			pIce.m_nState = STATE_INACTIVE;
		}

		// If this is attack/trace, we have to determine a sub-type
		if (pIce.m_nType === ICE_ATTACK) {
			// Determine if normal/lethal
			if ( Random(100)+1 < (nDifficulty-10)*5 )
				pIce.m_nSubType = AST_KILLER;
			else
				pIce.m_nSubType = AST_NORMAL;

			// Determine if hardened/phasing/c+b (3% per level over 5)
			if ( Random(100)+1 < (nDifficulty-5)*3 ) {
				// Ice has options. Choose which
				switch (Random(5)) {
					case 0:
					case 1:
						// Hardened
						pIce.m_nSubType |= AST_HARDENED;
						break;
					case 2:
					case 3:
						// Phasing
						pIce.m_nSubType |= AST_PHASING;
						break;
					case 4:
						// Crash & Burn
						pIce.m_nSubType |= AST_CRASH;
						break;
				}
			}
		} else if (pIce.m_nType === ICE_TRACE) {
			// Distribution is as follows:
			// Normal: 100% up to L5, -5% each, 25% @20
			// Fry: 0% up to L10, 2% each, 20% @ 20
			// Dump: Non linear. Whatever is left.
			let nChanceNormal = 5 * (25 - nDifficulty);
			let nChanceFry = 2 * (nDifficulty-10);

			nRoll = Random(100);
			if (nRoll<nChanceNormal) {
				// Most common at lower levels
				pIce.m_nSubType = TST_NORMAL;
			} else if (nRoll < (nChanceFry+nChanceNormal)) {
				// Only at upper levels
				pIce.m_nSubType = TST_FRY;
			} else {
				// Most common at mid to upper levels
				pIce.m_nSubType = TST_DUMP;
			}
		}

		pIce.m_pHomeNode = this;
		pIce.m_nRating = nDifficulty;

		// Adjust the rating if this is a CPU/SPU/Security
		if ( this.m_nType === NT_CPU || this.m_nType === NT_SPU || (this.m_nType === NT_COP && this.m_nSubType === NST_COP_SECURITY) )
			pIce.m_nRating++;

		// Now, do a random adjustment to rating. (10% +1, 5% +2)
		nRoll = Random(20);
		if (nRoll===0) {
			// Must be at least Lv 2
			if (nDifficulty >= 2)
				pIce.m_nRating++;
		} else if (nRoll<=2) {
			// Must be at least Lv 4
			if (nDifficulty >= 4)
				pIce.m_nRating += 2;
		}

		// Load the ICE data
		pIce.LoadInitData();

		// Place the ice in the node
		pIce.m_ptNodeLoc = this.ChooseLocation(nDir);
		if (pIce.m_ptNodeLoc === null) {
			// This should never happen
			alert("Error placing initial ice!");
			console.error("Error placing initial ice!");
			break;
		}

		pIce.m_pCurrentNode = this;

		// Add the ICE to the system's ICE list
		g_pChar.m_pSystem.m_olIceList.push(pIce);
	}

	//------------------
	// Create Tapeworms
	//------------------
	if (this.m_nType === NT_DS) {
		// Go through the list of files
		this.m_olFileList.forEach(pFile => {
			// Get the chance of a tapeworm based on contents
			let iTarget;
			switch (pFile.m_nType) {
				case FT_USELESS:
					// 5%
					iTarget = 1;
					break;
				case FT_VALUABLE:
					// 20%
					iTarget = 4;
					break;
				case FT_QUEST:
					// 30%
					iTarget = 6;
					break;
				case FT_CLUE:
					// 75%
					iTarget = 15;
					break;
				case FT_PASSCODE:
					// 100%
					iTarget = 20;
					break;
			}

			if (Random(20) < iTarget) {
				// Create an ICE to guard this file
				pFile.m_pTapeworm = new Ice;
				pFile.m_pTapeworm.m_nType = ICE_TAPEWORM;

				if ( Random(100)+1 < (nDifficulty-10)*5 )
					pFile.m_pTapeworm.m_nSubType = TWST_DATABOMB;
				else
					pFile.m_pTapeworm.m_nSubType = TWST_NORMAL;

				pFile.m_pTapeworm.m_nRating = nDifficulty;
				pFile.m_pTapeworm.m_pHomeNode = this;
				pFile.m_pTapeworm.m_nState = STATE_GUARDING;
				pFile.m_pTapeworm.m_pFile = pFile;

				// Now, do a random adjustment to rating. (10% +1, 5% +2)
				nRoll = Random(20);
				if (nRoll===0) {
					// Must be at least Lv 2
					if (nDifficulty >= 2)
						pFile.m_pTapeworm.m_nRating++;
				} else if (nRoll<=2) {
					// Must be at least Lv 4
					if (nDifficulty >= 4)
						pFile.m_pTapeworm.m_nRating += 2;
				}

				// Load the ICE data
				pFile.m_pTapeworm.LoadInitData();

				// Place the ice in the node
				pFile.m_pTapeworm.m_ptNodeLoc = this.ChooseLocation(DIR_NONE);
				if (pFile.m_pTapeworm.m_ptNodeLoc === null) {
					// This should never happen
					alert("Error placing initial ice!");
					console.error("Error placing initial ice!");
					return;
				}
				pFile.m_pTapeworm.m_pCurrentNode = this;

				// Add the ICE to the system's ICE list
				g_pChar.m_pSystem.m_olIceList.push(pFile.m_pTapeworm);
			}
		});
	}
}


Object.defineProperty(Node.prototype, "m_szName", {
	get: function() {
		const g_szNodeAbbrev = ["CPU","SPU","COP","DS","IO","JN","PI","PO"];

		let prefix = g_szNodeAbbrev[this.m_nType];
		let area = this.m_pParentArea.m_nAreaNumber.toString(16).toUpperCase();
		let cluster = this.m_nCluster.toString(16).toUpperCase();
		let num = this.m_nNodeNumber.toString(16).toUpperCase();
		while (num.length < 3) num = "0" + num;

		return prefix+"-"+area+cluster+num;
	}
});




Node.prototype.Save = function(Buffer) {
	// Skip parent area
	// Write basic info
	Buffer.addString(this.m_szName); // this.m_szName no longer necessary
	Buffer.addInteger(this.m_nType);
	Buffer.addInteger(this.m_nSubType);
	Buffer.addInteger(this.m_nCluster);
	Buffer.addInteger(this.m_nNodeNumber);

	// Write adjacent node list
	for (let i = 0; i < 4; i++) {
		Buffer.addElement(this.m_pAdjNode[i], this.m_pParentArea.m_olNodeList);
	}

	// Write location
	Buffer.addPoint(this.m_ptLocation);

	// Write file list
	Buffer.addWord(this.m_olFileList.length);
	this.m_olFileList.forEach(pFile => {
		// Write the item
		pFile.Save(Buffer);
	});

	// Write misc
	Buffer.addInteger(this.m_nActiveSmokeLevel);
	Buffer.addInteger(this.m_nActiveSilenceLevel);
	Buffer.addInteger(this.m_bActivated);
	Buffer.addInteger(this.m_bMapped);

	// Special image works different, compared to the original
	if (this.m_nSpecialImage < 0)
		Buffer.addInteger(this.m_nSpecialImage);
	else if (this.m_nType === NT_DS)
		Buffer.addInteger(0);
	else if (this.m_nType === NT_IO)
		Buffer.addInteger(this.m_nSpecialImage+1);
	else if (this.m_nType === NT_COP)
		Buffer.addInteger(5);
}
Node.prototype.Load = function(Buffer, version) {
	// Skip parent area
	// Read basic info
	Buffer.getString(); // this.m_szName no longer necessary
	this.m_nType = Buffer.getInteger();
	this.m_nSubType = Buffer.getInteger();
	this.m_nCluster = Buffer.getInteger();
	this.m_nNodeNumber = Buffer.getInteger();

	// Read adjacent node list
	for (let i = 0; i < 4; i++)
		this.m_pAdjNode[i] = Buffer.getElement(this.m_pParentArea.m_olNodeList);

	// Read location
	this.m_ptLocation = Buffer.getPoint();

	// Read file list
	for (let i = Buffer.getWord(); i > 0; i--) {
		let pFile = new DSfile;
		pFile.Load(Buffer, version);
		this.m_olFileList.push(pFile);
	}

	// Read misc
	this.m_nActiveSmokeLevel = Buffer.getInteger();
	this.m_nActiveSilenceLevel = Buffer.getInteger();
	this.m_bActivated = !!Buffer.getInteger();
	this.m_bMapped = !!Buffer.getInteger();
	if (version >= 4) {
		this.m_nSpecialImage = Buffer.getInteger();

		// Special image works different, compared to the original
		if (this.m_nSpecialImage >= 0) {
			if (this.m_nType === NT_IO)
				this.m_nSpecialImage -= 1;
			else
				this.m_nSpecialImage = 0;
		}
	}
}

