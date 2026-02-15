"use strict";

// ice.js



// Image list indices
const IG_GEN_GATEWAY	= 0;
const IG_GEN_PROBE		= 1;
const IG_GEN_GUARDIAN	= 2;
const IG_GEN_TAPEWORM	= 3;
const IG_GEN_ATTACK		= 4;
const IG_GEN_TRACE		= 5;
const IG_GHOST1			= 6;
const IG_GHOST2			= 7;
const IG_GHOST3			= 8;
const IG_GHOST4			= 9;
const IG_GENIE			= 10;
const IG_WHIRLWIND		= 11;
const IG_BIG_GUY		= 12;
const IG_NINJA			= 13;
const IG_MONK			= 14;
const IG_SPHINX			= 15;
const IG_GOLEM			= 16;
const IG_EUNOCH			= 17;
const IG_TOUGHGUY1		= 18;
const IG_GARGOYLE		= 19;
const IG_DOG1			= 20;
const IG_DOG2			= 21;
const IG_EYE			= 22;
const IG_DRAGON			= 23;
const IG_KNIGHT1		= 24;
const IG_KNIGHT2		= 25;
const IG_TURTLE			= 26;
const IG_SPIDER1		= 27;
const IG_SPIDER2		= 28;
const IG_SCORPION		= 29;
const IG_GAZER1			= 30;
const IG_GAZER2			= 31;
const IG_GAZER3			= 32;
const IG_GAZER4			= 33;
const IG_SCOUT			= 34;
const IG_VINES			= 35;
const IG_SNAKE1			= 36;
const IG_SNAKE2			= 37;
const IG_FIREWALL		= 38;
const IG_GATE1			= 39;
const IG_FENCE			= 40;
const IG_GATE2			= 41;
const IG_BARRIER		= 42;
const IG_TOUGHGUY2		= 43;
const IG_DOORMAN		= 44;
const IG_POLICE1		= 45;
const IG_POLICE2		= 46;
const IG_RANGER			= 47;
const IG_FAIRY			= 48;
const IG_SHERLOCK		= 49;
const IG_GUARD			= 50;
const IG_PRIVATE_I		= 51;
const IG_CENTURION		= 52;
const IG_HIGHLANDER		= 53;
const IG_MARINE			= 54;
const IG_COWBOY			= 55;
const IG_SHERIFF		= 56;
const IG_CAVALRY		= 57;
const IG_BEES			= 58;
const IG_TANK			= 59;
const IG_MANTIS			= 60;
const IG_SAMURAI		= 61;
const IG_ROBOT			= 62;
const IG_VADER			= 63;
const IG_MOUTH			= 64;
const IG_GHOST5			= 65;
const IG_ATTACK_H		= 66;
const IG_ATTACK_P		= 67;
const IG_ATTACK_C		= 68;
const IG_DETECTIVE		= 69;
const IG_WORM			= 70;
const IG_ELECTRIC		= 71;
const IG_DYNAMITE		= 72;
const IG_BOMB			= 73;
const IG_TRAP			= 74;
const IG_TRAP_FILE		= 75;
const IG_DYNAMITE_FILE	= 76;
const IG_BOMB_FILE		= 77;
const IG_SNAKE3			= 78;


//--------------
// ICE database
//--------------
const g_idGateway = [
	{ szName:"Gateway",			nGraphic:IG_GEN_GATEWAY },
	{ szName:"Fence",			nGraphic:IG_FENCE },
	{ szName:"Barrier",			nGraphic:IG_BARRIER },
	{ szName:"Doorway",			nGraphic:IG_GATE1 },
	{ szName:"Blockade",		nGraphic:IG_BARRIER },
	{ szName:"Checkpoint",		nGraphic:IG_GATE2 },
	{ szName:"Bouncer",			nGraphic:IG_TOUGHGUY2 },
	{ szName:"Doorman",			nGraphic:IG_DOORMAN },
	{ szName:"Gateway Mk2",		nGraphic:IG_GEN_GATEWAY },
	{ szName:"Reinforced Fence",nGraphic:IG_FENCE },
	{ szName:"Roadblock",		nGraphic:IG_BARRIER },
	{ szName:"Gate",			nGraphic:IG_GATE1 },
	{ szName:"Barrier II",		nGraphic:IG_BARRIER },
	{ szName:"Checkpoint",		nGraphic:IG_GATE2 },
	{ szName:"BouncerEx",		nGraphic:IG_TOUGHGUY2 },
	{ szName:"Doorman 2.0",		nGraphic:IG_DOORMAN },
	{ szName:"Gateway Mk 3",	nGraphic:IG_GEN_GATEWAY },
	{ szName:"Reinforced Door",	nGraphic:IG_GATE1 },
	{ szName:"Electric Fence",	nGraphic:IG_FENCE },
	{ szName:"Big Bouncer",		nGraphic:IG_TOUGHGUY1 },
];

const g_idProbe = [
	{ szName:"Probe",			nGraphic:IG_GEN_PROBE },
	{ szName:"Gazer",			nGraphic:IG_GAZER1 },
	{ szName:"Bobby",			nGraphic:IG_POLICE2 },
	{ szName:"Snooper",			nGraphic:IG_GEN_PROBE },
	{ szName:"Inquisitor",		nGraphic:IG_GEN_PROBE },
	{ szName:"Gazer II",		nGraphic:IG_GAZER2 },
	{ szName:"Cop",				nGraphic:IG_POLICE1 },
	{ szName:"Probe Mk2",		nGraphic:IG_GEN_PROBE },
	{ szName:"Mystic Eye",		nGraphic:IG_EYE },
	{ szName:"Scout",			nGraphic:IG_SCOUT },
	{ szName:"Bobby 2.0",		nGraphic:IG_POLICE2 },
	{ szName:"Scout II",		nGraphic:IG_SCOUT },
	{ szName:"Police",			nGraphic:IG_POLICE1 },
	{ szName:"Magic Eye",		nGraphic:IG_EYE },
	{ szName:"Gazer III",		nGraphic:IG_GAZER3 },
	{ szName:"Probe Mk3",		nGraphic:IG_GEN_PROBE },
	{ szName:"Scout III",		nGraphic:IG_SCOUT },
	{ szName:"SuperFuzz",		nGraphic:IG_POLICE1 },
	{ szName:"Wizard Eye",		nGraphic:IG_EYE },
	{ szName:"Beholder",		nGraphic:IG_GAZER4 },
];

const g_idGuardian = [
	{ szName:"Guardian",		nGraphic:IG_GEN_GUARDIAN },
	{ szName:"Protector",		nGraphic:IG_TOUGHGUY1 },
	{ szName:"Sentry",			nGraphic:IG_GOLEM },
	{ szName:"Gargoyle",		nGraphic:IG_GARGOYLE },
	{ szName:"Guardian Mk2",	nGraphic:IG_GEN_GUARDIAN },
	{ szName:"Sphinx",			nGraphic:IG_SPHINX },
	{ szName:"Golem",			nGraphic:IG_GOLEM },
	{ szName:"Eunoch",			nGraphic:IG_EUNOCH },
	{ szName:"Protector 2",		nGraphic:IG_TOUGHGUY1 },
	{ szName:"Guardian Mk3",	nGraphic:IG_GEN_GUARDIAN },
	{ szName:"GynoSphinx",		nGraphic:IG_SPHINX },
	{ szName:"Gargoyle 2.0",	nGraphic:IG_GARGOYLE },
	{ szName:"Golem II",		nGraphic:IG_GOLEM },
	{ szName:"Protector 3",		nGraphic:IG_TOUGHGUY1 },
	{ szName:"Guardian Mk4",	nGraphic:IG_GEN_GUARDIAN },
	{ szName:"Protector 3",		nGraphic:IG_TOUGHGUY1 },
	{ szName:"EunochEx",		nGraphic:IG_EUNOCH },
	{ szName:"Guardian Mk5",	nGraphic:IG_GEN_GUARDIAN },
	{ szName:"Golem III",		nGraphic:IG_GOLEM },
	{ szName:"AndroSphinx",		nGraphic:IG_SPHINX },
];

