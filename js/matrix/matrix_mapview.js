"use strict";

// matrix_mapview.js

var MapView = function(obj) {
	this.obj = obj;
	this.obj.style.overflow = "hidden";

	this.here = null; // div pointing to center cell

	this.m_nZoomMode = 0;
	this.m_nGridSize = 16;
	this.m_nSkew = 0;
	this.m_ilNodes = "img/mapNodes16.png";
	this.m_ilExits = "img/mapExits16.png";



	let dragged = false;
	let dragging = 0;
	let dragX, dragY;
	let mapMove = e => {
		if (!dragging) return;
		dragging = 2;

		let deltaX = e.clientX - dragX;
		let deltaY = e.clientY - dragY;
		dragX = e.clientX;
		dragY = e.clientY;

		this.obj.children[0].style.left = this.obj.children[0].offsetLeft + deltaX + "px";
		this.obj.children[0].style.top = this.obj.children[0].offsetTop + deltaY + "px";
	}
	this.obj.onmousedown = e => {
		dragging = 1;
		window.addEventListener("mousemove", mapMove, true);
		dragX = e.clientX;
		dragY = e.clientY;
	}
	window.addEventListener("mouseup", () => {
		if (!dragging) return;
		dragged = (dragging > 1);
		dragging = 0;
		window.removeEventListener("mousemove", mapMove, true);
	});


	this.obj.onclick = e => {
		if (dragged) return;
		// only interested if clicked on a node
		if (e.target.parentNode.parentNode === this.obj)
			this.ScrollToCurrentNode(e.target);
	};
}

// center view into the "here" cell
MapView.prototype.ScrollToCurrentNode = function(target) {
	if (!target) target = this.here;

	// center of the map
	let centerX = Math.floor(this.obj.clientWidth / 2);
	let centerY = Math.floor(this.obj.clientHeight / 2);

	// current center of the target, relative to the container
	let hereX = target.offsetLeft + this.m_nGridSize/2;
	let hereY = target.offsetTop + this.m_nGridSize/2;

	// new position of the container
	let posX = centerX - hereX;
	let posY = centerY - hereY;

	// move the container to the new position
	this.obj.children[0].style.left = posX + "px";
	this.obj.children[0].style.top  = posY + "px";
}
MapView.prototype.DoMove = function() {
	this.RedrawWindow();
}
MapView.prototype.DoZoom = function() {
	this.m_nZoomMode = (this.m_nZoomMode + 1) % 3;

	// Change the zoom mode.
	switch (this.m_nZoomMode) {
		case 0: // small
			this.m_nGridSize = 16;
			this.m_nSkew = 0;
			this.m_ilNodes = "img/mapNodes16.png";
			this.m_ilExits = "img/mapExits16.png";
			break;
		case 1: // big
			this.m_nGridSize = 32;
			this.m_nSkew = 0;
			this.m_ilNodes = "img/mapNodes32.png";
			this.m_ilExits = "img/mapExits32.png";
			break;
		case 2: // 3D
			this.m_nGridSize = 32;
			this.m_nSkew = 9;
			this.m_ilNodes = "img/mapNodes3D.png";
			this.m_ilExits = "img/mapExits3D.png";
	}

	// Resize the window
	this.RedrawWindow();
}

MapView.prototype.RedrawWindow = function() {
	let pArea = g_pChar.m_pCurrentNode.m_pParentArea;

	let grid = {};
	let iMinX = null;
	let iMinY = null;
	let iMaxX = null;
	let iMaxY = null;
	function gridAddElem(point,what,val=true) {
		let [x,y] = [point.x,point.y];

		if (iMinX === null || x < iMinX) iMinX = x;
		if (iMinY === null || y < iMinY) iMinY = y;
		if (iMaxX === null || x > iMaxX) iMaxX = x;
		if (iMaxY === null || y > iMaxY) iMaxY = y;

		let key = x+","+y;
		if (!grid[key]) grid[key] = {x:x, y:y};
		grid[key][what] = val;
	}

	// Go through and draw everything
	pArea.m_olNodeList.forEach(pNode => {
		// If the node has not been mapped, skip it
		if (!pNode.m_bMapped) return;

		let p = new Point(pNode.m_ptLocation.x, pNode.m_ptLocation.y);

		// process paths
		if ( pNode.m_pAdjNode[DIR_NORTH] !== null ) {
			gridAddElem(p, DIR_NORTH);
			gridAddElem(p.move(DIR_NORTH), DIR_SOUTH);
		}
		if ( pNode.m_pAdjNode[DIR_SOUTH] !== null ) {
			gridAddElem(p, DIR_SOUTH);
			gridAddElem(p.move(DIR_SOUTH), DIR_NORTH);
		}
		if ( pNode.m_pAdjNode[DIR_EAST] !== null ) {
			gridAddElem(p, DIR_EAST);
			gridAddElem(p.move(DIR_EAST), DIR_WEST);
		}
		if ( pNode.m_pAdjNode[DIR_WEST] !== null ) {
			gridAddElem(p, DIR_WEST);
			gridAddElem(p.move(DIR_WEST), DIR_EAST);
		}

		// now, the icon
		gridAddElem(p, "icon", pNode.m_nType);
		gridAddElem(p, "spec", pNode.m_nSpecialImage+1);

		// mark the cursor
		if (pNode === g_pChar.m_pCurrentNode) {
			gridAddElem(p, "here");
		}
	});


	let drawCell = cell => {
		let x = cell.x;
		let y = cell.y;
		let bgi = [];
		let bgx = [];
		let bgy = [];
		if (cell.here) {
			bgi.push("url("+this.m_ilExits+")");
			bgx.push( -(this.m_nGridSize*4)+"px" );
			bgy.push( "0" );
		}
		if (cell.icon !== undefined) {
			bgi.push("url("+this.m_ilNodes+")");
			bgx.push( -(this.m_nGridSize*cell.icon)+"px" );
			bgy.push( -(this.m_nGridSize*cell.spec)+"px" );
		}
		for (let i=0; i<4; i++) {
			if (cell[i]) {
				bgi.push("url("+this.m_ilExits+")");
				bgx.push( -(this.m_nGridSize*i)+"px" );
				bgy.push( "0" );
			}
		}

		let div = document.createElement("div");
		div.style.position = "absolute";
		div.style.left = (x*this.m_nGridSize-y*this.m_nSkew)+"px";
		div.style.top = (y*this.m_nGridSize)+"px";
		div.style.backgroundImage = bgi.join(",");
		div.style.backgroundPositionX = bgx.join(",");
		div.style.backgroundPositionY = bgy.join(",");

		if (cell.here) this.here = div;
		return div;
	}

	// draw the grid
	let container = document.createElement("div");
	container.id = "map"+this.m_nGridSize;
	container.style.position = "absolute";

	for (let cell in grid)
		container.appendChild( drawCell(grid[cell]) );

	this.obj.innerHTML = "";
	this.obj.appendChild(container);

	this.ScrollToCurrentNode();
}

