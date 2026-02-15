"use strict";

// tableList.js

/*
	var X = new tableList(div_node, height, className, allowDeselect=true);
	X.onClick = function : called with row number as parameter, starting at 1. Second parameter if it was a 'true' click
	X.onDblClick = function : called with row number as parameter, starting at 1
	X.onSort  = function : called with column number as parameter, starting at 0
	X.markRow(i) : colorizes the row and scrolls if necessary to make it visible
	X.setColumns(arr) : configures columns. Each 'arr' element is a pair (column_name/function)
		the function is called for each row, each column, and prints the result
		if the column name is null, it represents an icon for the next column. In this case, the value can be an array, with the second element being the outline color
	X.setIgnoreColumns(...columns): ignores the indicated columns
	X.setContents(arr) : fills the table with the data, using the columns information
	X.redraw() : redraws table, keeping the selected value. Use only if the elements haven't changed; just their display
*/


function tableList(obj, height, className, allowDeselect=true) {
	let mainTable = document.createElement("table");
	mainTable.className = className;

	this.tHead = document.createElement("thead");
	this.tBody = document.createElement("tbody");
	mainTable.appendChild(this.tHead);
	mainTable.appendChild(this.tBody);

	let heightDiv = document.createElement("div");
	if (height !== null)
		heightDiv.style.height = height+"px";
	else
		heightDiv.style.height = "100%";
	heightDiv.appendChild(mainTable);

	obj.appendChild(heightDiv);


	if (allowDeselect) {
		Popup.onclick(heightDiv, e => {
			if (e.target === heightDiv)
				this.markRow(0, true, true);
		});
	}
	let dblClickTimer = null;
	this.onClick = function(){};
	this.onDblClick = null;
	Popup.onclick(this.tBody, e => {
		e.stopPropagation();
		let tr = e.target.parentNode;
		if (tr.parentNode !== this.tBody) return; // shouldn't happen, but just in case...

		let row = 0;
		while ( (tr = tr.previousSibling) !== null )
			row++;

		// if desired, find out if it is a double click
		if (this.onDblClick !== null) {
			if (row === this.selected && dblClickTimer) {
				clearTimeout(dblClickTimer);
				dblClickTimer = null;
				// double click!
				this.onDblClick(row);
				return;
			} else {
				clearTimeout(dblClickTimer);
				dblClickTimer = setTimeout( () => dblClickTimer=null, DBLCLICK_DELAY);
			}
		}

		this.markRow(row, true, true);
	});

	this.onSort = null;
	Popup.onclick(this.tHead, e => {
		e.stopPropagation();
		if (!this.onSort) return;

		let th = e.target;
		if (th.parentNode.parentNode !== this.tHead) return; // shouldn't happen, but just in case...

		let column = 0;
		while ( (th = th.previousSibling) !== null )
			column++;

		this.onSort(column);
	});

	this.selected = 0;
	this.data = [];
	this.ignore = []; // columns to ignore
}

tableList.prototype.has = function(p) {
	return this.data.indexOf(p) >= 0;
}

tableList.prototype.clear = function() {
	this.data = [];
	this.selected = 0;
	// doesn't redraw, since this is called only for the date to be refilled
}
tableList.prototype.markRow = function(i, call_onclick=true, was_true_click=false) {
	// remove color from the previously selected row, if any
	if (this.selected !== 0)
		this.tBody.children[this.selected].classList.remove("marked");

	// store new selection
	this.selected = i;

	// if something is selected, mark it
	if (i > 0) {
		// pick the corresponding row
		let row = this.tBody.children[i];

		// colorize it
		row.className = "marked";

		// scroll if necessary to ensure the row is fully visible
		this.scrollIfNeeded(i);
	}

	if (call_onclick)
		this.onClick(i ? this.data[i-1] : null, was_true_click);
}
tableList.prototype.visibles = function() {
	let boxRect = this.tBody.parentNode.parentNode.getBoundingClientRect();
	let headerSize = this.tHead.children[0].clientHeight; // beware of the header!

	let first = null, last = null;
	for (let r=1; r<=this.data.length; r++) {
		let row = this.tBody.children[r];
		if ( first === null && row.getBoundingClientRect().top >= boxRect.top + headerSize )
			first = r;
		if ( row.getBoundingClientRect().bottom <= boxRect.bottom+2 ) // +2 : weird fix
			last = r;
	}
	return [first,last];
}
tableList.prototype.scrollIfNeeded = function(i, measureOnly) {
	// pick the corresponding row
	let row = this.tBody.children[i];

	// check if scroll is necessary
	let box = row.parentNode.parentNode.parentNode;
	let rowRect = row.getBoundingClientRect();
	let boxRect = box.getBoundingClientRect();
	let headerSize = this.tHead.children[0].clientHeight; // beware of the header!

	let R = 0;
	if (rowRect.bottom > boxRect.bottom)
		R = boxRect.bottom - rowRect.bottom;
	if (rowRect.top < boxRect.top + headerSize)
		R = boxRect.top - rowRect.top + headerSize;

	let oldScroll = box.scrollTop;
	box.scrollTop -= R;
	R = oldScroll - box.scrollTop;
	if (measureOnly) box.scrollTop = oldScroll;

	return R;
}

