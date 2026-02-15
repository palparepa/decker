"use strict";

// area.js

function Area(pParentSystem) {
	this.m_pSystem = pParentSystem; // parent system
	this.m_olNodeList = [];
	this.m_nAreaNumber = 0;
	this.m_pAreaSPU = null;
	this.m_pAreaPortalIn = null;
	this.m_pAreaPortalOut = null;
	this.m_pIceIONode = null;
	this.m_pHighSpeedIONode = null;
	this.m_nSizeX = 0;
	this.m_nSizeY = 0;
}

Area.prototype.GenerateArea = function(nAreaSize, nAreaNumber, nQuestIO=0) {
	// Save our area number
	this.m_nAreaNumber = nAreaNumber;

	//------------------
	// Create the Nodes
	//------------------
	// Create the CPU/SPU
	if (nAreaNumber === 0) {
		this.m_pAreaSPU = new Node(this, NT_CPU);
		this.m_pSystem.m_pSystemCPU = this.m_pAreaSPU;
	} else {
		this.m_pAreaSPU = new Node(this, NT_SPU);
	}
	this.m_olNodeList.push(this.m_pAreaSPU);

	// Add security node
	if (1) {
		let pNode = new Node(this, NT_COP, NST_COP_SECURITY);
		this.AddNode(this.m_pAreaSPU, pNode);
	}

	// Add basic nodes
	{
		let nodes = [];

		// Datastores
		for (let i = 1 + Random2(2,nAreaSize+1); i>0; i--)
			nodes.push( new Node(this, NT_DS) );

		// Quest I/O
		for (let i=nQuestIO; i>0; i--)
			nodes.push(new Node(this, NT_IO, NST_IO_QUEST_NODE));
		// Useless I/O
		for (let i = 1 + Random2(2,nAreaSize+1) - nQuestIO; i>0; i--)
			nodes.push(new Node(this, NT_IO));

		// ICE port I/O node
		this.m_pIceIONode = new Node(this, NT_IO, NST_IO_ICE_PORT);
		nodes.push(this.m_pIceIONode);

		// External alarm I/O node if this is the innermost area.
		if (nAreaNumber === 0)
			nodes.push(new Node(this, NT_IO, NST_IO_ALARM));

		// High-speed I/O node, maybe
		if (Random(30) < this.m_pSystem.m_nRating) {
			this.m_pHighSpeedIONode = new Node(this, NT_IO, NST_IO_MATRIX);
			nodes.push(this.m_pHighSpeedIONode);
		}

		//	nodes.shuffle(); // TODO: would it be better with this?

		// Add the basic nodes
		let nBasicNodes = 0;
		nodes.forEach(pNode => {
			this.AddNode(this.m_pAreaSPU, pNode);

			// Add a coprocessor every fourth node
			nBasicNodes++;
			if (nBasicNodes%4 === 0)
				this.AddNode(pNode, new Node(this, NT_COP));
		});
	}

	// Add the portal in
	if (this.m_nAreaNumber!=0) {
		this.m_pAreaPortalIn = this.AddNode(this.m_pAreaSPU, new Node(this, NT_PORTAL_IN));
	}
	// Add the portal out
	if (1) {
		this.m_pAreaPortalOut = this.AddNode(this.m_pAreaSPU, new Node(this, NT_PORTAL_OUT));
	}

	//-------------------------------
	// Divide the area into clusters
	//-------------------------------
	let nClusterNumber = new Numero(1);
	for (let nDir = 0; nDir<4; nDir++) {
		if (this.m_pAreaSPU.m_pAdjNode[nDir] !== null) {
			let nSubNodes = new Numero(0);
			let bHasCOP = new Numero(false);
			this.m_pAreaSPU.m_pAdjNode[nDir].CreateClusters(nClusterNumber, OppDir(nDir), nSubNodes, bHasCOP);
		}
	}

	//----------------------------
	// Make auxiliary connections
	//----------------------------
	// Go through and make connections to DS's and COP's
	this.m_olNodeList.forEach(pNode => {
		if (pNode.m_nType === NT_DS || pNode.m_nType === NT_COP) {
			for (let nDir = 0; nDir<4; nDir++) {
				// If already a node connected there, ignore
				if (pNode.m_pAdjNode[nDir] !== null) continue;

				// See if there is an unconnected node there
				let ptLoc = pNode.m_ptLocation.move(nDir);
				let pOtherNode = this.FindNode(ptLoc);
				if (!pOtherNode) continue; // Node must be present

				if (pOtherNode.m_nType === NT_PORTAL_IN) continue; // Auxiliary connections not allowed with portals
				if (pOtherNode.m_nType === NT_PORTAL_OUT)continue; // Auxiliary connections not allowed with portals

				if (Random(2) === 1) { // 50% chance of connection
					// Link the two nodes
					pNode.m_pAdjNode[nDir] = pOtherNode;
					pOtherNode.m_pAdjNode[OppDir(nDir)] = pNode;
				}
			}
		}
	});

	//-------------------
	// Create Files
	//-------------------
	this.m_olNodeList.forEach(pNode => {
		if (pNode.m_nType === NT_DS)
			pNode.CreateFileList();
	});

	//-----------------------------
	// Adjust the coordinate space
	//-----------------------------
	this.adjustCoords();
}
Area.prototype.adjustCoords = function() {
	// adjust the coordinates and get the min/max
	let iMinX = 0, iMaxX = 0, iMinY = 0, iMaxY = 0;
	this.m_olNodeList.forEach(pNode => {
		iMinX = Math.min(iMinX, pNode.m_ptLocation.x);
		iMaxX = Math.max(iMaxX, pNode.m_ptLocation.x);
		iMinY = Math.min(iMinY, pNode.m_ptLocation.y);
		iMaxY = Math.max(iMaxY, pNode.m_ptLocation.y);
	});

	// Adjust all to positive range
	let iAdjustX = -iMinX;
	let iAdjustY = -iMinY;

	this.m_olNodeList.forEach(pNode => {
		pNode.m_ptLocation.x += iAdjustX;
		pNode.m_ptLocation.y += iAdjustY;
	});

	this.m_nSizeX = iMaxX + iAdjustX + 1;
	this.m_nSizeY = iMaxY + iAdjustY + 1;
}

