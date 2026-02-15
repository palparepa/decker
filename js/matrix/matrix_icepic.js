"use strict";

// matrix_icepic.js

var IcePic = function(obj) {
	this.obj = obj;
}
IcePic.prototype.setImage = function(V) {
	Anim.add(() => {
		if (V < 0) {
			this.obj.style.backgroundImage = "";
		} else {
			let x = (V%10);
			let y = (V-x)/10;
			this.obj.style.backgroundImage = "url(img/ice.png)";
			this.obj.style.backgroundPositionX = -x*24+"px";
			this.obj.style.backgroundPositionY = -y*24+"px";
		}
	});
}
IcePic.prototype.setColor = function(V) {
	Anim.add(() => {
		this.obj.style.backgroundColor = V;
	});
}

