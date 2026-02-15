"use strict";

// matrix_clock.js

var ClockView = function(obj) {
	this.digits = [];

	[1,1,0,1,1,0,1,1].forEach(digit => {
		let elem = document.createElement("div");
		elem.style.display = "inline-block";
		elem.style.height = "11px";
		elem.style.background = "url(img/matrixTime.png)";
		if (digit) {
			this.digits.push(elem);
			elem.style.width = "7px";
			obj.appendChild(elem);
		} else {
			elem.style.backgroundPositionX = "1px";
			elem.style.width = "1px";
			obj.appendChild(elem);
		}
	});
}
ClockView.prototype.update = function() {
	const factor = [10*60*60,60*60,10*60,60,10,1];
	let nTime = g_pChar.m_nRunTime;

	for (let i=0; i<factor.length; i++) {
		let value = Math.floor(nTime / factor[i]);
		if (value > 9) value = 9;
		Anim.add(() => {
			this.digits[i].style.backgroundPositionX = (-value*7) + "px";
		});
		nTime -= value * factor[i];
	}
}

