"use strict";

// popup.js


//	Popup.create(name, obj).onInit(f).onKey(f);
//		prepares a popup with a name and an associated html object.
//		The popup can then be called by 'Popup.name()'
//		extra calls:
//			.onInit(f)
//				provides an initialization function, called whenever the popup is shown.
//			.onKey(m)
//				receives an object mapping keys to a function to be called.
//				if a key is null, that function is called if no other is.
//				all calls will include the keyboard event as parameter.
//				can be called more than once, the bindings are added.
//
//	Popup.name(params).then(callback).onYes(callback);
//		shows the popup of the specified name. Calls the onInit function defined on popup creation, with optional parameters
//		Optionally, can be added a single callback ('then' or 'onYes') to call to when the popup closes
//
//	Popup.close(value);
//		close the most recent popup, passing 'value' to its callback.
//
//	Popup.closeAll();
//		close all popups, don't call any callbacks.
//
//	Popup.onclick(obj, func, param);
//		buttons' onclick should not be used directly. Use this instead.
//		First parameter is the button to be assigned the onclick, second parameter is the function to be called when clicked
//		Third, optional parameter, is a parameter to be passed to the function.
//		The function is called with a first parameter being the event; second parameter is the parameter given
//		This way, if the button is not on the top popup, the click is ignored.



{
	let block = document.createElement("div");
	block.id = "popups";
	document.body.appendChild(block);
}



var Popup = function(name,obj,nodiv) {
	this.wrapper = document.createElement(nodiv ? "span" : "div");
	this.wrapper.className = "popupWrapper";
	this.wrapper.appendChild(obj);

	this.initFunc = null;
	this.keyFunc = {};
}
Popup.create = function(name,obj,nodiv) {
	let N = new Popup(name,obj,nodiv);
	Popup.popupList[name] = N;
	Popup[name] = (...p) => Popup._show(name, ...p);

	if (obj.children.length)
		N.setDrag(obj.children[0]);
	return N;
}
Popup.checkAllBounds = function() {
	Popup.activeList.forEach(data => {
		let popup = Popup.popupList[data.name];
		popup.checkBounds();
	});
}
window.addEventListener("resize", Popup.checkAllBounds);

Popup.prototype.checkBounds = function() {
	let div = this.wrapper.children[0];
	let obj = this.wrapper.children[0].children[0];
	if (!obj) return;

	if (div.offsetLeft+20 > window.innerWidth)
		div.style.left = parseInt(div.style.left) - (div.offsetLeft+20 - window.innerWidth) + "px";
	if (div.offsetTop+20 > window.innerHeight)
		div.style.top = parseInt(div.style.top) - (div.offsetTop+20 - window.innerHeight) + "px";

	if (div.offsetLeft-20 < -div.clientWidth)
		div.style.left = parseInt(div.style.left) - (div.offsetLeft-20 + div.clientWidth) + "px";
	if (div.offsetTop-20 < -obj.clientHeight)
		div.style.top  = parseInt(div.style.top)  - (div.offsetTop-20 + obj.clientHeight)  + "px";
}
Popup.prototype.setDrag = function(obj) {
	let div = this.wrapper.children[0];
	div.style.position = "relative";
	div.style.left = 0;
	div.style.top = 0;
	let dragX, dragY;

	let divMove = e => {
		div.style.left = parseInt(div.style.left) + e.clientX - dragX + "px";
		div.style.top  = parseInt(div.style.top)  + e.clientY - dragY + "px";
		dragX = e.clientX;
		dragY = e.clientY;
	}

	let dragging = false;
	obj.onmousedown = e => {
		dragging = true;
		window.addEventListener("mousemove", divMove, true);
		dragX = e.clientX;
		dragY = e.clientY;
	}
	window.addEventListener("mouseup", () => {
		if (!dragging) return;
		dragging = false;
		window.removeEventListener("mousemove", divMove, true);

		// ensure the window doesn't go outside the screen
		this.checkBounds();
	}, true);

	return this;
}

Popup.prototype.onInit = function(f) {
	this.initFunc = f;
	return this;
}
Popup.prototype.onKey = function(binds) {
	for (let key in binds) {
		if (binds.hasOwnProperty(key))
			this.keyFunc[key] = binds[key];
	}
	return this;
}


Popup.popupList = {}; // internal use only. format: {name:Popup, ...}
Popup.activeList = []; // internal use only. Array of {name,callback}

// only call func(params) if the object is in the topmost popup
Popup._but = function(obj, func, param, event) {
	// find the object's popup
	while (true) {
		if ( obj === null ) return;
		if ( obj === document.body ) return;
		if ( obj.parentNode.id === "popups" ) break;
		obj = obj.parentNode;
	}

	// only the topmost popup has working buttons
	if (obj !== document.getElementById("popups").lastElementChild)
		return;

	func(event, param);
}


Popup._show = function(id, ...p) {
	let popup = Popup.popupList[id];
	let obj = popup.wrapper;
	document.activeElement.blur();
	document.getElementById("popups").appendChild(obj);
	popup.checkBounds();
	if ( popup.initFunc ) popup.initFunc(...p);

	let active = {name:id,callback:null};
	Popup.activeList.push(active);
	return {
		then: function(f){ active.callback = f },
		onYes: function(f){ active.callback = function(R){if(R!==undefined&&R!==null&&R!==false)f(R)} },
	};
}

Popup.close = function(val) {
	let popups = document.getElementById("popups");
	let toClose = popups.lastElementChild;
	popups.removeChild(toClose);

	let cb = Popup.activeList[Popup.activeList.length-1].callback;
	Popup.activeList.pop();
	if (cb)
		cb(val);
}

Popup.closeAll = function() {
	let popups = document.getElementById("popups");
	while (popups.children.length)
		popups.removeChild(popups.lastElementChild);
	Popup.activeList = [];
}

Popup.onclick = function(obj, func, param) {
	obj.onclick = Popup._but.bind(null, obj, func, param);
}

document.addEventListener("keydown", function(event){
	if (Popup.activeList.length > 0) {
		let lastPopup = Popup.popupList[ Popup.activeList[Popup.activeList.length-1].name ];

		let key = event.key;
		if (event.shiftKey || event.ctrlKey || event.altKey || event.metaKey) {
			key = (event.shiftKey?"S":"") + (event.ctrlKey?"C":"") + (event.altKey?"A":"") + (event.metaKey?"M":"") + "+" + event.key;
		}

		let bindings = lastPopup.keyFunc;
		if ( bindings.hasOwnProperty(key) )
			bindings[key](event);
		else if (bindings.hasOwnProperty(null))
			bindings[null](event);
		return;
	} else {
		console.error("NO POPUP");
	}
});

