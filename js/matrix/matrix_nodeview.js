"use strict";

// matrix_nodeview.js


// Node grid starting coordinate
const NODE_GRID_OFFSET	= 12;	// Offset of grid
const NODE_GRID_SIZE	= 24;	// Size of node grid square

// Connection starting coordinates
const LINE_N_X = 107;
const LINE_N_Y = 0;
const LINE_E_X = 227;
const LINE_E_Y = 107;
const LINE_S_X = 107;
const LINE_S_Y = 227;
const LINE_W_X = 0;
const LINE_W_Y = 107;

// Size of line bitmaps
const LINE_WIDTH	= 26; // cy for NS, cx for EW
const LINE_LENGTH	= 13; // cx for NS, cy for EW

// Miscellaneous images
const MISC_TARGET		= 0;
const MISC_DAMAGE		= 1;
const MISC_QUERY		= 2;
const MISC_ALERT		= 3;
const MISC_BYPASS		= 4;
const MISC_EXPLOSION	= 5;

const MISC_NUMBER		= 6; // images in one row


var NodeView = function(obj) {
	this.obj = obj;
	this.obj.style.position = "relative";

	this.grid = document.createElement("div");
	this.grid.style.position = "absolute";
	this.grid.style.top = NODE_GRID_OFFSET+"px";
	this.grid.style.left = NODE_GRID_OFFSET+"px";
	this.grid.style.right = NODE_GRID_OFFSET+"px";
	this.grid.style.bottom = NODE_GRID_OFFSET+"px";
	this.obj.appendChild(this.grid);

	// Load the node bitmaps
	this.m_hNodeBitMap = [];
	this.m_hNodeBitMap[NT_CPU		] = "url(img/nodeBgCPU.png)";
	this.m_hNodeBitMap[NT_SPU		] = "url(img/nodeBgSPU.png)";
	this.m_hNodeBitMap[NT_COP		] = "url(img/nodeBgCOP.png)";
	this.m_hNodeBitMap[NT_DS		] = "url(img/nodeBgDS.png)";
	this.m_hNodeBitMap[NT_IO		] = "url(img/nodeBgIO.png)";
	this.m_hNodeBitMap[NT_JUNC		] = "url(img/nodeBgJunc.png)";
	this.m_hNodeBitMap[NT_PORTAL_IN	] = "url(img/nodeBgPortal.png)";
	this.m_hNodeBitMap[NT_PORTAL_OUT] = "url(img/nodeBgPortal.png)";

	// Prepare the node connections
	this.connections = [];
	{
		// line bitmaps
		let m_hLineBitMap = [];
		m_hLineBitMap[DIR_NORTH] = "linear-gradient(90deg, blue,darkcyan,darkcyan,darkcyan,blue)";
		m_hLineBitMap[DIR_EAST ] = "linear-gradient( 0deg, blue,darkcyan,darkcyan,darkcyan,blue)";
		m_hLineBitMap[DIR_SOUTH] = "linear-gradient(90deg, blue,darkcyan,darkcyan,darkcyan,blue)";
		m_hLineBitMap[DIR_WEST ] = "linear-gradient( 0deg, blue,darkcyan,darkcyan,darkcyan,blue)";

		// line coordinates
		let m_ptLineLocation = [];
		m_ptLineLocation[DIR_NORTH] = new Point(LINE_N_X, LINE_N_Y);
		m_ptLineLocation[DIR_EAST]  = new Point(LINE_E_X, LINE_E_Y);
		m_ptLineLocation[DIR_SOUTH] = new Point(LINE_S_X, LINE_S_Y);
		m_ptLineLocation[DIR_WEST]  = new Point(LINE_W_X, LINE_W_Y);

		// line sizes
		let m_szLineSize = [];
		m_szLineSize[DIR_NORTH] = new Point(LINE_WIDTH, LINE_LENGTH);
		m_szLineSize[DIR_EAST]  = new Point(LINE_LENGTH, LINE_WIDTH);
		m_szLineSize[DIR_SOUTH] = new Point(LINE_WIDTH, LINE_LENGTH);
		m_szLineSize[DIR_WEST]  = new Point(LINE_LENGTH, LINE_WIDTH);

		// Prepare the node connections
		for (let nDir=0; nDir<4; nDir++) {
			let div = document.createElement("div");
			div.style.position = "absolute";
			div.style.left   = m_ptLineLocation[nDir].x + "px";
			div.style.top    = m_ptLineLocation[nDir].y + "px";
			div.style.width  = m_szLineSize[nDir].x + "px";
			div.style.height = m_szLineSize[nDir].y + "px";
			div.style.backgroundImage = m_hLineBitMap[nDir];
			this.obj.appendChild(div);
			this.connections[nDir] = div;
		}
	}
}


