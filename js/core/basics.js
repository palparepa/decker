"use strict";

// basics.js


// Class to simulate pass by reference
function Numero(n) {
	this.value = n;
}
Numero.prototype.get = function() {
	return this.value;
}
Numero.prototype.set = function(n) {
	this.value = n;
}
Numero.prototype.inc = function(n) {
	this.value++;
}



function Point(x,y) {
	this.x = x;
	this.y = y;
}
Point.dirCoord = [
	new Point( 0,-1), // 0 = North (Coordinate plane is from upper left)
	new Point( 1, 0), // 1 = East
	new Point( 0, 1), // 2 = South
	new Point(-1, 0), // 3 = West
];
Point.prototype.move = function(dir) {
	let p = Point.dirCoord[dir];
	return new Point( this.x+p.x, this.y+p.y );
}
Point.prototype.sameAs = function(p) {
	return this.x===p.x && this.y===p.y;
}
Point.prototype.copy = function() {
	return new Point(this.x,this.y);
}



function escapeHTML(txt) {
	return (""+txt).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}



// remove item from array, by value
Array.prototype.remove = function(elem) {
	for (let i=0; i<this.length; i++) {
		if (this[i] !== elem) continue;
		this.splice(i,1);
		return true;
	}
	return false;
}

// shuffle elements of an array. Fisher-Yates algorithm
Array.prototype.shuffle = function() {
	for (let i = this.length-1; i>0; i--) {
		let j = Random(i+1);
		[ this[i],this[j] ] = [ this[j],this[i] ];
	}
}