Area.prototype.AddNode = function(pParentNode, pNewNode) {
	// Add node to the list
	this.m_olNodeList.push(pNewNode);

	// Find a place to put it
	let nDir = Random(4);
	let nRot = ChooseRot();

	let bDone = false;
	for (let iCount = 0; iCount<4; iCount++) {
		if (this.AddNodeDir(pParentNode, pNewNode, nDir)) {
			bDone = true;
			break;
		}
		nDir += nRot;
		nDir &= 3;
	}

	if (!bDone) {
		console.warn("Warning - Could not add node");
		throw null;
	}

	return pNewNode;
}

// returns success
Area.prototype.AddNodeDir = function(pParentNode, pNewNode, nDir) {
	let nOppositeDir = OppDir(nDir); // Opposite direction

	// See if this direction is empty
	if (pParentNode.m_pAdjNode[nDir] === null) {
		// See if there is a node in this location
		let ptNewLoc = pParentNode.m_ptLocation.move(nDir);
		if (this.FindNode(ptNewLoc))
			return false;

		// Put it here
		pParentNode.m_pAdjNode[nDir] = pNewNode;
		pNewNode.m_pAdjNode[nOppositeDir] = pParentNode;
		pNewNode.m_ptLocation = ptNewLoc;

		return true;
	}

	// direction is occupied. See if it is a junction.
	if (pParentNode.m_pAdjNode[nDir].m_nType === NT_JUNC) {
		// Try to add it to the junction
		let nNewDir = Random(4);
		let nRot = ChooseRot();

		for (let nCount = 0; nCount<4; nCount++) {
			if (nNewDir !== nOppositeDir) {
				if (this.AddNodeDir(pParentNode.m_pAdjNode[nDir], pNewNode, nNewDir) === true)
					return true;
			}
			nNewDir += nRot;
			nNewDir &= 3;
		}
		return false;
	}

	// We will have to try to create a junction at this location
	if (1) {
		// See if there are at least two open locations

		// Get the old node
		let pOldNode = pParentNode.m_pAdjNode[nDir];
		let ptNewLoc = pOldNode.m_ptLocation;
		let bOpen = [null,null,null,null];
		let ptLoc = [null,null,null,null];

		let nCount = 0;
		for (let nNewDir = 0; nNewDir<4; nNewDir++) {
			// If opposite direction, closed
			if (nNewDir === nOppositeDir) {
				bOpen[nNewDir] = false;
				continue;
			}

			// Get location
			ptLoc[nNewDir] = ptNewLoc.move(nNewDir);

			// If node here, closed
			if (this.FindNode(ptLoc[nNewDir])) {
				bOpen[nNewDir] = false;
				continue;
			}

			// This is open
			bOpen[nNewDir] = true;
			nCount++;
		}

		if (nCount<2) {
			// No room to add
			return false;
		}

		// Create the junction and link it to the parent node in the place of the old node
		let pJunction = new Node(this, NT_JUNC);
		this.m_olNodeList.push(pJunction);
		pJunction.m_ptLocation = ptNewLoc;

		for (nCount = 0; nCount<4; nCount++) {
			pJunction.m_pAdjNode[nCount] = pOldNode.m_pAdjNode[nCount];
			if (pOldNode.m_pAdjNode[nCount] !== null) {
				pOldNode.m_pAdjNode[nCount].m_pAdjNode[OppDir(nCount)] = pJunction;
				pOldNode.m_pAdjNode[nCount] = null;
			}
		}

		// Link the old node to a random direction
		nDir = Random(4);
		let nRot = ChooseRot();
		while (!bOpen[nDir]) {
			nDir += nRot;
			nDir &= 3;
		}
		nOppositeDir = OppDir(nDir);

		pOldNode.m_ptLocation = ptLoc[nDir];
		pJunction.m_pAdjNode[nDir] = pOldNode;
		pOldNode.m_pAdjNode[nOppositeDir] = pJunction;

		// Set this location to not available for next one
		bOpen[nDir] = false;

		// Link the new node
		nDir = Random(4);
		nRot = ChooseRot();
		while (!bOpen[nDir]) {
			nDir += nRot;
			nDir &= 3;
		}
		nOppositeDir = OppDir(nDir);

		pNewNode.m_ptLocation = ptLoc[nDir];
		pJunction.m_pAdjNode[nDir] = pNewNode;
		pNewNode.m_pAdjNode[nOppositeDir] = pJunction;

		return true;
	}
}

