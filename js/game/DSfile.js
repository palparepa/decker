"use strict";

// DSfile.js


const g_szValuableFileContents = [
	"Research data",
	"Chemical formulae",
	"Personnel files",
	"Financial data",
	"Grade reports",
	"Security files",
	"Security camera recordings",
	"Blueprints",
	"Employee evaluation records",
	"Product information",
	"Medical records",
	"Records of illegal activity",
	"Test results",
	"Inventory records",
];
const g_szUselessFileContents = [
	"Employee timesheets",
	"Sales brochures",
	"Employee mail",
	"Someone's poetry attempts",
	"A Christmas list",
	"Office party supply list",
	"Public service sign-up list",
	"Recording of the big game",
	"Garbage",
	"To-do list",
	"Outdated files",
	"Wedding guest list",
	"Bridal registry",
	"Grocery list",
	"Pictures of the family",
	"Pictures from office party",
	"Recordings from promotional event",
	"Yesterday's news",
	"Rejected ideas",
	"Someone's budget",
	"Garbled file",
	"Country music recordings",
	"Rock & Roll music recordings",
	"Easy listening music recordings",
	"Jazz music recordings",
	"Recording of Superbowl LXXXII",
	"Editorials",
	"Company history",
	"Educational media",
	"Hardware manual",
	"Software manual",
	"Motivational video",
	"A romance novel",
	"A sci-fi novel",
	"A mystery novel",
	"A thriller novel",
	"A romance holovid",
	"A sci-fi holovid",
	"A thriller holovid",
	"An action holovid",
	"A horror holovid",
	"Pirate copy of Starcraft 7",
	"A love letter",
	"Hate mail",
	"Joke of the day",
	"Top 10 list",
	"Letter to a relative",
	"Phonebook",
	"Travel brochures",
	"Junk mail",
	"Incomprehensible data",
	"Ramblings of a lunatic",
	"Recipe book",
	"A family tree",
];
const NUM_USELESS_FILES = g_szUselessFileContents.length;

const g_szClueString = "<Clue>";
const g_szPasscodeString = "<Passcode File>";
const g_szProgramString = "<Program>";
const g_szSourceString = "<Source Code>";


// File scan strings
const g_szScanString = [
	"Worthless",
	"Valuable",
	"*Passcode*",
	"*Clue*",
	"*Contract*",
	"*Program*",
	"*Source Code*",
	"*Source Code*",
];



function DSfile() {
	this.m_szName = "";				// File name
	this.m_nType = FT_USELESS;		// Type (Valuable, quest, useless, etc.)
	this.m_nValue = 0;				// Value of file (or type for programs)
	this.m_nContents = 0;			// Contents
	this.m_nState = STATE_IN_NODE;	// Current state
	this.m_pTapeworm = null;		// Guardian tapeworm
	this.m_nSize = 0;				// Size of file (MP)
}

DSfile.prototype.GetContentString = function() {
	switch (this.m_nType) {
		case FT_USELESS:  return g_szUselessFileContents[this.m_nContents];
		case FT_CLUE:     return g_szClueString;
		case FT_PASSCODE: return g_szPasscodeString;
		case FT_PROGRAM:  return g_szProgramString;
		case FT_P_SOURCE: return g_szSourceString;
		case FT_C_SOURCE: return g_szSourceString;
		case FT_VALUABLE: return g_szValuableFileContents[this.m_nContents];
		case FT_QUEST:    return g_szValuableFileContents[this.m_nContents];
		default:          return g_szValuableFileContents[this.m_nContents];
	}
}
DSfile.prototype.GetScanString = function() {
	return g_szScanString[this.m_nType];
}

DSfile.prototype.GetLoadTime = function() {
	// If have a high-speed connection, time is one turn
	if (g_pChar.m_pCurrentNode.m_pParentArea.m_pHighSpeedIONode !== null && g_pChar.m_pCurrentNode.m_pParentArea.m_pHighSpeedIONode.m_bActivated) {
		return 1;
	}

	// Time is size / (2^(bus size))
	let nRate = 1 << (g_pChar.m_nHardware[HW_HIGH_BW_BUS]);
	let nTime = Math.ceil(this.m_nSize / nRate);
	if (nTime < 1)
		nTime = 1;
	return nTime;
}
DSfile.prototype.IsValidForScanEval = function(nProgramClass) {
	if (nProgramClass === PROGRAM_SCAN) {
		if ( this.m_nState & STATE_SCAN ) return false; // if already scanned, invalid
		if ( !(this.m_nState & STATE_IN_NODE) ) return false; // if not in the node, invalid
		if ( this.m_pTapeworm !== null && !this.m_pTapeworm.m_bBypassed ) return false; // if with not-bypassed tapeworm, invalid
		return true;
	} else if (nProgramClass === PROGRAM_EVALUATE) {
		if ( !(this.m_nState & STATE_SCAN) ) return false; // if not scanned, invalid
		if ( this.m_nState & STATE_EVAL ) return false; // if already evaluated, invalid
		if ( !(this.m_nState & STATE_IN_NODE) ) return false; // if not in the node, invalid
		if ( this.m_nType === FT_USELESS ) return false; // if useless, invalid
		if ( this.m_nType === FT_QUEST ) return false; // if quest, invalid
		if ( this.m_pTapeworm !== null ) return false; // if with tapeworm, invalid
		return true;
	}

	return false; // shouldn't happen
}




