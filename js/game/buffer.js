"use strict";

// buffer.js


function BufferReader(data) {
	this.data = data; // array of Uint8Array
	this.offset = 0;
}
BufferReader.prototype.getByte = function() {
	let R = this.data[this.offset++];
	if (R === undefined) throw null;
	return R;
}
BufferReader.prototype.getByteArray = function(N) {
	let R = [];
	while (N--)
		R.push(this.data[this.offset++]);
	if (R[R.length-1] === undefined) throw null;
	return R;
}
BufferReader.prototype.getString = function() {
	let length = this.getByte();
	let data = this.data.slice(this.offset, this.offset+length);
	this.offset += length-1;
	this.getByte(); // this is to cause an exception if there are less than 'length' bytes left
	return (new TextDecoder).decode(data);
}
BufferReader.prototype.getBoolean = function() {
	let R = this.getByte();
	if (R !== 1 && R !== 0) throw null;
	return !!R;
}
BufferReader.prototype.getWord = function() {
	let buffer = new ArrayBuffer(2);
	(new Uint8Array(buffer)).set( this.data.slice(this.offset,this.offset+2) );

	this.offset += 1;
	this.getByte(); // this is to cause an exception if there are less than 2 bytes left

	return (new Int16Array(buffer))[0];
}
BufferReader.prototype.getInteger = function() {
	let buffer = new ArrayBuffer(4);
	(new Uint8Array(buffer)).set( this.data.slice(this.offset,this.offset+4) );

	this.offset += 3;
	this.getByte(); // this is to cause an exception if there are less than 4 bytes left

	return (new Int32Array(buffer))[0];
}
BufferReader.prototype.getPoint = function() {
	return new Point( this.getInteger(), this.getInteger() );
}
BufferReader.prototype.getElement = function(array) {
	let nIndex = this.getInteger();
	if (nIndex < 0) return null;
	if (nIndex >= array.length) throw null; // out of bounds
	return array[nIndex];
}


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


function BufferWriter() {
	this.data = []; // array of Uint8Array
}
BufferWriter.prototype.getAll = function() {
	let size = this.data.reduce((a,b) => a + b.byteLength, 0);
	let result = new Uint8Array(size);

	let offset = 0;
	this.data.forEach(arr => {
		result.set(arr, offset);
		offset += arr.byteLength;
	});

	return result;
}

BufferWriter.prototype.addByte = function(v) {
	this.data.push( Uint8Array.of(v) );
}
BufferWriter.prototype.addByteArray = function(arr, N) {
	let R = new Uint8Array(N);
	for (let i=0; i<N; i++)
		R[i] = arr[i];
	this.data.push(R);
}
BufferWriter.prototype.addString = function(str) {
	let arr = (new TextEncoder).encode(str);
	this.addByte(arr.length);
	this.data.push(arr);
}
BufferWriter.prototype.addBoolean = function(v) {
	this.data.push( Uint8Array.of(v?1:0) );
}
BufferWriter.prototype.addWord = function(v) {
	let buffer = new ArrayBuffer(2);
	(new Int16Array(buffer))[0] = v;
	this.data.push( new Uint8Array(buffer) );
}
BufferWriter.prototype.addInteger = function(v) {
	let buffer = new ArrayBuffer(4);
	(new Int32Array(buffer))[0] = v;
	this.data.push( new Uint8Array(buffer) );
}
BufferWriter.prototype.addPoint = function(p) {
	this.addInteger(p.x);
	this.addInteger(p.y);
}
BufferWriter.prototype.addElement = function(elem, array) {
	this.addInteger( array.indexOf(elem) );
}


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// base64 encoding for Uint8Array's
function Buffer2String(data) {
	let binary = "";
	let len = data.length;
	for (let i=0; i<len; i++)
		binary += String.fromCharCode(data[i]);
	return window.btoa(binary);
}
function String2Buffer(str) {
	let binary = window.atob(str);
	let data = new Uint8Array(binary.length);
	for (let i=0; i<binary.length; i++)
		data[i] = binary.charCodeAt(i);
	return data;
}