const g_idTapeworm = [
	{ szName:"Tapeworm",		nGraphic:IG_GEN_TAPEWORM },
	{ szName:"Boa",				nGraphic:IG_SNAKE2 },
	{ szName:"Kudzu",			nGraphic:IG_VINES },
	{ szName:"Anaconda",		nGraphic:IG_SNAKE1 },
	{ szName:"Boa 2.0",			nGraphic:IG_SNAKE2 },
	{ szName:"Tapeworm Mk2",	nGraphic:IG_GEN_TAPEWORM },
	{ szName:"Kudzu II",		nGraphic:IG_VINES },
	{ szName:"Anaconda 2.1",	nGraphic:IG_SNAKE1 },
	{ szName:"Boa 3.0",			nGraphic:IG_SNAKE2 },
	{ szName:"Tapeworm Mk3",	nGraphic:IG_GEN_TAPEWORM },
	{ szName:"Boa 3.1a",		nGraphic:IG_SNAKE2 },
	{ szName:"Kudzu III",		nGraphic:IG_VINES },
	{ szName:"Anaconda 3.0",	nGraphic:IG_SNAKE1 },
	{ szName:"Boa 3.1",			nGraphic:IG_SNAKE2 },
	{ szName:"Tapeworm Mk4",	nGraphic:IG_GEN_TAPEWORM },
	{ szName:"StrangleVine",	nGraphic:IG_VINES },
	{ szName:"Anaconda 4.2",	nGraphic:IG_SNAKE1 },
	{ szName:"Boa 4.0",			nGraphic:IG_SNAKE2 },
	{ szName:"Tapeworm Mk5",	nGraphic:IG_GEN_TAPEWORM },
	{ szName:"StrangleVine II",	nGraphic:IG_VINES },
];

const g_idDataBomb = [
	{ szName:"Data Bomb",		nGraphic:IG_BOMB_FILE },
	{ szName:"Dynamyte 1.0",	nGraphic:IG_DYNAMITE_FILE },
	{ szName:"Trap",			nGraphic:IG_TRAP_FILE },
	{ szName:"Data Bomb Mk2",	nGraphic:IG_BOMB_FILE },
	{ szName:"Dynamyte 2.0",	nGraphic:IG_DYNAMITE_FILE },
	{ szName:"Trap II",			nGraphic:IG_TRAP_FILE },
	{ szName:"Dynamyte 2.1",	nGraphic:IG_DYNAMITE_FILE },
	{ szName:"Data Bomb Mk3",	nGraphic:IG_BOMB_FILE },
	{ szName:"Trap III",		nGraphic:IG_TRAP_FILE },
	{ szName:"Da Bomb",			nGraphic:IG_BOMB_FILE },
];

const g_idAttack = [
	{ szName:"Attack",			nGraphic:IG_GEN_ATTACK },
	{ szName:"Brute",			nGraphic:IG_BIG_GUY },
	{ szName:"Grunt",			nGraphic:IG_MARINE },
	{ szName:"Centurion",		nGraphic:IG_CENTURION },
	{ szName:"Attack Mk2",		nGraphic:IG_GEN_ATTACK },
	{ szName:"Enforcer",		nGraphic:IG_BIG_GUY },
	{ szName:"Wolf",			nGraphic:IG_DOG2 },
	{ szName:"Soldier",			nGraphic:IG_MARINE },
	{ szName:"Attack Mk3",		nGraphic:IG_GEN_ATTACK },
	{ szName:"Centurion II",	nGraphic:IG_CENTURION },
	{ szName:"Dire Wolf",		nGraphic:IG_DOG2 },
	{ szName:"Attack Mk4",		nGraphic:IG_GEN_ATTACK },
	{ szName:"Marine",			nGraphic:IG_MARINE },
	{ szName:"Worg",			nGraphic:IG_DOG2 },
	{ szName:"Centurion III",	nGraphic:IG_CENTURION },
	{ szName:"Barbarian",		nGraphic:IG_BIG_GUY },
	{ szName:"Werewolf",		nGraphic:IG_DOG2 },
	{ szName:"Attack Mk5",		nGraphic:IG_GEN_ATTACK },
	{ szName:"Centurion IV",	nGraphic:IG_CENTURION },
	{ szName:"Green Beret",		nGraphic:IG_MARINE },
];

const g_idAttackHardened = [
	{ szName:"Attack-H",		nGraphic:IG_ATTACK_H },
	{ szName:"Knight",			nGraphic:IG_KNIGHT1 },
	{ szName:"Tank",			nGraphic:IG_TANK },
	{ szName:"Turtle",			nGraphic:IG_TURTLE },
	{ szName:"Attack-H Mk2",	nGraphic:IG_ATTACK_H },
	{ szName:"Knight II",		nGraphic:IG_KNIGHT1 },
	{ szName:"Terrapin",		nGraphic:IG_TURTLE },
	{ szName:"Sherman",			nGraphic:IG_TANK },
	{ szName:"Attack-H Mk3",	nGraphic:IG_ATTACK_H },
	{ szName:"Knight III",		nGraphic:IG_KNIGHT1 },
	{ szName:"Tortoise",		nGraphic:IG_TURTLE },
	{ szName:"Attack-H Mk4",	nGraphic:IG_ATTACK_H },
	{ szName:"Dragon Turtle",	nGraphic:IG_TURTLE },
	{ szName:"Knight IV",		nGraphic:IG_KNIGHT1 },
	{ szName:"Bradley",			nGraphic:IG_TANK },
];

const g_idAttackPhasing = [
	{ szName:"Attack-P",		nGraphic:IG_ATTACK_P },
	{ szName:"Bugs",			nGraphic:IG_BEES },
	{ szName:"Spook",			nGraphic:IG_GHOST3 },
	{ szName:"Neophyte",		nGraphic:IG_MONK },
	{ szName:"Attack-P Mk2",	nGraphic:IG_ATTACK_P },
	{ szName:"Bees",			nGraphic:IG_BEES },
	{ szName:"Ghost",			nGraphic:IG_GHOST2 },
	{ szName:"Disciple",		nGraphic:IG_MONK },
	{ szName:"Shade",			nGraphic:IG_GHOST4 },
	{ szName:"Wasps",			nGraphic:IG_BEES },
	{ szName:"Attack-P Mk3",	nGraphic:IG_ATTACK_P },
	{ szName:"Monk",			nGraphic:IG_MONK },
	{ szName:"Phantom",			nGraphic:IG_GHOST4 },
	{ szName:"Hornets",			nGraphic:IG_BEES },
	{ szName:"Quai Chang Kain",	nGraphic:IG_MONK },
];

const g_idAttackCrash = [
	{ szName:"Attack-C",		nGraphic:IG_ATTACK_C },
	{ szName:"Spider",			nGraphic:IG_SPIDER1 },
	{ szName:"Scorpion",		nGraphic:IG_SCORPION },
	{ szName:"Rattler",			nGraphic:IG_SNAKE2 },
	{ szName:"Attack-C Mk2",	nGraphic:IG_ATTACK_C },
	{ szName:"Copperhead",		nGraphic:IG_SNAKE3 },
	{ szName:"Scorpion 2.0",	nGraphic:IG_SCORPION },
	{ szName:"Attack-C Mk3",	nGraphic:IG_ATTACK_C },
	{ szName:"Spider II",		nGraphic:IG_SPIDER1 },
	{ szName:"Scorpion 2.3",	nGraphic:IG_SCORPION },
	{ szName:"Cottonmouth",		nGraphic:IG_SNAKE3 },
	{ szName:"Spider III",		nGraphic:IG_SPIDER1 },
	{ szName:"Attack-C Mk4",	nGraphic:IG_ATTACK_C },
	{ szName:"Scorpion 3.0",	nGraphic:IG_SCORPION },
	{ szName:"Black Widow",		nGraphic:IG_SPIDER1 },
];

const g_idAttackLethal = [
	{ szName:"Attack-L",		nGraphic:IG_GEN_ATTACK },
	{ szName:"Cowboy",			nGraphic:IG_COWBOY },
	{ szName:"Attack-L Mk2",	nGraphic:IG_GEN_ATTACK },
	{ szName:"Wrangler",		nGraphic:IG_COWBOY },
	{ szName:"Executioner",		nGraphic:IG_BIG_GUY },
	{ szName:"Sheriff",			nGraphic:IG_SHERIFF },
	{ szName:"Attack-L Mk3",	nGraphic:IG_GEN_ATTACK },
	{ szName:"Executioner II",	nGraphic:IG_BIG_GUY },
	{ szName:"Marshal",			nGraphic:IG_SHERIFF },
	{ szName:"Highlander",		nGraphic:IG_HIGHLANDER },
];