// creates a new element in the grid
NodeView.prototype.newDiv = function(left,top, image, imageX,maxX=1000000, pIce=null) {
	Anim.add(() => {
		// remove everything from that position
		[...this.grid.children].forEach(div => {
			if ( div.style.left === (left*NODE_GRID_SIZE)+"px" && div.style.top === (top*NODE_GRID_SIZE)+"px" )
				this.grid.removeChild(div);
		});

		let div = document.createElement("div");
		div.style.position = "absolute";
		div.style.left   = (NODE_GRID_SIZE*left) + "px";
		div.style.top    = (NODE_GRID_SIZE*top)  + "px";
		div.style.width  = NODE_GRID_SIZE + "px";
		div.style.height = NODE_GRID_SIZE + "px";
		div.style.backgroundImage = image;

		let imageY = 0;
		if (!imageX) imageX = 0;
		while (imageX >= maxX) { imageX -= maxX; imageY++; }

		imageX = imageX ? -imageX*NODE_GRID_SIZE : 0;
		imageY = imageY ? -imageY*NODE_GRID_SIZE : 0;

		div.style.backgroundPosition = imageX+"px "+imageY+"px";
		this.grid.appendChild(div);

		if (pIce)
			div.onclick = () => { this.clickedIce(pIce) };
	});
}
// creates a new sub-element in the grid
NodeView.prototype.newDivExtra = function(left,top, image, imageX,maxX=1000000, className) {
	Anim.add(() => {
		// Find the div of the target
		let found = this.findDiv(left, top);
		if (!found) { console.error("NodeView: div not found!"); return null; } // this shouldn't happen!

		let div = document.createElement("div");
		div.style.position = "absolute";
		div.style.width  = NODE_GRID_SIZE + "px";
		div.style.height = NODE_GRID_SIZE + "px";
		div.style.backgroundImage = image;

		let imageY = 0;
		if (!imageX) imageX = 0;
		while (imageX >= maxX) { imageX -= maxX; imageY++; }

		imageX = imageX ? -imageX*NODE_GRID_SIZE : 0;
		imageY = imageY ? -imageY*NODE_GRID_SIZE : 0;
		div.style.backgroundPosition = imageX+"px "+imageY+"px";
		if (className) div.className = className;

		found.appendChild(div);
	});
}
NodeView.prototype.findDiv = function(left,top) {
	return [...this.grid.children].find(div =>
		div.style.left === (left*NODE_GRID_SIZE)+"px" && div.style.top === (top*NODE_GRID_SIZE)+"px"
	);
}
NodeView.prototype.delDiv = function(left,top) {
	Anim.add(() => {
		this.grid.removeChild( this.findDiv(left, top) );
	});
}
NodeView.prototype.removeMiscs = function() {
	Anim.add(() => {
		[...this.grid.children].forEach(div => {
			for (let i = div.children.length-1; i>=0; i--)
				if (div.children[i].className !== "target")
					div.removeChild(div.children[i]);
		});
	});
}

