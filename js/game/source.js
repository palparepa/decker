"use strict";

// source.js

function Source() {
	this.m_nType = 0;
	this.m_nClass = 0;
	this.m_nRating = 0;
}

Source.prototype.Save = function(Buffer) {
	Buffer.addInteger(this.m_nType);
	Buffer.addInteger(this.m_nClass);
	Buffer.addInteger(this.m_nRating);
}
Source.prototype.Load = function(Buffer, version) {
	this.m_nType = Buffer.getInteger();
	this.m_nClass = Buffer.getInteger();
	this.m_nRating = Buffer.getInteger();
}