const g_idAttackLethalHardened = [
	{ szName:"Attack-LH",		nGraphic:IG_ATTACK_H },
	{ szName:"Killbot",			nGraphic:IG_ROBOT },
	{ szName:"Mantis",			nGraphic:IG_MANTIS },
	{ szName:"Attack-LH Mk2",	nGraphic:IG_ATTACK_H },
	{ szName:"Mantis II",		nGraphic:IG_MANTIS },
	{ szName:"Crusader",		nGraphic:IG_KNIGHT2 },
	{ szName:"Attack-LH Mk3",	nGraphic:IG_ATTACK_H },
	{ szName:"Mantis II",		nGraphic:IG_MANTIS },
	{ szName:"Paladin",			nGraphic:IG_KNIGHT2 },
	{ szName:"Vader",			nGraphic:IG_VADER },
];

const g_idAttackLethalPhasing = [
	{ szName:"Attack-LP",		nGraphic:IG_ATTACK_P },
	{ szName:"Wraith",			nGraphic:IG_GHOST1 },
	{ szName:"Phase Spider",	nGraphic:IG_SPIDER2 },
	{ szName:"Twister",			nGraphic:IG_WHIRLWIND },
	{ szName:"Attack-LP Mk2",	nGraphic:IG_ATTACK_P },
	{ szName:"Killer Bees",		nGraphic:IG_BEES },
	{ szName:"Spectre",			nGraphic:IG_GHOST5 },
	{ szName:"Attack-LP Mk3",	nGraphic:IG_ATTACK_P },
	{ szName:"Cyclone",			nGraphic:IG_WHIRLWIND },
	{ szName:"Ninja",			nGraphic:IG_NINJA },
];

const g_idAttackLethalCrash = [
	{ szName:"Attack-LC",		nGraphic:IG_ATTACK_C },
	{ szName:"Two-Step",		nGraphic:IG_SNAKE3 },
	{ szName:"Wyvern",			nGraphic:IG_DRAGON },
	{ szName:"Genie",			nGraphic:IG_GENIE },
	{ szName:"Attack-LC Mk2",	nGraphic:IG_ATTACK_C },
	{ szName:"Black Widow",		nGraphic:IG_SPIDER2 },
	{ szName:"Efreet",			nGraphic:IG_GENIE },
	{ szName:"Mamba",			nGraphic:IG_SNAKE3 },
	{ szName:"Attack-LC Mk3",	nGraphic:IG_ATTACK_C },
	{ szName:"Dragon",			nGraphic:IG_DRAGON },
];

const g_idTrace = [
	{ szName:"Trace",			nGraphic:IG_GEN_TRACE },
	{ szName:"Hound",			nGraphic:IG_DOG1 },
	{ szName:"Tracker",			nGraphic:IG_SCOUT },
	{ szName:"Private Eye",		nGraphic:IG_PRIVATE_I },
	{ szName:"Trace Mk2",		nGraphic:IG_GEN_TRACE },
	{ szName:"Tracker II",		nGraphic:IG_SCOUT },
	{ szName:"Blue Tick Hound",	nGraphic:IG_DOG1 },
	{ szName:"Private Eye 2.0",	nGraphic:IG_PRIVATE_I },
	{ szName:"Sherlock",		nGraphic:IG_SHERLOCK },
	{ szName:"Trace Mk3",		nGraphic:IG_GEN_TRACE },
	{ szName:"Tracker III",		nGraphic:IG_SCOUT },
	{ szName:"Bloodhound",		nGraphic:IG_DOG1 },
	{ szName:"Sherlock II",		nGraphic:IG_SHERLOCK },
	{ szName:"Private Eye 3.0",	nGraphic:IG_PRIVATE_I },
	{ szName:"Trace Mk4",		nGraphic:IG_GEN_TRACE },
	{ szName:"Mastiff",			nGraphic:IG_DOG2 },
	{ szName:"Tracker IV",		nGraphic:IG_SCOUT },
	{ szName:"Sherlock III",	nGraphic:IG_SHERLOCK },
	{ szName:"Trace Mk5",		nGraphic:IG_GEN_TRACE },
	{ szName:"Hound of the Baskervilles",	nGraphic:IG_DOG2 },
];

const g_idTraceDump = [
	{ szName:"Trace & Dump",	nGraphic:IG_GEN_TRACE },
	{ szName:"Detective",		nGraphic:IG_DETECTIVE },
	{ szName:"Ranger",			nGraphic:IG_RANGER },
	{ szName:"Investigator",	nGraphic:IG_PRIVATE_I },
	{ szName:"Trace & Dump Mk2",nGraphic:IG_GEN_TRACE },
	{ szName:"Detective 2.2",	nGraphic:IG_DETECTIVE },
	{ szName:"Ranger II",		nGraphic:IG_RANGER },
	{ szName:"Investigator",	nGraphic:IG_PRIVATE_I },
	{ szName:"Trace & Dump Mk3",nGraphic:IG_GEN_TRACE },
	{ szName:"Detective 3.1",	nGraphic:IG_DETECTIVE },
	{ szName:"Ranger III",		nGraphic:IG_RANGER },
	{ szName:"Investigator",	nGraphic:IG_PRIVATE_I },
	{ szName:"Trace & Dump Mk4",nGraphic:IG_GEN_TRACE },
	{ szName:"Detective 4.0",	nGraphic:IG_DETECTIVE },
	{ szName:"Ranger IV",		nGraphic:IG_RANGER },
];

const g_idTraceFry = [
	{ szName:"Trace & Fry",		nGraphic:IG_GEN_TRACE },
	{ szName:"Mindworm",		nGraphic:IG_WORM },
	{ szName:"Zapp",			nGraphic:IG_ELECTRIC },
	{ szName:"Trace & Fry Mk2",	nGraphic:IG_GEN_TRACE },
	{ szName:"Mindworm 2.0",	nGraphic:IG_WORM },
	{ szName:"SuperZapp",		nGraphic:IG_ELECTRIC },
	{ szName:"Mindworm 3.1",	nGraphic:IG_WORM },
	{ szName:"Trace & Fry Mk3",	nGraphic:IG_GEN_TRACE },
	{ szName:"Mindworm 4.0",	nGraphic:IG_WORM },
	{ szName:"MegaZapp",		nGraphic:IG_ELECTRIC },
];

// Type strings
const g_szType = [
	"Gateway",
	"Probe",
	"Guardian",
	"Tapeworm",
	"Attack",
	"Trace",
];

const g_szAttackType = [
	"Attack",
	"Attack (Hardened)",
	"Attack (Phasing)",
	"Attack (Crash)",
];

const g_szKillerAttackType = [
	"Killer",
	"Killer (Hardened)",
	"Killer (Phasing)",
	"Killer (Crash)",
];

const g_szTraceType = [
	"Trace",
	"Trace & Dump",
	"Trace & Fry",
];

const g_szTapewormType = [
	"Tapeworm",
	"DataBomb",
];


function Ice() {
	// Fixed data
	this.m_szName = "";
	this.m_nType = 0;
	this.m_nSubType = 0;			// For gateway, gives direction
	this.m_nRating = 0;
	this.m_nImage = 0;
	this.m_bResponse = false;		// Response IC flag for black ice
	this.m_pHomeNode = null;		// The home node for this ICE
	this.m_pFile = null;			// File for tapeworms

	// Health status
	this.m_nHealth = MAX_HEALTH;
	this.m_nSlowLevel = 0;			// Affected by slow program - level is # turns slowed
	this.m_bSkippedLastTurn = false;// Did we skip the last turn because of the slow?
	this.m_nConfusionLevel = 0;		// Affected by confusion program - level is # turns confused
	this.m_nWeakenLevel = 0;		// Affected by weaken program - level is # turns weakened
	this.m_nVirusLevel = 0;			// Affected by virus program - level is number of turns to take damage
	this.m_nAnalyzed = 0;			// Has this ice been analyzed?

	// Location
	this.m_pCurrentNode = null;
	this.m_ptNodeLoc = new Point(0,0);

	// Behavior flags
	this.m_nState = 0;				// Current state
	this.m_bBypassed = false;		// Was this ice bypassed?
	this.m_bWasAccessed = false;	// Was this ice accessed by the player
	this.m_pTargetNode = null;		// Node we are moving to
	this.m_nLastDir = DIR_NONE;		// Direction we moved last time
}


