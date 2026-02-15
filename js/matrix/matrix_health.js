"use strict";

// matrix_health.js

var HealthBar = function(div, max=100) {
	this.obj = document.createElement("div");
	this.obj.style.width = "100%";
	this.obj.style.height = "100%";
	this.obj.style.background = BLUE;
	div.appendChild(this.obj);

	this.max = max;
}
HealthBar.prototype.set = function(value, max) {
	if (max !== undefined) this.max = max;
	else max = this.max;

	// Normalize value
	if (value > max) value = max;
	else if (value < 0) value = 0;

	// Calculate proportional length (in percentage)
	let nLength = value / max;

	// Color is also according to current and max
	// Scale - 255 Green at highest, add red to middle, reduce green to end
	let nGreen = (511 * nLength) - 64;
	let nRed = 765 - (765 * nLength);
	if (nGreen > 255) nGreen = 255;
	else if (nGreen < 0) nGreen = 0;
	if (nRed > 255) nRed = 255;
	else if (nRed < 0) nRed = 0;
	let nColor = "rgb("+nRed+","+nGreen+",0)";

	// Alternate method
	//	if (nLength <= 2/5)
	//		nColor = RED;
	//	else if (nLength <= 4/5)
	//		nColor = YELLOW;
	//	else
	//		nColor = GREEN;

	// Fill the bar with the color
	Anim.add(() => {
		this.obj.style.width = 100*nLength + "%";
		this.obj.style.background = nColor;
	});
}

