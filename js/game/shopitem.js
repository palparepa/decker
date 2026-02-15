"use strict";

// shopitem.js



// Maximum levels of hardware
const g_nMaxHWLevel = [
	4, // HW_CHIP_BURNER
	5, // HW_SURGE_SUPP
	5, // HW_NEURAL_DAMPER
	3, // HW_TRACE_MONITOR
	2, // HW_BIO_MONITOR
	5, // HW_HIGH_BW_BUS
	1, // HW_MAPPER
	3, // HW_DESIGN_ASSIST
	1, // HW_PROXY
];

// Base cost of level 1 hardware. Actual cost is Base * 2^(Rating-1)
const g_nHWBaseCost = [
	1000,	// HW_CHIP_BURNER
	500,	// HW_SURGE_SUPP
	1000,	// HW_NEURAL_DAMPER
	250,	// HW_TRACE_MONITOR
	500,	// HW_BIO_MONITOR
	500,	// HW_HIGH_BW_BUS
	2000,	// HW_MAPPER
	2000,	// HW_DESIGN_ASSIST
	1500,	// HW_PROXY
];

// Base cost of level 1 chip. Actual cost is Base * Rating^2
const g_nChipBaseCost = [
	150,	// CHIP_CPU
	100,	// CHIP_ATTACK
	100,	// CHIP_DEFENSE
	100,	// CHIP_STEALTH
	100,	// CHIP_ANALYSIS
	125,	// CHIP_COPROCESSOR
];

// Names of chips
const g_szChipNames = [
	"CPU",
	"Attack Firmware",
	"Defense Firmware",
	"Stealth Firmware",
	"Analysis Firmware",
	"Coprocessor",
];



function ShopItem() {
	// Member Data
	this.m_szText = "";		// Item description
	this.m_nType = 0;		// Item type
	this.m_nSubType = 0;	// Item subtype
	this.m_nRating = 0;		// Item rating
	this.m_nPrice = 0;		// Price type
};

// Member Functions
ShopItem.prototype.Generate = function(nType) {
	// Set the type
	this.m_nType = nType;

	switch (nType) {
		case IT_SOFTWARE:
			// Type is random. Make sure it is not 'special'
			do {
				this.m_nSubType = Random(NUM_PROGRAMS);
			} while (this.m_nSubType === PROGRAM_CLIENT);

			// Rating is 1..6 + 2*lifestyle (0..4)
			this.m_nRating = (2*g_pChar.m_nLifestyle) + Random(6) + 1;

			// Alternate method: Rating = 1..4 + 4*LS
			// Base = Random(11)
			//   0..3 = 1
			//   4..6 = 2
			//   7..8 = 3
			//   9 = 4
			//   10 = Random(LS*4), or 1 if LS = 1 (Lower value programs)

			// Get the price
			this.m_nPrice = GetSoftwarePrice(this.m_nSubType, this.m_nRating);

			// Get the text
			this.m_szText = GetSoftwareText(this.m_nSubType,this.m_nRating);
			break;
		case IT_HARDWARE:
			// Type is random
			this.m_nSubType = Random(NUM_HW);

			// Generate the rating (1..1+LS)
			this.m_nRating = 1 + Random(g_pChar.m_nLifestyle+1);
			if (this.m_nRating > g_nMaxHWLevel[this.m_nSubType])
				this.m_nRating = g_nMaxHWLevel[this.m_nSubType];

			// Get the cost
			this.m_nPrice = GetHardwarePrice(this.m_nSubType,this.m_nRating);

			// Get the description
			this.m_szText = GetHardwareString(this.m_nSubType, this.m_nRating);

			break;
		case IT_CHIP:
			// Choose random type
			this.m_nSubType = Random(NUM_CHIPS);

			// Rating is 2..7 + 2*lifestyle (0..4)
			// Minimum is 2 because everyone already has at least rating 1 installed.
			this.m_nRating = (2*g_pChar.m_nLifestyle) + Random(6) + 2;

			// Get the price according to type
			this.m_nPrice = GetChipPrice(this.m_nSubType, this.m_nRating);

			// Get the description
			this.m_szText = g_szChipNames[this.m_nSubType]+"  Level "+this.m_nRating;
			break;
	}

	// Modify the price by a random factor (+/- 0..15%)
	this.m_nPrice += Math.floor( (this.m_nPrice * (Random(31)-15)) / 100 );
}


// Global Functions
function GetHardwarePrice(nType, nRating) {
	return (g_nHWBaseCost[nType] * (1<<(nRating-1)));
}

function GetChipName(nType) {
	return g_szChipNames[nType];
}

function GetChipPrice(nType, nRating) {
	return (nRating * nRating * g_nChipBaseCost[nType]);
}

function GetMaxHardwareRating(nType) {
	return g_nMaxHWLevel[nType];
}

function GetHardwareString(nHardware, nRating) {
	let szStr;

	switch (nHardware) {
		case HW_CHIP_BURNER	:
			szStr = "Chip Burner";
			if (nRating===2)
				szStr += " (Double Speed)";
			else if (nRating===3)
				szStr += " (Triple Speed)";
			else if (nRating===4)
				szStr += " (Quad Speed)";
			break;
		case HW_SURGE_SUPP	:
			szStr = "Surge Suppressor Level "+nRating;
			break;
		case HW_NEURAL_DAMPER:
			szStr = "Neural Damper Level "+nRating;
			break;
		case HW_TRACE_MONITOR:
			szStr = "Trace Monitor Level "+nRating;
			break;
		case HW_BIO_MONITOR	:
			szStr = "Bio Monitor";
			if (nRating === 2)
				szStr += " w/AutoDump";
			break;
		case HW_HIGH_BW_BUS	:
			szStr = "High Bandwidth Bus Level "+nRating;
			break;
		case HW_MAPPER	:
			szStr = "Proximity Mapper";
			break;
		case HW_DESIGN_ASSIST:
			szStr = "Design Assistant Level "+nRating;
			break;
		case HW_PROXY:
			szStr = "AntiTrace Proxy";
			break;
	}
	return szStr;
}

function GetHardwareName(nType) {
	return g_szHardwareName[nType];
}

function GetChipComplexity(nClass) {
	switch (nClass) {
		case CHIP_CPU:
		case CHIP_COPROCESSOR:
			return 5;
		default:
			return 4;
	}
}


ShopItem.prototype.Save = function(Buffer) {
	Buffer.addString(this.m_szText);
	Buffer.addInteger(this.m_nType);
	Buffer.addInteger(this.m_nSubType);
	Buffer.addInteger(this.m_nRating);
	Buffer.addInteger(this.m_nPrice);
}
ShopItem.prototype.Load = function(Buffer, version) {
	this.m_szText = Buffer.getString();
	this.m_nType = Buffer.getInteger();
	this.m_nSubType = Buffer.getInteger();
	this.m_nRating = Buffer.getInteger();
	this.m_nPrice = Buffer.getInteger();
}