Ice.prototype.GetTypeString = function() {
	if (this.m_nAnalyzed) {
		if (this.m_nType === ICE_ATTACK) {
			if (this.m_nSubType & AST_MASK_KILLER)
				return g_szKillerAttackType[this.m_nSubType - AST_MASK_KILLER];
			else
				return g_szAttackType[this.m_nSubType];
		} else if (this.m_nType === ICE_TRACE) {
			return g_szTraceType[this.m_nSubType];
		} else if (this.m_nType === ICE_TAPEWORM) {
			return g_szTapewormType[this.m_nSubType];
		}
	}

	// Return only basic information
	return g_szType[this.m_nType];
}

Ice.prototype.GetNotes = function() {
	let szStr = "";

	switch (this.m_nType) {
		case ICE_GATEWAY:
			szStr = "Bars passageway to another node.";
			break;
		case ICE_PROBE:
			szStr = "Searches for intruders in the system.";
			break;
		case ICE_GUARDIAN:
			szStr = "Guards access to the node.";
			break;
		case ICE_TAPEWORM:
			szStr = "Guards a file. Will self-destruct on illegal access, taking the file with it.";
			if (this.m_nAnalyzed) {
				if (this.m_nSubType === TWST_DATABOMB)
					szStr += " Will attack on self destruct.";
			}
			break;
		case ICE_ATTACK:
			if (!this.m_nAnalyzed)
				szStr = "Attacks intruders.";
			else {
				if (this.m_nSubType & AST_MASK_KILLER)
					szStr = "Attacks intruders lethally.";
				else
					szStr = "Attacks intruders normally.";

				if (this.m_nSubType & AST_MASK_HARDENED)
					szStr += " Resistant to non-piercing attacks.";
				else if (this.m_nSubType & AST_MASK_PHASING)
					szStr += " Resistant to non-area attacks.";
				else if (this.m_nSubType & AST_MASK_CRASH)
					szStr += " Can crash programs on successful hits.";
			}
			break;
		case ICE_TRACE:
			szStr = "Attempts to trace an intruder's signal in the system.";
			if (this.m_nAnalyzed) {
				if (this.m_nSubType === TST_DUMP)
					szStr += " Can attempt an extended trace in order to dump the decker.";
				else if (this.m_nSubType === TST_FRY)
					szStr += " Can attempt an extended trace in order to dump the decker and attempt to fry a chip.";
			}
			break;
	}

	return szStr;
}

Ice.prototype.LoadInitData = function() {
	// Get the index of the name/graphic to use
	let nInitDataIndex;
	if (this.m_nRating >=20)
		nInitDataIndex = 19;
	else
		nInitDataIndex = (this.m_nRating - 1);

	// Get the appropriate database entry
	let pIceData = null;
	switch (this.m_nType) {
		case ICE_GATEWAY:
			pIceData = g_idGateway[nInitDataIndex];
			break;
		case ICE_PROBE:
			pIceData = g_idProbe[nInitDataIndex];
			break;
		case ICE_GUARDIAN:
			pIceData = g_idGuardian[nInitDataIndex];
			break;
		case ICE_TAPEWORM:
			switch (this.m_nSubType) {
				case TWST_NORMAL:
					pIceData = g_idTapeworm[nInitDataIndex];
					break;
				case TWST_DATABOMB:
					pIceData = g_idDataBomb[nInitDataIndex-10];
					break;
			}
			break;
		case ICE_ATTACK:
			switch (this.m_nSubType) {
				case AST_NORMAL:
					pIceData = g_idAttack[nInitDataIndex];
					break;
				case AST_HARDENED:
					pIceData = g_idAttackHardened[nInitDataIndex-5];
					break;
				case AST_PHASING:
					pIceData = g_idAttackPhasing[nInitDataIndex-5];
					break;
				case AST_CRASH:
					pIceData = g_idAttackCrash[nInitDataIndex-5];
					break;
				case AST_KILLER:
					pIceData = g_idAttackLethal[nInitDataIndex-10];
					break;
				case AST_KILLER_H:
					pIceData = g_idAttackLethalHardened[nInitDataIndex-10];
					break;
				case AST_KILLER_P:
					pIceData = g_idAttackLethalPhasing[nInitDataIndex-10];
					break;
				case AST_KILLER_C:
					pIceData = g_idAttackLethalCrash[nInitDataIndex-10];
					break;
			}
			break;
		case ICE_TRACE:
			switch (this.m_nSubType) {
				case TST_NORMAL:
					pIceData = g_idTrace[nInitDataIndex];
					break;
				case TST_DUMP:
					pIceData = g_idTraceDump[nInitDataIndex-5];
					break;
				case TST_FRY:
					pIceData = g_idTraceFry[nInitDataIndex-10];
					break;
			}
			break;
	}

	// Load the necessary items
	let num = Random(0x10000).toString(16).toUpperCase();
	while (num.length < 4) num = "0" + num;

	this.m_szName = pIceData.szName+" "+num;
	this.m_nImage = pIceData.nGraphic;
}

Ice.prototype.GetEffectiveRating = function(nType, bIncludeAnalyze=true) {
	// Start with base rating
	let nRating = this.m_nRating;

	// Modify by condition
	nRating += GetConditionModifier(this.m_nHealth);

	// Modify by weaken level
	if (this.m_nWeakenLevel > 0)
		nRating -= 4;

	// If scanned, reduce rating
	if (this.bIncludeAnalyze)
		nRating -= this.m_nAnalyzed;

	// Modify according to rating type
	if (nType === RATING_COMBAT) {
		// White ice has a penalty to combat
		if (this.m_nType <= MAX_WHITE)
			nRating -= 2;
	} else if (nType === RATING_SENSORS) {
		// White ice gets bonus to sensors if alarm set
		if (this.m_nType <= MAX_WHITE) {
			if (g_pChar.m_pSystem.m_nAlert !== ALERT_GREEN)
				nRating += 2;
		}
	}

	return nRating;
}

Ice.prototype.HasQueried = function() {
	if ( this.m_nState === STATE_QUERIED1 || this.m_nState === STATE_QUERIED2 || this.m_nState === STATE_QUERIED3 )
		return true;
	else
		return false;
}


Ice.prototype.NoticedPlayer = function() {
	// See if a hide program is active
	if (g_pChar.m_pActiveHide !== null) {
		if (DoRunProgramVsIce(g_pChar.m_pActiveHide, this)) {
			// Not noticed
			MV.l_MessageView.AddMessage(this.m_szName+" fails to notice you.", BLACK);
			return false;
		}
	}

	return true;
}

Ice.prototype.DoWander = function() {
	let nDirOpen = [];

	// Get the directions available
	for (let nDir = 0; nDir < 4; nDir++) {
		// Skip last direction
		if (this.m_nLastDir === OppDir(nDir)) continue;

		// If open, go
		if (this.m_pCurrentNode.m_pAdjNode[nDir] !== null)
			nDirOpen.push(nDir);
	}

	// If nothing open, go back where we came from
	if ( !nDirOpen.length ) {
		// Last direction is only direction
		this.DoMove(OppDir(this.m_nLastDir));
	} else {
		// Choose a random direction from the ones available
		let nDir = nDirOpen[Random(nDirOpen.length)];

		// Move to this node
		this.DoMove(nDir);
	}
}

Ice.prototype.DoQuery = function() {
	let p;

	// If we have been bypassed, ignore
	if (this.m_bBypassed) return false;

	// If the player has already deceived in this node, ignore
	if (this.m_nRating <= g_pChar.m_nHighestDeceivedIce) {
		this.m_bBypassed = true;
		return false;
	}

	// Look for a higher-rated ice who has queried
	for (p = 0; ; p++) {
		let pIce = g_pChar.m_pSystem.m_olIceList[p];

		// If this is us, we will do it (because ice are sorted by rating)
		if (pIce === this) break;

		if (pIce.HasQueried()) {
			// Wait for the other one to get an answer
			// Keep the same state
			return true;
		}
	}

	// If the decker has a decoy active, set an alert
	if (g_pChar.m_nDecoyCount > 0) {
		// Try to signal an alarm, because we are hostile
		DoSetAlert(this, ALERT_RED);
		return true;
	}

	MV.PlayGameSound(SOUND_QUERIED);

	// Do the query
	MV.DoQuery(this);
	this.m_nState = STATE_QUERIED1;

	// Set all below us who have queried to not queried, so that we only have one at a time who are querying
	// Due to the reordering, the querying one should always be first, so this should be useless and never happen
	for (p++; p < g_pChar.m_pSystem.m_olIceList.length; p++) {
		let pIce = g_pChar.m_pSystem.m_olIceList[p];

		if (pIce.HasQueried()) {
			console.log("DOES THIS _EVER_ HAPPEN?");
			// Change the state
			if (pIce.m_nType === ICE_GATEWAY || pIce.m_nType === ICE_GUARDIAN || pIce.m_nType === ICE_TAPEWORM)
				pIce.m_nState = STATE_GUARDING;
			else
				pIce.m_nState = STATE_FOLLOWING;
		}
	}

	return true;
}


