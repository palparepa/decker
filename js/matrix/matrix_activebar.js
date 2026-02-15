"use strict";

// matrix_activebar.js

var ActiveBar = function(obj, image) {
	this.obj = obj;
	this.image = image;
	this.slots = [];
	this.data = {};
}

ActiveBar.imageSize = 16;

// setup the icons
// like: when I tell you to add "value", then in the slot "slot" you draw the image "idxImage"
ActiveBar.prototype.setup = function(value, slot, idxImage=value) {
	// add more slots as necessary
	while (this.slots.length < slot) {
		let icon = document.createElement("div");
		icon.style.width = "16px";
		icon.style.height = "16px";
		icon.style.display = "inline-block";
		icon.style.background = "url("+this.image+")";
		icon.style.visibility = "hidden";
		this.slots.push(icon);
		this.obj.appendChild(icon);
	}

	this.data[value] = [slot-1, idxImage];
}

ActiveBar.prototype.add = function(value, on=true) {
	let [slot, idxImage] = this.data[value];
	if (on) {
		Anim.add(() => {
			this.slots[slot].style.backgroundPositionX = -16*idxImage + "px";
			this.slots[slot].style.visibility = "";
		});
	} else {
		Anim.add(() => {
			this.slots[slot].style.visibility = "hidden";
		});
	}
}
ActiveBar.prototype.remove = function(value) {
	this.add(value,false);
}

