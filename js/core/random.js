"use strict";

// random.js


// Decker's RNG functions
function Random(nMax) {
	return Rand(nMax);
}

function Random2(nCount, nMax) {
	var nData = 0;
	while (nCount--)
		nData += Random(nMax);
	return nData;
}
function ChooseRot() {
	return Random(2)*2-1; // 1:Clockwise, -1:Counterclockwise
}



////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Seedable and Feedable PRNG
var Rand = function(p1,p2) {
	if (p2 === undefined)
		return Rand.next() % p1;
	else
		return p1 + (Rand.next() % (p2 - p1 + 1));
}

{
	let food = [];

	Rand.seed = function(s) {
		if (s === undefined)
			s = new Date().getTime();
		s = Math.floor(s);
		if (Number.isNaN(s)) s = 0;
		if (s < 0) s = -s;
		s %= 0x7fffffff;
		if (s < 0) s = 0;
		console.info("random seed: "+s);

		Rand._seed = s;
	}
	Rand.getSeed = function() {
		return Rand._seed;
	}

	Rand.feed = function(arr) {
		food = arr;
	}

	Rand.next = function() {
		if (food.length) return food.shift();
		return (Rand._seed = (Rand._seed * 1000003 + 1) % 0x7fffffff);
	}

	Rand.seed();
}