Ice.prototype.DoMove = function(nDir) {
	// Special case for ice being re-entered into the system
	if (nDir !== DIR_NONE && nDir !== DIR_CENTER) {
		// Are we leaving the player's node?
		if (this.m_pCurrentNode === g_pChar.m_pCurrentNode) {
			// Remove us from the ICE list
			g_pChar.m_olCurrentIceList.remove(this);

			// If this was the last ICE to leave the node, clear the 'highest deceived level'
			if (g_pChar.m_olCurrentIceList.length === 0)
				g_pChar.m_nHighestDeceivedIce = 0;

			MV.PlayGameSound(SOUND_ICELEAVENODE);

			// Send a message
			MV.l_MessageView.AddMessage(this.m_szName+" has left the node.", BLACK);

			// Were we the targetted ice?
			if (g_pChar.m_pTargettedIce === this) {
				g_pChar.m_pTargettedIce = null;
				MV.UpdateControls();
			}

			// Erase the ice
			MV.l_NodeView.EraseIce(this);
		}

		// Change our node
		this.m_pCurrentNode = this.m_pCurrentNode.m_pAdjNode[nDir];
	}

	// Save our direction
	this.m_nLastDir = nDir;

	// Choose a location
	if (this.m_pCurrentNode === this.m_pHomeNode) {
		// If this is an ice returning to its home node, put it in the correct place
		// Put gateways at the door they will guard, others in the middle
		if (this.m_nType === ICE_GATEWAY)
			this.m_ptNodeLoc = this.m_pCurrentNode.ChooseLocation(this.m_nSubType);
		else
			this.m_ptNodeLoc = this.m_pCurrentNode.ChooseLocation(DIR_CENTER);
	} else if (nDir === DIR_NONE || nDir === DIR_CENTER) {
		// Check for entering by non-standard method (i.e. reactivation)
		this.m_ptNodeLoc = this.m_pCurrentNode.ChooseLocation(nDir);
	} else {
		// Normal entry
		this.m_ptNodeLoc = this.m_pCurrentNode.ChooseLocation(OppDir(nDir));
	}

	// Are we now in the player's node?
	if (this.m_pCurrentNode === g_pChar.m_pCurrentNode) {
		MV.PlayGameSound(SOUND_ICEENTERNODE);

		// Send a message
		MV.l_MessageView.AddMessage(this.m_szName+" has entered the node.", BLACK);

		// Add us to the current ice list
		g_pChar.m_olCurrentIceList.push(this);

		// Draw the picture
		MV.l_NodeView.DrawIce(this);

		if ( (this.m_nState & STATE_MASK_HOSTILE) || g_pChar.m_bTraced ) {
			// If this is a hostile ice, mark all ice in node as hostile
			MarkIceAsHostile();
		} else  {
			// If there are hostile ice in the node, mark this one as hostile
			let bHostile = false;
			g_pChar.m_olCurrentIceList.forEach(pTmpIce => {
				if (pTmpIce.m_nState & STATE_MASK_HOSTILE)
					bHostile = true;
			});

			if (bHostile) {
				// Mark us as hostile
				if ( this.m_nType === ICE_PROBE || this.m_nType === ICE_ATTACK || this.m_nType === ICE_TRACE )
					this.m_nState = STATE_ATTACKING;
				else
					this.m_nState = STATE_MOVING_H; // We must be guardian or gateway moving into position
			} else {
				// If player has deceived in this node, we may be bypassed
				if (g_pChar.m_nHighestDeceivedIce >= this.m_nRating)
					this.m_bBypassed = true;
			}
		}
	}
}



Ice.prototype.DoAction = function() {
	// If we are not in the player's node, clear the bypassed flag
	if (this.m_pCurrentNode !== g_pChar.m_pCurrentNode)
		this.m_bBypassed = false;

	//------------------------------------------
	// Handle any special conditions on the ICE
	//------------------------------------------
	// See if we are slowed
	if (this.m_nSlowLevel) {
		this.m_nSlowLevel--;
		if (this.m_nSlowLevel===0) {
			MV.l_MessageView.AddMessage(this.m_szName+" is no longer slowed", BLACK);
		} else {
			if (this.m_bSkippedLastTurn) {
				// We can do this turn
				this.m_bSkippedLastTurn = false;
			} else {
				// Skip this turn
				this.m_bSkippedLastTurn = true;
				return;
			}
		}
	}

	// Do we have a virus?
	if (this.m_nVirusLevel>0) {
		this.m_nVirusLevel--;

		if (this.m_nVirusLevel===0) {
			MV.l_MessageView.AddMessage(this.m_szName+" is no longer infected", BLACK);
		} else {
			// Take a point of damage
			this.m_nHealth--;
			if (this.m_nHealth===0) {
				this.Crash();
				return;
			}
		}
	}

	// Are we confused?
	if (this.m_nConfusionLevel>0) {
		this.m_nConfusionLevel--;

		if (this.m_nConfusionLevel===0) {
			MV.l_MessageView.AddMessage(this.m_szName+" is no longer confused", BLACK);
		}
	}

	// Are we weakened?
	if (this.m_nWeakenLevel>0) {
		this.m_nWeakenLevel--;

		if (this.m_nWeakenLevel===0) {
			MV.l_MessageView.AddMessage(this.m_szName+" is no longer weakened",BLACK);
		}
	}


	//----------------------------------
	// Do the ICE actions for this turn
	//----------------------------------
	// If we are confused, choose a random action
	if (this.m_nConfusionLevel>0) {
		// If this is the active trace, 25% chance of cancelling trace
		if (g_pChar.m_pTraceIce === this) {
			if (Random(4)===0) {
				g_pChar.m_pTraceIce = null;
				MV.l_MessageView.AddMessage(this.m_szName+" cancels its trace!", BLUE);
			}
		}

		// Choose random action
		let iRoll = Random(5);
		let iSuccess;
		switch (iRoll) {
			case 0: // Damage
				iSuccess = DoDieRoll(10);
				if (iSuccess>0) {
					// The ice has damaged itself
					let iDamage = ComputeDamage(iSuccess);
					MV.l_MessageView.AddMessage(this.m_szName+" does "+(iDamage*5)+"% damage to itself.", BLUE);

					// Apply the damage
					this.m_nHealth -= iDamage;
					if (this.m_nHealth <1)
						this.Crash();
				}
				return;

			case 1: // Attack player, if in node
				if ( (this.m_nType === ICE_ATTACK || this.m_nType === ICE_TRACE || this.m_nType === ICE_PROBE) && g_pChar.m_pCurrentNode === this.m_pCurrentNode ) {
					// Go to the attack code normally
					this.m_nState = STATE_ATTACKING;
					break;
				} else {
					// Non-attack will just set an alarm
					DoSetAlert(this, ALERT_RED);
				}
				// Fall through to code below

			case 2: // Attack other ice in node
				if (this.m_nType === ICE_ATTACK) {
					// Build an ice list for this node
					let m_olOtherIce = [];
					g_pChar.m_pSystem.m_olIceList.forEach(pIce => {
						if (pIce !== this && pIce.m_pCurrentNode === this.m_pCurrentNode)
							m_olOtherIce.push(pIce);
					});

					if (m_olOtherIce.length) {
						// Pick a random ice to attack
						let iRoll = Random(m_olOtherIce.length);
						let pIce = m_olOtherIce[iRoll];

						// Attack the ice
						let iTargetNumber = 10 - this.GetEffectiveRating(RATING_COMBAT, false) + pIce.GetEffectiveRating(RATING_COMBAT, false);

						// Roll the die
						let iSuccess = DoDieRoll(iTargetNumber);

						if (iSuccess > 0) {
							// Did some damage. Send a message.
							let iDamage = ComputeDamage(iSuccess);
							MV.l_MessageView.AddMessage(this.m_szName+" attacks "+pIce.m_szName+" for "+(iDamage*5)+"% damage!", BLUE);

							// Apply the damage
							pIce.m_nHealth -= iDamage;
							if (pIce.m_nHealth < 1)
								pIce.Crash();
						} else {
							// Missed. Send a message.
							MV.l_MessageView.AddMessage(this.m_szName+" attacks "+pIce.m_szName+" but missed.", BLACK);
						}

						return;
					}
				}
				// Fall through to code below

			case 3:
				// Wander, or do nothing
				if ( this.m_nType === ICE_ATTACK || this.m_nType === ICE_TRACE || this.m_nType === ICE_PROBE ) {
					// If we fell through from the code above, 50/50 chance wandering/sleeping
					if ( iRoll===3 || Random(2)===0 ) {
						// Wander
						this.DoWander();
					}
				}

			//case 4:
			default:
				// Do nothing
				return;
		}
	}

	this.DoAction_2();
}