// returns node at coordinates, or undefined if no node there
Area.prototype.FindNode = function(ptLoc) {
	return this.m_olNodeList.find(pNode => pNode.m_ptLocation.sameAs(ptLoc));
}

Area.prototype.CalculatePathsToNode = function(pTargetNode) {
	// Reset the processed flags
	this.m_olNodeList.forEach(pNode => {
		pNode.m_bProcessed = 255;
	});

	// Mark the target node as processed
	pTargetNode.m_bProcessed = 0;

	for (let nDir = 0; nDir<4; nDir++) {
		// If no node, ignore
		if (pTargetNode.m_pAdjNode[nDir] !== null)
			pTargetNode.m_pAdjNode[nDir].MarkPaths(OppDir(nDir));
	}
}




Area.prototype.Save = function(Buffer) {
	// Write the node list
	Buffer.addWord(this.m_olNodeList.length);
	this.m_olNodeList.forEach(pNode => {
		// Write the item
		pNode.Save(Buffer);
	});

	// Write the area number
	Buffer.addInteger(this.m_nAreaNumber);

	// Write the area node pointers
	Buffer.addElement(this.m_pAreaSPU, this.m_olNodeList);
	Buffer.addElement(this.m_pAreaPortalIn, this.m_olNodeList);
	Buffer.addElement(this.m_pAreaPortalOut, this.m_olNodeList);
	Buffer.addElement(this.m_pIceIONode, this.m_olNodeList);
	Buffer.addElement(this.m_pHighSpeedIONode, this.m_olNodeList);

	// Write the size
	Buffer.addInteger(this.m_nSizeX);
	Buffer.addInteger(this.m_nSizeY);
}
Area.prototype.Load = function(Buffer, version) {
	// Read the node list

	// Create the nodes first so we can fill in the adjacent node list
	for (let i = Buffer.getWord(); i > 0; i--) {
		this.m_olNodeList.push( new Node(this) );
	}

	// Now, actually read the nodes in
	this.m_olNodeList.forEach(pNode => {
		// Read the item
		pNode.Load(Buffer, version);
	});

	// Read the area number
	this.m_nAreaNumber = Buffer.getInteger();

	// Read the area node pointers
	this.m_pAreaSPU = Buffer.getElement(this.m_olNodeList);
	this.m_pAreaPortalIn = Buffer.getElement(this.m_olNodeList);
	this.m_pAreaPortalOut = Buffer.getElement(this.m_olNodeList);
	this.m_pIceIONode = Buffer.getElement(this.m_olNodeList);
	this.m_pHighSpeedIONode = Buffer.getElement(this.m_olNodeList);

	// Read the size
	this.m_nSizeX = Buffer.getInteger();
	this.m_nSizeY = Buffer.getInteger();
}