DSfile.prototype.Generate = function(pParentNode) {
	// Choose contents
	switch (this.m_nType) {
		case FT_USELESS:
			// There is a 25% chance that this is a valuable file type with no value
			if (Random(4)===0) {
				// Change type to valuable
				this.m_nType = FT_VALUABLE;
				this.m_nContents = GetFileTypePerCorp();
			} else {
				this.m_nContents = Random(NUM_USELESS_FILES);
			}
			break;
		case FT_VALUABLE:
			this.m_nContents = GetFileTypePerCorp();

			// Set value according to difficulty (5d9 + (10*Diff), +/- 15%) Averages to 25+(10*Diff)
			this.m_nValue = (5+Random2(5,9)) + (10 * g_pChar.m_pSystem.m_nRating);
			this.m_nValue += Math.floor( (this.m_nValue * (Random(31)-15)) / 100 );
			break;
		case FT_QUEST:
			this.m_nContents = g_pChar.m_pCurrentContract.m_nTargetObject;
			break;
		case FT_CLUE:
			// No value here
			break;
		case FT_PROGRAM:
		case FT_P_SOURCE:
		case FT_C_SOURCE:
			if (this.m_nType === FT_C_SOURCE) {
				// Contents is actually chip type
				this.m_nContents = Random(NUM_CHIPS);
			} else {
				// Contents is actually program type
				// (no client programs allowed)
				do {
					this.m_nContents = Random(NUM_PROGRAMS);
				} while (this.m_nContents === PROGRAM_CLIENT);
			}
			// Value is rating
			let nRoll = Random(100);
			if (nRoll < 15)
				this.m_nValue = g_pChar.m_pSystem.m_nRating - 2;
			else if (nRoll < 45)
				this.m_nValue = g_pChar.m_pSystem.m_nRating - 1;
			else if (nRoll < 85)
				this.m_nValue = g_pChar.m_pSystem.m_nRating;
			else if (nRoll < 95)
				this.m_nValue = g_pChar.m_pSystem.m_nRating + 1;
			else //if (nRoll < 100)
				this.m_nValue = g_pChar.m_pSystem.m_nRating + 2;

			if (this.m_nValue < 1)
				this.m_nValue = 1;
			// No maximum size
			break;
	}

	// Compute size
	if (this.m_nType === FT_PROGRAM)
		this.m_nSize = GetProgramSize(this.m_nContents, this.m_nValue);
	else if (this.m_nType === FT_P_SOURCE)
		this.m_nSize = 2 * GetProgramSize(this.m_nContents, this.m_nValue);
	else if (this.m_nType === FT_C_SOURCE)
		this.m_nSize = 2 * GetChipComplexity(this.m_nContents) * this.m_nValue;
	else {
		let nBase = 2 * g_pChar.m_pSystem.m_nRating;
		this.m_nSize = nBase + Random2(nBase,4);
	}

	// Generate the file name
	let num = Random(0x10000).toString(16).toUpperCase();
	while (num.length < 4) num = "0" + num;

	this.m_szName = pParentNode.m_szName + "-" + num;
}


DSfile.prototype.Save = function(Buffer) {
	Buffer.addString(this.m_szName);
	Buffer.addInteger(this.m_nType);
	Buffer.addInteger(this.m_nValue);
	Buffer.addInteger(this.m_nContents);
	Buffer.addInteger(this.m_nState);
	// Note, we skip the tapeworm. It will be handled when ice is saved
	Buffer.addInteger(this.m_nSize);
}
DSfile.prototype.Load = function(Buffer, version) {
	this.m_szName = Buffer.getString();
	this.m_nType = Buffer.getInteger();
	this.m_nValue = Buffer.getInteger();
	this.m_nContents = Buffer.getInteger();
	this.m_nState = Buffer.getInteger();
	// Note, we skip the tapeworm. It will be handled when ice is saved
	this.m_nSize = Buffer.getInteger();
}