Ice.prototype.DoAction_Following = function() {
	// This is a probe ICE following the player to query him

	// If the player is in this node, query him
	if (this.m_pCurrentNode === g_pChar.m_pCurrentNode) {
		// Query the player.
		if (!this.DoQuery()) {
			// Wander
			this.m_nState = STATE_SEARCHING;
			this.DoWander();
			return;
		}
	} else {
		// Is the player in adjacent node?
		// If node is smoked, we won't know
		if (this.m_pCurrentNode.m_nActiveSmokeLevel===0) {
			for (let nDir = 0; nDir < 4; nDir++) {
				if (g_pChar.m_pCurrentNode === this.m_pCurrentNode.m_pAdjNode[nDir]) {
					// Move to this node
					this.DoMove(nDir);
					return;
				}
			}
		}

		// Player is not near. Give up the chase
		this.m_nState = STATE_SEARCHING;
		this.DoWander();
	}
}

Ice.prototype.DoAction_Moving = function() {
	// If this is black ice returning home in green/yellow alert, go inactive
	if ( (this.m_nType === ICE_ATTACK || this.m_nType === ICE_TRACE) && g_pChar.m_pSystem.m_nAlert !== ALERT_RED && this.m_nState !== STATE_MOVING_H ) {
		// Ignore player
	} else {
		// If the player is in this node, query him
		if ( this.m_pCurrentNode === g_pChar.m_pCurrentNode && !this.m_bBypassed && (this.m_nType === ICE_ATTACK || this.m_nType === ICE_PROBE || this.m_nType === ICE_TRACE) ) {
			// See if we notice him
			if (this.NoticedPlayer()) {
				if (this.DoQuery()) {
					// We queried, or are waiting, so quit
					return;
				}
			}
		}
	}

	// Are we at our node?
	if (this.m_pCurrentNode === this.m_pTargetNode) {
		// If this is black ice returning home in green/yellow alert, go inactive
		if ( (this.m_nType === ICE_ATTACK || this.m_nType === ICE_TRACE) && g_pChar.m_pSystem.m_nAlert !== ALERT_RED ) {
			// Go dormant
			this.m_nState = STATE_INACTIVE;
		} else if (this.m_bResponse) {
			// Response IC should wander looking for intruders.
			this.DoWander();
			// For non-response, guard
		} else if ( (this.m_nState & STATE_MASK_HOSTILE) && this.m_pCurrentNode === g_pChar.m_pCurrentNode ) {
			this.m_nState = STATE_GUARDING_H;
		} else {
			this.m_nState = STATE_GUARDING;
		}
	} else {
		// Calculate the shortest path to the target node
		this.m_pTargetNode.m_pParentArea.CalculatePathsToNode(this.m_pTargetNode);
		let nLowestDirVal = 1000;
		let nLowestDir;
		for (let nDir=0; nDir<4; nDir++) {
			if (this.m_pCurrentNode.m_pAdjNode[nDir]!==null && this.m_pCurrentNode.m_pAdjNode[nDir].m_bProcessed<nLowestDirVal) {
				nLowestDirVal = this.m_pCurrentNode.m_pAdjNode[nDir].m_bProcessed;
				nLowestDir = nDir;
			}
		}

		// Clear the hostile flag
		this.m_nState = STATE_MOVING;

		// Move towards the target node
		this.DoMove(nLowestDir);
	}
}

Ice.prototype.DoAction_Searching = function() {
	// If the player is in this node, query him
	if (this.m_pCurrentNode === g_pChar.m_pCurrentNode && !this.m_bBypassed) {
		// See if we notice the player
		if (this.NoticedPlayer()) {
			if (this.DoQuery()) {
				// Waiting for response
				return;
			}
		}
	}

	// Wander randomly
	this.DoWander();
}

Ice.prototype.DoAction_Queried = function() {
	// Have we been bypassed?
	if (!this.m_bBypassed) {
		// Ice has not been bypassed.

		// If this is the last time, or the player has left the node, sound a yellow alert.
		// If it is the red alert, go hostile
		if (this.m_nState === STATE_QUERIED3 || g_pChar.m_pCurrentNode !== this.m_pCurrentNode) {
			// Sound a yellow alert. May change our state if we are silenced,
			// or if it goes to red, but only if we are in the player's node.
			DoSetAlert(this, ALERT_YELLOW);
		} else {
			// Give the player some more time to respond
			this.m_nState++;
			return;
		}

		// If we successfully set a yellow alert, we can query again
		if (g_pChar.m_pSystem.m_nAlert === ALERT_YELLOW && this.m_pCurrentNode.m_nActiveSilenceLevel === 0) {
			// Query again
			// We may be in another node if the player
			// left without answering the query, so handle this.
			if (this.m_pCurrentNode !== g_pChar.m_pCurrentNode) {
				if (this.m_nType === ICE_PROBE || this.m_nType === ICE_ATTACK || this.m_nType === ICE_TRACE)
					this.m_nState = STATE_FOLLOWING;
				else
					this.m_nState = STATE_GUARDING;
			} else {
				// Query again
				this.DoQuery();

				// If we are waiting for someone else to query, fix state.
				if (this.m_nState !== STATE_QUERIED1 && !(this.m_nState & STATE_MASK_HOSTILE)) {
					if (this.m_nType === ICE_PROBE || this.m_nType === ICE_ATTACK || this.m_nType === ICE_TRACE)
						this.m_nState = STATE_FOLLOWING;
					else
						this.m_nState = STATE_GUARDING;
				}
				return;
			}
		} else {
			// Go hostile
			// We may be in another node if the player
			// left without answering the query, so handle this.
			if (this.m_pCurrentNode !== g_pChar.m_pCurrentNode) {
				if (this.m_nType === ICE_PROBE || this.m_nType === ICE_ATTACK || this.m_nType === ICE_TRACE)
					this.m_nState = STATE_ATTACKING;
				else
					this.m_nState = STATE_GUARDING;
			} else {
				// Mark all ice in the node as hostile
				MarkIceAsHostile();

				// It this is a tapeworm set it to destroy the file
				if (this.m_nType === ICE_TAPEWORM)
					this.m_nState = STATE_DESTROYING;
			}
		}

		// Redo action with new state
		this.DoAction_2();
		return;
	}

	// If we are here, we were bypassed

	if (this.m_nType === ICE_GATEWAY || this.m_nType === ICE_GUARDIAN || this.m_nType === ICE_TAPEWORM) {
		// If we are gate/guard/tape, go back to guarding
		this.m_nState = STATE_GUARDING;
	} else if (this.m_nType === ICE_PROBE || this.m_bResponse) {
		// For probe or response IC, wander
		this.m_nState = STATE_SEARCHING;
		this.DoWander();
	} else {
		// For non-response black, return home
		this.m_nState = STATE_MOVING;
		this.m_pTargetNode = this.m_pHomeNode;

		// Redo action with new state
		this.DoAction_2();
		return;
	}
}

