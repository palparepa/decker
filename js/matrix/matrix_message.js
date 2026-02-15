"use strict";

// matrix_message.js

var MessageView = function(obj) {
	this.msgBox = obj;
	this.pendingSeparator = false;

	// semi-hidden button with "Clear" option
	this.menu = document.createElement("div");
	this.menu.style.position = "absolute";
	this.menu.style.top = "6px";
	this.menu.style.right = "20px";
	this.menu.style.width = "16px";
	this.menu.style.height = "16px";
	this.menu.style.opacity = ".4";
	this.menu.style.backgroundImage = "url(img/trashcan.png)";
	this.menu.style.cursor = "pointer";
	this.menu.onclick = () => this.OnClear();
	this.menu.onmouseenter = () => this.menu.style.opacity = "1";
	this.menu.onmouseleave = () => this.menu.style.opacity = ".4";
}

MessageView.prototype.OnClear = function() {
	while (this.msgBox.firstChild)
		this.msgBox.removeChild(this.msgBox.firstChild);
	this.msgBox.parentNode.appendChild(this.menu);
	this.pendingSeparator = false;
}

MessageView.prototype.AddMessage = function(text,color) {
	let div = document.createElement("div");
	div.style.color = color;
	div.textContent = text;
	if (this.pendingSeparator)
		div.style.borderTop = "1px dashed #ddd";
	this.pendingSeparator = false;

	Anim.add(() => {
		this.msgBox.appendChild(div);

		if (MAX_MESSAGES >= 0)
			while (this.msgBox.children.length > MAX_MESSAGES)
				this.msgBox.removeChild(this.msgBox.firstChild);

		this.msgBox.scrollTop = this.msgBox.scrollHeight;
	});
}
MessageView.prototype.AddSeparator = function() {
	if (this.msgBox.children.length)
		this.pendingSeparator = true;
}

