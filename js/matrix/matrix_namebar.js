"use strict";

// matrix_namebar.js

var NameBar = function(obj) {
	this.obj = obj;
}
NameBar.prototype.set = function(txt) {
	Anim.add(() => {
		this.obj.textContent = txt;
	});
}