Ice.prototype.DoAction_Destroying = function() {
	// This is a tapeworm destroying a file
	this.m_pFile.m_nState &= (~STATE_IN_NODE);

	// If this is a databomb, attack
	if (this.m_nSubType === TWST_DATABOMB && this.m_pCurrentNode === g_pChar.m_pCurrentNode) {
		// Do an attack with no benefit from decoys. First, get a target number
		// Target number is lower than normal
		let iTargetNumber = 6 - (2*g_pChar.m_pSystem.m_nRating + this.GetEffectiveRating(RATING_COMBAT)) + (g_pChar.GetEffectiveRating(RATING_DEFENSE));
		if (g_pChar.m_pActiveArmor !== null)
			iTargetNumber += g_pChar.m_pActiveArmor.m_nLoadedRating;

		// Roll the die
		let iSuccess = DoDieRoll(iTargetNumber);

		if (iSuccess>0) {
			// Ignore decoys
			// It hit. Compute damage
			let iDamage = ComputeDamage(iSuccess);

			// Print out a message saying so
			MV.l_MessageView.AddMessage(this.m_szName+" explodes for "+(iDamage*5)+"% damage.", BLACK);

			// Draw the damage
			MV.l_NodeView.DrawExplosion(this);
			MV.l_NodeView.DrawDamage(null);

			// Do damage to shield first
			if (g_pChar.m_pActiveShield !== null) {
				if (g_pChar.m_pActiveShield.m_nLoadedRating > iDamage) {
					// The shield will take the damage
					g_pChar.m_pActiveShield.m_nLoadedRating -= iDamage;
					iDamage = 0;
					MV.UpdateProgramRating();
				} else {
					// The shield will crash
					iDamage -= g_pChar.m_pActiveShield.m_nLoadedRating;
					g_pChar.m_pActiveShield.m_nLoadedRating = 0;
					MV.l_MessageView.AddMessage("Your shield program "+g_pChar.m_pActiveShield.m_szName+" has crashed.", RED);
					DoRemoveProgram(g_pChar.m_pActiveShield);
				}
				MV.UpdateBar(BAR_SHIELD);
			}

			// Do we still have damage to do?
			if (iDamage > 0) {
				// Do damage to the deck
				g_pChar.m_nDamageDeck += iDamage;
			}
		} else {
			// We missed. Print out a message saying so
			MV.l_MessageView.AddMessage(this.m_szName+" exploded.", BLACK);
		}
	}

	MV.PlayGameSound(SOUND_FILEDESTROYED);

	// Print a message
	MV.l_MessageView.AddMessage(this.m_szName+" destroys file "+this.m_pFile.m_szName+".", ORANGE);

	// Self destruct
	this.Crash();
}

Ice.prototype.DoAction_Guarding = function() {
	// If we are black ICE and are in the same node as player, query him
	if (this.m_nType === ICE_ATTACK || this.m_nType === ICE_TRACE) {
		if (this.m_pCurrentNode === g_pChar.m_pCurrentNode && !this.m_bBypassed) {
			if (this.NoticedPlayer()) {
				// Query the player
				this.DoQuery();
			}
		}
		// Otherwise, just sleep
	} else if (this.m_bWasAccessed) {
		// Character accessed us. Query the player
		this.DoQuery();
	}
}
Ice.prototype.DoAction_Guarding_H = function() {
	// Then, do nothing
}

Ice.prototype.DoAction_Attacking = function() {
	// If the player is not in the node, try to follow him
	if (this.m_pCurrentNode !== g_pChar.m_pCurrentNode) {
		// Is the player in adjacent node? If smoked, we won't know
		if (this.m_pCurrentNode.m_nActiveSmokeLevel===0) {
			for (let nDir = 0; nDir < 4; nDir++) {
				if (g_pChar.m_pCurrentNode === this.m_pCurrentNode.m_pAdjNode[nDir]) {
					// Move to this node
					this.DoMove(nDir);

					return;
				}
			}
		}

		// Player is not near. Give up the chase.
		if (this.m_nType === ICE_PROBE || this.m_bResponse) {
			// Probe and response IC will try to search for intruders
			this.m_nState = STATE_SEARCHING;
			this.DoWander();
		} else {
			// Non-response ice will go home and guard
			this.m_nState = STATE_MOVING;
			this.m_pTargetNode = this.m_pHomeNode;

			// Redo action with new state
			this.DoAction_2();
			return;
		}

	} else {
		// Player is in this node. Attack base on ICE type
		if (this.m_nType === ICE_ATTACK) {
			// Do a normal attack. First, get a target number
			let iTargetNumber = 10 - (2*g_pChar.m_pSystem.m_nRating + this.GetEffectiveRating(RATING_COMBAT)) + (g_pChar.GetEffectiveRating(RATING_DEFENSE));
			if (g_pChar.m_pActiveArmor !== null)
				iTargetNumber += g_pChar.m_pActiveArmor.m_nLoadedRating;
			if (this.m_nSubType & AST_MASK_KILLER) {
				// Killer ice. Take neural damper into account
				iTargetNumber += g_pChar.m_nHardware[HW_NEURAL_DAMPER];
			}

			// Roll the die
			let iSuccess = DoDieRoll(iTargetNumber);

			if (iSuccess>0) {
				MV.PlayGameSound(SOUND_ATTACKED);

				// If there are decoys, see if we actually hit
				if (g_pChar.m_nDecoyCount > 0) {
					if (Random(g_pChar.m_nDecoyCount+1) !== 0) {
						// Hit the decoy
						MV.l_MessageView.AddMessage(this.m_szName+" hits a decoy and destroys it.", BLACK);

						// Erase the decoy
						g_pChar.m_nDecoyCount--;
						MV.l_NodeView.EraseDecoy(g_pChar.m_ptDecoyLocation[g_pChar.m_nDecoyCount]);
						return;
					}
				}

				// It hit. Compute damage
				let iDamage = ComputeDamage(iSuccess);

				// Print out a message saying so
				MV.l_MessageView.AddMessage(this.m_szName+" hits for "+(iDamage*5)+"% damage.", BLACK);

				// Check for reflect
				if (g_pChar.m_pActiveReflect !== null) {
					// Roll to see reflected percent
					let iTargetNumber = 10 - (2*g_pChar.m_pSystem.m_nRating + this.GetEffectiveRating(RATING_COMBAT)) + (g_pChar.GetEffectiveRating(RATING_DEFENSE) + g_pChar.m_pActiveReflect.m_nLoadedRating);

					// Roll the die
					let iSuccess = DoDieRoll(iTargetNumber);
					if (iSuccess === -1) {
						g_pChar.m_pActiveReflect.m_nLoadedRating = 0;
						MV.l_MessageView.AddMessage("Your reflect program "+g_pChar.m_pActiveReflect.m_szName+" has crashed.", RED);
						DoRemoveProgram(g_pChar.m_pActiveReflect);
					} else {
						// 20% damage reflected per success
						let iReflectedDamage = Math.floor((iDamage * iSuccess)/5);

						if (iReflectedDamage > 0) {
							// Some damage has been reflected
							MV.l_MessageView.AddMessage((iReflectedDamage*5)+"% damage has been reflected.", RED);

							// Reduce the damage taken
							iDamage -= iReflectedDamage;

							// Do damage to the ice
							MV.l_NodeView.DrawDamage(this);
							this.m_nHealth -= iReflectedDamage;
							if (this.m_nHealth <= 0)
								this.Crash();

							if (iDamage === 0) return;
						}
					}
				}

				// Draw the damage
				MV.l_NodeView.DrawDamage(null);

				// Do damage to shield first
				if (g_pChar.m_pActiveShield !== null) {
					if (g_pChar.m_pActiveShield.m_nLoadedRating > iDamage) {
						// The shield will take the damage
						g_pChar.m_pActiveShield.m_nLoadedRating -= iDamage;
						iDamage = 0;
						MV.UpdateProgramRating();
					} else {
						// The shield will crash
						iDamage -= g_pChar.m_pActiveShield.m_nLoadedRating;
						g_pChar.m_pActiveShield.m_nLoadedRating = 0;
						MV.l_MessageView.AddMessage("Your shield program "+g_pChar.m_pActiveShield.m_szName+" has crashed.", RED);
						DoRemoveProgram(g_pChar.m_pActiveShield);
					}
					MV.UpdateBar(BAR_SHIELD);
				}

				// Do we still have damage to do?
				if (iDamage>0) {
					// Modify the player's health
					if (this.m_nSubType & AST_MASK_KILLER) {
						// Damage the player
						g_pChar.m_nDamageMental += iDamage;
					} else {
						// Damage the deck
						g_pChar.m_nDamageDeck += iDamage;
					}

					// If this is crash ice, handle that
					if (this.m_nSubType & AST_MASK_CRASH) {
						// 10% chance per damage point of crashing a program
						if (Random(10) < iDamage) {
							// Crash a program
							let olProgs = [];

							// First, get a list of programs
							g_pChar.m_olSoftware.forEach(pProgram => {
								if (pProgram.m_nLoadedRating > 0)
									olProgs.push(pProgram);
							});

							// See if it is empty
							if (olProgs.length) {
								// Choose a random one
								let p = Random(olProgs.length);
								let pProgram = olProgs[p];

								// Send a message
								MV.l_MessageView.AddMessage(this.m_szName+" has crashed your "+pProgram.m_szName+" program!", RED);

								// Crash it
								pProgram.m_nLoadedRating = 0;
								DoRemoveProgram(pProgram);
							}
						}
					}
				}
			} else {
				// We missed. Print out a message saying so
				MV.l_MessageView.AddMessage(this.m_szName+" program missed.", BLACK);
			}
		} else if (this.m_nType === ICE_TRACE) {
			// If there is already a trace active,
			// or if we are a normal trace and the trace is complete, just wait
			if (g_pChar.m_pTraceIce === null && (this.m_nSubType !== TST_NORMAL || !g_pChar.m_bTraced)) {
				// Do the attack.
				// Do a normal attack. First, get a target number
				let iTargetNumber = 10 - (2*g_pChar.m_pSystem.m_nRating + this.GetEffectiveRating(RATING_COMBAT)) + (g_pChar.GetEffectiveRating(RATING_DEFENSE));
				if (g_pChar.m_pActiveArmor !== null)
					iTargetNumber += g_pChar.m_pActiveArmor.m_nLoadedRating;

				// Reduce by 1 for each attacking trace
				g_pChar.m_olCurrentIceList.forEach(pIce => {
					if (pIce !== this && pIce.m_nType === ICE_TRACE)
						iTargetNumber--;
				});

				// Roll the die
				let iSuccess = DoDieRoll(iTargetNumber);

				if (iSuccess>0) {
					// Set us up as the tracing ice (12-(success/2) => 10..2)
					g_pChar.m_pTraceIce = this;
					g_pChar.m_nTraceInitialTime = (12 - Math.floor(iSuccess/2));
					g_pChar.m_nTraceTurnsLeft = g_pChar.m_nTraceInitialTime;
					if (!g_pChar.m_bTraced) {
						// Normal trace
						g_pChar.m_nTraceType = TST_NORMAL;
					} else {
						// Type is our type
						g_pChar.m_nTraceType = this.m_nSubType;
					}

					MV.PlayGameSound(SOUND_TRACESTART);

					// The trace has started
					MV.l_MessageView.AddMessage(this.m_szName+" has started a trace! Trace will complete in "+g_pChar.m_nTraceInitialTime+" seconds.", RED);

					MV.UpdateBar(BAR_TRACE);
				} else {
					MV.l_MessageView.AddMessage(this.m_szName+" tried a trace, but failed!", RED);
				}
			}
		}
		// Probe ice will just continue to follow
	}
}

