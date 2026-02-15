"use strict";

// gamefile.js

const SAVEGAME_ERROR_FORMAT = "The file format is invalid.";
const SAVEGAME_ERROR_UNKNOWN = "An unspecified error has occurred while reading the file.";


var GameFile = {};

GameFile.lastSlot = null;


// save current game into a file
GameFile.Export = function() {
	let data = GameFile.game2data(g_pChar);
	GameFile.data2file(data);
}

// load game from a file
GameFile.Import = function() {
	GameFile.file2data(data => {
		let R = GameFile.data2game(data);
		if ( R ) {
			g_pChar = R;
			Popup.closeAll();
			if (g_pChar.m_bOnRun) {
				Popup.matrix(null);
			} else {
				Popup.homeview();
			}
			Popup.alert("The game has been loaded.");
			GameFile.lastSlot = null;
		}
	});
}

// start a new game
GameFile.New = function() {
	Popup.newgame().onYes(R => {
		g_pChar = new Character();
		g_pChar.CreateNew(R.bonus);
		g_pChar.m_szName = R.name;
		g_pChar.m_nImage = R.avatar;
		g_pChar.m_bIronMan = R.ironman;
		g_pChar.m_bTooltips = R.tooltips;

		Popup.closeAll();
		Popup.homeview();
	});
	GameFile.lastSlot = null;
}

// save current game in a slot
GameFile.Save = function(slot) {
	let data = GameFile.game2data(g_pChar);
	localStorage.setItem("DeckerSave"+slot, Buffer2String(data));
	GameFile.lastSlot = slot;
}

// load game from a slot
GameFile.Load = function(slot) {
	let data = localStorage.getItem("DeckerSave"+slot);
	let R = GameFile.data2game(String2Buffer(data));
	if ( R ) {
		g_pChar = R;
		Popup.closeAll();
		if (g_pChar.m_bOnRun) {
			Popup.matrix(null);
		} else {
			Popup.homeview();
		}
		Popup.alert("The game has been loaded.");
		GameFile.lastSlot = slot;
	}
}

// returns basic data from a slot, null if slot is empty, false if slot has invalid data
GameFile.slotData = function(slot) {
	let data = localStorage.getItem("DeckerSave"+slot);
	if ( data === null )
		return null;

	let pChar = GameFile.data2game(String2Buffer(data), true);
	if (!pChar) return false;
	return {
		avatar     : pChar.m_nImage,
		ironman    : pChar.m_bIronMan,
		name       : pChar.m_szName,
		reputation : g_szRepLevelString[pChar.m_nRepLevel],
		money      : pChar.m_nCredits,
		date       : g_szMonthNames[pChar.m_nMonth] + " " + (pChar.m_nDayOfMonth+1) + ", " + pChar.m_nYear,
	};
}



////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// takes a character, returns its gamedata
GameFile.game2data = function(pChar) {
	let Buffer = new BufferWriter();
	Buffer.addWord(1); // Major version
	Buffer.addWord(12); // Minor version
	pChar.Save(Buffer);
	return Buffer.getAll();
}

// takes gamedata and returns a new character made from it. Or null if data is faulty.
// In case of error shows a popup with message, unless asked to be silent
GameFile.data2game = function(data, silent) {
	let Buffer = new BufferReader(data);
	let majorVersion = Buffer.getWord(); // Major version
	let minorVersion = Buffer.getWord(); // Minor version
	let version = majorVersion*1000+minorVersion;

	// Create a new, temporary character
	let pNewChar = new Character();
	try {
		pNewChar.Load(Buffer, version);
	} catch (e) {
		// an error occurred
		if (!silent) {
			if (e !== null)
				Popup.alert(SAVEGAME_ERROR_UNKNOWN);
			else
				Popup.alert(SAVEGAME_ERROR_FORMAT);
		}
		return null;
	}

	// Did we actually reach the end of the file? If so, a read must fail.
	try {
		Buffer.getByte();
	} catch(e) {
		if (e !== null) {
			if (!silent) Popup.alert(SAVEGAME_ERROR_FORMAT);
			return null;
		}
		// got an error! that means we are ok.

		// Return the loaded character
		return pNewChar;
	}

	// data extends beyond the end. This is a fail
	if (!silent) Popup.alert(SAVEGAME_ERROR_FORMAT);
	return null;
}



// opens a dialog, asking for a file to read.
// if cancelled, nothing happens.
// else, reads it and calls the callback with the read data.
// shows a popup if it can't read
GameFile.file2data = function(callback) {
	let input = document.createElement("input");
	input.type = "file";
	input.accept = ".dsg";
	input.onchange = () => {
		let file = input.files[0];
		// avoid processing big files
		if (file.size > 60000) { // I hope this is big enough for our purposes
			Popup.alert(SAVEGAME_ERROR_FORMAT);
			return;
		}
		let reader = new FileReader();
		Popup.blocker(); // to block game while reading
		reader.onerror = () => {
			Popup.close(); // unblock
			Popup.alert(SAVEGAME_ERROR_UNKNOWN);
		};
		reader.onload = () => {
			Popup.close(); // unblock
			callback(new Uint8Array(reader.result));
		};
		reader.readAsArrayBuffer(file);
	}
	input.click();
}

// takes data and opens a dialog to save it to a file
GameFile.data2file = function(data, name="decker.dsg") {
	let blob = new Blob([data], {type:"application/octet-binary"});
	let url = URL.createObjectURL(blob);

	let a = document.createElement("a");
	a.style.display = "none";
	a.href = url;
	a.download = name;
	document.body.appendChild(a);
	a.click();
	setTimeout(function() {
		document.body.removeChild(a);
		window.URL.revokeObjectURL(url);
	}, 0);
}