NodeView.prototype.RedrawWindow = function() {
	// Get a pointer to the current node
	let pNode = g_pChar.m_pCurrentNode;

	Anim.add(() => {
		// Set the node background
		this.obj.style.backgroundImage = this.m_hNodeBitMap[pNode.m_nType];

		// Draw the node connections
		for (let nDir=0; nDir<4; nDir++)
			this.connections[nDir].style.display = pNode.m_pAdjNode[nDir] ? "" : "none";

		// Clean the grid
		this.grid.innerHTML = "";
	});

	// Draw the character.
	this.newDiv(g_pChar.m_ptNodeLoc.x, g_pChar.m_ptNodeLoc.y, "url(img/avatars.png)", g_pChar.m_nImage);

	// Draw the decoys
	for (let i=0; i < g_pChar.m_nDecoyCount; i++) {
		this.newDiv(g_pChar.m_ptDecoyLocation[i].x, g_pChar.m_ptDecoyLocation[i].y, "url(img/avatars.png)", g_pChar.m_nImage);
	}

	// Draw any objects in the node
	g_pChar.m_pSystem.m_olIceList.forEach(pIce => {
		// Is the ice in this node?
		if (pIce.m_pCurrentNode !== g_pChar.m_pCurrentNode) return;

		// Draw the ICE
		this.newDiv(pIce.m_ptNodeLoc.x, pIce.m_ptNodeLoc.y, "url(img/ice.png)", pIce.m_nImage, ICE_PER_ROW, pIce);
	});

	// Draw target
	this.Retarget();
}


NodeView.prototype.EraseIce = function(pIce) {
	// Make sure this ice is in the current node
	if (pIce.m_pCurrentNode !== g_pChar.m_pCurrentNode) return;

	// erase position
	this.delDiv(pIce.m_ptNodeLoc.x, pIce.m_ptNodeLoc.y);
}
NodeView.prototype.DrawIce = function(pIce) {
	// Make sure this ice is in the current node
	if (pIce.m_pCurrentNode !== g_pChar.m_pCurrentNode) return;

	this.newDiv(pIce.m_ptNodeLoc.x, pIce.m_ptNodeLoc.y, "url(img/ice.png)", pIce.m_nImage, ICE_PER_ROW, pIce);
}


NodeView.prototype.DrawDecoy = function(ptLoc) {
	this.newDiv(ptLoc.x, ptLoc.y, "url(img/avatars.png)", g_pChar.m_nImage);
}
NodeView.prototype.EraseDecoy = function(ptLoc) {
	this.delDiv(ptLoc.x, ptLoc.y);
}


NodeView.prototype.DrawBypass = function(pIce) {
	this.DrawMisc(pIce, MISC_BYPASS);
}
NodeView.prototype.DrawAlert = function(pIce) {
	this.DrawMisc(pIce, MISC_ALERT);
}
NodeView.prototype.DrawQuery = function(pIce) {
	this.DrawMisc(pIce, MISC_QUERY);
}
NodeView.prototype.DrawDamage = function(pIce) {
	this.DrawMisc(pIce, MISC_DAMAGE + MISC_NUMBER * Random(4));
}
NodeView.prototype.DrawExplosion = function(pIce) {
	this.DrawMisc(pIce, MISC_EXPLOSION, false);
}

NodeView.prototype.DrawMisc = function(pIce, nImage, bRemove=true) {
	let ptNodeLoc;

	// Calculate position
	if (pIce === null) {
		ptNodeLoc = g_pChar.m_ptNodeLoc.copy();
	} else {
		// Make sure the ICE is in the current node
		if (pIce.m_pCurrentNode !== g_pChar.m_pCurrentNode)
			return;
		ptNodeLoc = pIce.m_ptNodeLoc.copy();
	}

	this.newDivExtra(ptNodeLoc.x, ptNodeLoc.y, "url(img/nodeMisc.png)", nImage,MISC_NUMBER);
	if (bRemove) {
		// wait half a second and remove
		Anim.wait(500);
		this.removeMiscs();
	}
}



NodeView.prototype.clickedIce = function(pIce) {
	if (g_pChar.m_pTargettedIce !== pIce)
		g_pChar.m_pTargettedIce = pIce;

	this.Retarget();
	MV.UpdateTargetInfo();
	Anim.run();
}


// Target has changed. Redraw it.
NodeView.prototype.Retarget = function() {
	// remove current target, if any
	Anim.add(() => {
		let oldTarget = this.grid.getElementsByClassName("target")[0];
		if (oldTarget)
			oldTarget.parentNode.removeChild(oldTarget);
	});

	if (g_pChar.m_pTargettedIce) {
		let pIce = g_pChar.m_pTargettedIce;
		this.newDivExtra(pIce.m_ptNodeLoc.x, pIce.m_ptNodeLoc.y, "url(img/nodeMisc.png)", MISC_TARGET,MISC_NUMBER, "target");
	}
}