Ice.prototype.DoAction_2 = function() {
	// Try to signal an alarm if we are hostile
	switch (this.m_nState) {
		case STATE_MOVING_H:
		case STATE_GUARDING_H:
		case STATE_DESTROYING:
		case STATE_ATTACKING:
			DoSetAlert(this, ALERT_RED);
	}

	// Process according to current state
	switch (this.m_nState) {

		case STATE_FOLLOWING:
			this.DoAction_Following();
			break;
		case STATE_MOVING_H:
		case STATE_MOVING:
			this.DoAction_Moving();
			break;
		case STATE_SEARCHING:
			this.DoAction_Searching();
			break;
		case STATE_QUERIED1:
		case STATE_QUERIED2:
		case STATE_QUERIED3:
			this.DoAction_Queried();
			break;
		case STATE_DESTROYING:
			this.DoAction_Destroying();
			break;
		case STATE_ATTACKING:
			this.DoAction_Attacking();
			break;
		case STATE_GUARDING:
			this.DoAction_Guarding();
		case STATE_GUARDING_H:
			this.DoAction_Guarding_H();
			break;
		//case STATE_INACTIVE:
		default:
			// Do nothing
	}
}




Ice.prototype.Save = function(Buffer) {
	// Write out the fixed data
	Buffer.addString(this.m_szName);
	Buffer.addInteger(this.m_nType);
	Buffer.addInteger(this.m_nSubType);
	Buffer.addInteger(this.m_nRating);
	Buffer.addInteger(this.m_nImage);
	Buffer.addInteger(this.m_bResponse);

	// Home node
	Buffer.addElement(this.m_pHomeNode, g_pChar.m_pSystem.m_olNodeList);

	// File
	Buffer.addElement(this.m_pFile, this.m_pHomeNode.m_olFileList);

	// Write health status
	Buffer.addInteger(this.m_nHealth);
	Buffer.addInteger(this.m_nSlowLevel);
	Buffer.addInteger(this.m_bSkippedLastTurn);
	Buffer.addInteger(this.m_nConfusionLevel);
	Buffer.addInteger(this.m_nWeakenLevel);
	Buffer.addInteger(this.m_nVirusLevel);
	Buffer.addInteger(this.m_nAnalyzed);

	// Write location data
	Buffer.addElement(this.m_pCurrentNode, g_pChar.m_pSystem.m_olNodeList);
	Buffer.addPoint( this.m_ptNodeLoc );

	// Behavior flags
	Buffer.addInteger(this.m_nState);       // Current state
	Buffer.addInteger(this.m_bBypassed);    // Was this ice bypassed?
	Buffer.addInteger(this.m_bWasAccessed); // Was this ice accessed by the player
	Buffer.addInteger(this.m_nLastDir);     // Direction we moved last time

	// Target Node
	Buffer.addElement(this.m_pTargetNode, g_pChar.m_pSystem.m_olNodeList);
}
Ice.prototype.Load = function(Buffer, version, pSystem) {
	// Read out the fixed data
	this.m_szName = Buffer.getString();
	this.m_nType = Buffer.getInteger();
	this.m_nSubType = Buffer.getInteger();
	this.m_nRating = Buffer.getInteger();
	this.m_nImage = Buffer.getInteger();
	this.m_bResponse = !!Buffer.getInteger();

	// Home node
	this.m_pHomeNode = Buffer.getElement(pSystem.m_olNodeList);

	// File
	this.m_pFile = Buffer.getElement(this.m_pHomeNode.m_olFileList);
	if (this.m_pFile !== null)
		this.m_pFile.m_pTapeworm = this;

	// Read health status
	this.m_nHealth = Buffer.getInteger();
	this.m_nSlowLevel = Buffer.getInteger();
	this.m_bSkippedLastTurn = !!Buffer.getInteger();
	this.m_nConfusionLevel = Buffer.getInteger();
	this.m_nWeakenLevel = Buffer.getInteger();
	this.m_nVirusLevel = Buffer.getInteger();

	if (version < 7) {
		let b_nAnalyzed = !!Buffer.getInteger();
		this.m_nAnalyzed = bAnalyzed ? 2 : 0;
	} else {
		this.m_nAnalyzed = Buffer.getInteger();
	}

	// Read location data
	this.m_pCurrentNode = Buffer.getElement(pSystem.m_olNodeList);
	this.m_ptNodeLoc = Buffer.getPoint();

	// Behavior flags
	this.m_nState = Buffer.getInteger();
	this.m_bBypassed = !!Buffer.getInteger();
	this.m_bWasAccessed = !!Buffer.getInteger();
	this.m_nLastDir = Buffer.getInteger();

	// Target Node
	this.m_pTargetNode = Buffer.getElement(pSystem.m_olNodeList);
}

Ice.prototype.Crash = function() {
	// Ice has crashed. Send a message.
	// Check to see if ice is in same node. If not, no message.
	if (this.m_pCurrentNode === g_pChar.m_pCurrentNode) {
		// Don't play sound if tapeworm, because it has its own sound
		if (this.m_nType !== ICE_TAPEWORM)
			MV.PlayGameSound(SOUND_ICECRASH);

		MV.l_MessageView.AddMessage(this.m_szName+" has crashed!", DK_BLUE);

		// Erase the ice from the node view
		MV.l_NodeView.EraseIce(this);
	}

	// If this was the targetted ice, clear the target
	if (this === g_pChar.m_pTargettedIce) {
		g_pChar.m_pTargettedIce = null;
		MV.UpdateTargetInfo();
		MV.UpdateControls();
	}

	// If this was a tracing ice, cancel the trace
	if (this === g_pChar.m_pTraceIce)
		DoClearTrace();

	// Remove the ICE from the node list
	if (this.m_pCurrentNode === g_pChar.m_pCurrentNode)
		g_pChar.m_olCurrentIceList.remove(this);

	// Remove the ICE from the system list
	g_pChar.m_pSystem.m_olIceList.remove(this);

	// If this is a tapeworm ice, set it to not be guarding a file (tapeworms do not respawn).
	if (this.m_nType === ICE_TAPEWORM) {
		this.m_pFile.m_pTapeworm = null;
	} else {
		// Move this ice to the dead ice list
		g_pChar.m_pSystem.m_olDeadIceList.push(this);
	}
}