tableList.prototype.setColumns = function(arr) { // each element is a pair column_name/function
	this.cols = arr;
}
tableList.prototype.setIgnoreColumns = function(...ignore) {
	this.ignore = ignore;
}
tableList.prototype.setContents = function(data, call_onclick=true) {
	let oldSelected = this.selected ? this.data[this.selected-1] : null;

	this.data = data.slice(0);

	this.selected = 0;
	this.redraw();

	if (oldSelected)
		this.markRow( this.data.indexOf(oldSelected) + 1, call_onclick );
}
tableList.prototype.redraw = function() {
	let html = "";
	html += "<tr>";
	this.cols.forEach((col,i) => {
		if (this.ignore.indexOf(i) >= 0) return; // ignore this column number
		if (col[0] === null) return; // icon
		html += "<th>" + escapeHTML(col[0]) + "</th>";
	});
	html += "</tr>";

	this.data.forEach(row => {
		html += "<tr>";
		let icon = "";
		this.cols.forEach((col,i) => {
			if (this.ignore.indexOf(i) >= 0) return; // ignore this column number
			let content = col[1](row);
			if (col[0] === null) {
				if (Array.isArray(content)) {
					let color = content[1]+" 1px, transparent 1px";
					icon  = "<icon style='margin-left:2px;background:linear-gradient(0deg, "+color+"), linear-gradient(90deg, "+color+"), linear-gradient(180deg, "+color+"), linear-gradient(270deg, "+color+")'>";
						icon += "<icon style='background-position-x:"+(-content[0]*16)+"px'></icon>";
					icon += "</icon>";
				} else {
					icon = "<icon style='margin-left:2px;background-position-x:"+(-content*16)+"px'></icon>";
				}
			} else {
				html += "<td>" + icon + escapeHTML(content) + "</td>";
				icon = "";
			}
		});
		html += "</tr>";
	});

	this.tHead.innerHTML = html;
	this.tBody.innerHTML = html;

	this.markRow(this.selected, false);
}

tableList.prototype.getSelected = function() {
	if (!this.selected) return null;
	return this.data[this.selected-1];
}





tableList.prototype.keyBindings = function() {
	return {
		"ArrowUp":   this.keyUp.bind(this),
		"ArrowDown": this.keyDown.bind(this),
		"PageUp":    this.keyPUp.bind(this),
		"PageDown":  this.keyPDown.bind(this),
		"Home":      this.keyHome.bind(this),
		"End":       this.keyEnd.bind(this),
	};
}

tableList.prototype.keyUp = function(event) {
	event.preventDefault();
	if (!this.data.length) return; // table empty
	if (!this.selected) this.markRow(this.data.length);
	else if (this.selected > 1) this.markRow(this.selected-1);
	else this.markRow(this.selected);
}
tableList.prototype.keyDown = function(event) {
	event.preventDefault();
	if (!this.data.length) return; // table empty
	if (!this.selected) this.markRow(1);
	else if (this.selected < this.data.length) this.markRow(this.selected+1);
	else this.markRow(this.selected);
}
tableList.prototype.keyHome = function(event) {
	event.preventDefault();
	if (!this.data.length) return; // table empty
	this.markRow(1);
}
tableList.prototype.keyEnd = function(event) {
	event.preventDefault();
	if (!this.data.length) return; // table empty
	this.markRow(this.data.length);
}

tableList.prototype.keyPUp = function(event) {
	event.preventDefault();
	if (!this.data.length) return; // table empty

	if (!this.selected) return this.markRow(this.data.length); // nothing selected, so select last

	if (this.selected === 1) return this.markRow(this.selected); // first row already selected. Scroll to it if needed, and done

	let [first,last] = this.visibles();

	// unless selected row is fully visible, and is not the first one visible, scroll so that the selected row is at the bottom
	if ( !(this.selected > first && this.selected <= last) ) {
		this.scrollIfNeeded(0); // scroll to the first...
		this.scrollIfNeeded(this.selected); // then to the row...
	}

	// and select the first visible row
	[first,last] = this.visibles();
	this.markRow(first);
}
tableList.prototype.keyPDown = function(event) {
	event.preventDefault();
	if (!this.data.length) return; // table empty

	if (!this.selected) return this.markRow(1); // nothing selected, so select first

	if (this.selected === this.data.length) return this.markRow(this.selected); // last row already selected. Scroll to it if needed, and done

	let [first,last] = this.visibles();

	// unless selected row is fully visible, and is not the last one visible, scroll so that the selected row is at the top
	if ( !(this.selected >= first && this.selected < last) ) {
		this.scrollIfNeeded(this.data.length); // scroll to the last...
		this.scrollIfNeeded(this.selected); // then to the row...
	}

	// and select the last visible row
	[first,last] = this.visibles();
	this.markRow(last);
}

