"use strict";

// matrix_button.js

var MatrixButton = function(obj) {
	this.obj = obj;
	this.state = { null:[0,true,null] }; // mode: [image, disabled, callback]
	MatrixButton.butList.push(this);

	Popup.onclick( this.obj, this.onclick.bind(this) );
}
MatrixButton.butList = [];
MatrixButton.mode = null;

// imagen a mostrar y function a llamar al ser presionado en modo mode
MatrixButton.prototype.setup = function(mode, img, func) {
	this.state[mode] = [img,false,func];
}
MatrixButton.prototype.enable = function(V=true, mode) {
	this.disable(!V, mode);
}
MatrixButton.prototype.disable = function(V=true, mode) {
	if (mode === undefined) mode = MatrixButton.mode;
	mode = this.state[mode] ? mode : null;
	this.state[mode][1] = V;

	let curMode = this.state[MatrixButton.mode] ? MatrixButton.mode : null;
	if (mode === curMode) {
		Anim.add(() => {
			this.obj.blur(); // to avoid focusing on a disabled button, where keyboard events don't work
			this.obj.disabled = V;
		});
	}
}
MatrixButton.prototype.isEnabled = function() {
	let mode = MatrixButton.mode;
	mode = this.state[mode] ? mode : null;
	return !this.state[mode][1];
}

MatrixButton.prototype.onclick = function() {
	let curMode = this.state[MatrixButton.mode] ? MatrixButton.mode : null;
	let func = this.state[curMode][2];
	if (func) func();
}

MatrixButton.setMode = function(mode, force) {
	MatrixButton.butList.forEach((but,i) => {
		let curMode = but.state[MatrixButton.mode] ? MatrixButton.mode : null;
		let newMode = but.state[mode] ? mode : null;

		if (!force && curMode === newMode) return;

		let [image,disabled] = but.state[newMode];
		Anim.add(() => {
			but.obj.style.backgroundPositionX = (-20*image) + "px";
			but.obj.blur(); // to avoid focusing on a disabled button, where keyboard events don't work
			but.obj.disabled = disabled;
		});
	});
	MatrixButton.mode = mode;
}

