"use strict";

// const.js


/* MY GLOBALS *************************************************/

const DBLCLICK_DELAY = 500;  // how much to wait for a second click to consider it a double click. Used in tableList
const CHARNAME_MAXSIZE = 30; // maximum amount of characters for the player's name
const PROGNAME_MAXSIZE = 30; // maximum amount of characters for a program's name
const ICE_PER_ROW = 10;      // images per row on ice.png
const MAX_MESSAGES = 100;    // maximum amount of messages in Matrix (0 for no messages, -1 for no limit)
const MAX_AVATAR = 17;



/* Globals.h **************************************************/

// colors
const BLACK    = "#000000";
const BLUE     = "#0000FF";
const GREEN    = "#00FF00";
const RED      = "#FF0000";
const YELLOW   = "#FFFF00";
const DK_BLUE  = "#000080";
const DK_GREEN = "#008000";
const ORANGE   = "#FF8000";
const PURPLE   = "#FF00FF";

// Reputation level factor - # points to gain level (relative)
const REP_LEVEL_FACTOR = 5;
const LIFESTYLE_UPGRADE_FACTOR = 3;

// Maximum health
const MAX_HEALTH = 20;
const HEALTH_INCREMENT = 5;

// Global Variables
const g_szMonthNames = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
];
const g_nDaysPerMonth = [
	31,	//"January",
	28,	//"February",
	31,	//"March",
	30,	//"April",
	31,	//"May",
	30,	//"June",
	31,	//"July",
	31,	//"August",
	30,	//"September",
	31,	//"October",
	30,	//"November",
	31,	//"December"
];
const g_szLifestyleString = [
	"Poverty","Lower Class","Middle Class","Upper Class","Elite"
];
const g_nLifestyleMonthlyCost = [
	500,1000,2000,4000,10000
];


const g_szRepLevelString = [
	"Nobody",
	"Wannabe",
	"Cyber Surfer",
	"Matrix Runner",
	"Newbie Hacker",
	"Journeyman Hacker",
	"Competent Hacker",
	"Experienced Hacker",
	"Hacker Extraordinaire",
	"Cyber Thief",
	"Cyber Sleuth",
	"Cyber Warrior",
	"Cyber Wizard",
	"Ice Crusher",
	"Node Master",
	"System Master",
	"Ghost in the Machine",
	"Digital Dream",
	"Digital Nightmare",
	"Master of the Matrix",
	"Matrix God",
];


/* Character.h **************************************************/

// Lifestyles
const LS_STREET			= 0;
const LS_LOW			= 1;
const LS_MED			= 2;
const LS_HIGH			= 3;
const LS_ELITE			= 4;

const MAX_LIFESTYLE		= 4;

// Item Types
const IT_SOFTWARE		= 0;
const IT_CHIP			= 1;
const IT_HARDWARE		= 2;

// Chip types
const CHIP_CPU			= 0;
const CHIP_ATTACK		= 1;
const CHIP_DEFENSE		= 2;
const CHIP_STEALTH		= 3;
const CHIP_ANALYSIS		= 4;
const CHIP_COPROCESSOR	= 5;

const NUM_CHIPS			= 6;

// Hardware types
const HW_CHIP_BURNER	= 0;
const HW_SURGE_SUPP		= 1;
const HW_NEURAL_DAMPER	= 2;
const HW_TRACE_MONITOR	= 3;
const HW_BIO_MONITOR	= 4;
const HW_HIGH_BW_BUS	= 5;
const HW_MAPPER			= 6;
const HW_DESIGN_ASSIST	= 7;
const HW_PROXY			= 8;

const NUM_HW			= 9;
const NUM_HW_RESERVED	= 20; // Reserved space for future expansion

const NUM_HW_0_1		= 6; // Hardware in version 0.1

// Ratings for GetEffectiveRating
const RATING_ATTACK		= 0;
const RATING_DEFENSE	= 1;
const RATING_STEALTH	= 2;
const RATING_ANALYSIS	= 3;

// Load status
const LS_LIGHT			= 0;
const LS_NORMAL			= 1;
const LS_HEAVY			= 2;

// Maximum decoys
const MAX_DECOYS		= 5;

// Starting Bonus
const BONUS_NONE		= 0;
const BONUS_SKILLS		= 1;
const BONUS_HARDWARE	= 2;
const BONUS_SOFTWARE	= 3;
const BONUS_MONEY		= 4;

// Run flags
const CRF_ALARMS_SET	= 0x00000001; // Alarms have been set


/* Contract.h **************************************************/

// Number of corporation defined in the database
const NUM_CORP = 100;

// Contract Types
const CONT_STEAL			= 0;
const CONT_STEAL_ERASE		= 1;
const CONT_ERASE			= 2;
const CONT_EDIT				= 3;
const CONT_DEACTIVATE_IO	= 4;
const CONT_ACTIVATE_IO		= 5;
const CONT_SABOTAGE_IO		= 6;
const CONT_CRASH_SYS		= 7;
const CONT_BACKDOOR			= 8;
const CONT_RUN_PROGRAM		= 9;

// Contract Targets
// Datastore targets
const CT_RESEARCH_DATA		= 0;
const CT_CHEM_FORMULA		= 1;
const CT_PERSONNEL_FILES	= 2;
const CT_FINANCIAL_DATA		= 3;
const CT_GRADE_REPORTS		= 4;
const CT_SECURITY_FILES		= 5;
const CT_SECURITY_CAM_REC	= 6;
const CT_BLUEPRINTS			= 7;
const CT_EMPLOYEE_EVAL		= 8;
const CT_PRODUCT_INFO		= 9;
const CT_MEDICAL_RECORDS	= 10;
const CT_ILLEGAL_ACTIVITY	= 11;
const CT_TEST_RESULTS		= 12;
const CT_INVENTORY_DATA		= 13;
// Deactivate IO targets
const CT_DOORLOCKS			= 14;
const CT_SECURITY_CAMERAS	= 15;
const CT_ALARM_SYSTEMS		= 16;
// Activate IO targets
const CT_FIRE_ALARMS		= 17;
const CT_SECURITY_ALARMS	= 18;
const CT_RADIATION_ALARMS	= 19;
const CT_BIOHAZARD_ALARMS	= 20;
const CT_CHEM_ALARMS		= 21;
// Sabotage targets
const CT_MANUF_CONTROLS		= 22;
const CT_CHEM_PRODUCTION	= 23;
const CT_VAULT_CONTROLS		= 24;
// Crash system, backdoor target
const CT_CPU				= 25;
// Run Program targets
const CT_NODE_IO			= 26;
const CT_NODE_DS			= 27;
const CT_NODE_CPU			= 28;

// Contract flags
const CF_NO_ALARMS	= 0x00000001; // Can't set off an alarm
const CF_TIMED		= 0x00000002; // Limited time to complete


/* DSFile.h **************************************************/

// File types
const FT_USELESS	= 0;
const FT_VALUABLE	= 1;
const FT_PASSCODE	= 2;
const FT_CLUE		= 3;
const FT_QUEST		= 4;
const FT_PROGRAM	= 5;
const FT_P_SOURCE	= 6;
const FT_C_SOURCE	= 7;

// States (flags)
const STATE_IN_NODE		= 0x01;	// It is in the node
const STATE_IN_DECK		= 0x02;	// It is in the deck (downloaded)
const STATE_EDITED_N	= 0x04;	// It has been edited in the node
const STATE_EDITED_D	= 0x08;	// It has been edited in the deck (useless)
const STATE_SCAN		= 0x10;	// It has been scanned (contents known)
const STATE_EVAL		= 0x20;	// It has been evaluated (value known)


/* FileAccessDlg.h **************************************************/

// Types of operations for this window
const FO_VIEW	= 0;	// Just show the files
const FO_GET	= 1;	// Get (download) a file
const FO_EDIT	= 2;	// Edit a file
const FO_ERASE	= 3;	// Erase a file


/* Ice.h **************************************************/

// ICE Classes
// White
const ICE_GATEWAY	= 0;
const ICE_PROBE		= 1;
const ICE_GUARDIAN	= 2;
const ICE_TAPEWORM	= 3;
// Black
const ICE_ATTACK	= 4;
const ICE_TRACE		= 5;

// Maximum white ice number
const MAX_WHITE		= 3;

// Attack ice sub-types
// Attacks deck
const AST_NORMAL			= 0x0000;
const AST_HARDENED			= 0x0001;
const AST_PHASING			= 0x0002;
const AST_CRASH				= 0x0004;
// Attacks decker
const AST_KILLER			= 0x1000;
const AST_KILLER_H			= 0x1001;
const AST_KILLER_P			= 0x1002;
const AST_KILLER_C			= 0x1004;

const AST_MASK_KILLER		= 0x1000;
const AST_MASK_HARDENED		= 0x0001;
const AST_MASK_PHASING		= 0x0002;
const AST_MASK_CRASH		= 0x0004;

// Trace ice sub-types
const TST_NORMAL		= 0;	// Normal trace
const TST_DUMP			= 1;	// Extended trace & dump
const TST_FRY			= 2;	// Extended trace & dump & fry

// Tapeworm ice subtypes
const TWST_NORMAL		= 0;	// Normal tapeworm
const TWST_DATABOMB		= 1;	// Data bomb

// Rating Types
const RATING_NORMAL		= 0;	// Base rating
const RATING_COMBAT		= 1;	// Combat rating
const RATING_SENSORS	= 2;	// Sensor rating

// ICE States
// Non-hostile
const STATE_INACTIVE		= 0x00;	// Black ice which is not active
const STATE_GUARDING		= 0x01;	// Normal ice which are sitting in their home node
const STATE_FOLLOWING		= 0x02;	// Following player to query
const STATE_MOVING			= 0x03;	// Going to a target node. (Black only)
									//  Response: Going to search.
									//  Other: Going home to guard.
const STATE_SEARCHING		= 0x04;	// Searching for intruders (Black/Probe)
const STATE_DESTROYING		= 0x05;	// Destroying a datafile - tapeworm only
const STATE_QUERIED1		= 0x06;	// Queried player, waiting for response
const STATE_QUERIED2		= 0x07;	// Queried player, waiting for response
const STATE_QUERIED3		= 0x08;	// Queried player, waiting for response
// Hostile
const STATE_GUARDING_H		= 0x11;	// Guarding, but knows hostile
const STATE_ATTACKING		= 0x12;	// Black ice attacking/chasing the player,
const STATE_MOVING_H		= 0x13;	// White ice returning to home node

const STATE_MASK_HOSTILE	= 0x10;	// Mask to show hostility


/* MatrixView.h **************************************************/

// Reasons for player dumping
const DUMP_DECK_DAMAGE		= 0;	// Dumped due to normal (deck) damage
const DUMP_UNCONS			= 1;	// Dumped due to unconsciousness
const DUMP_DEATH			= 2;	// Dumped due to death
const DUMP_TRACE			= 3;	// Dumped due to a trace completing
const DUMP_TRACE_FRY		= 4;	// Dumped due to a trace completing, get to fry a chip
const DUMP_SYS_CRASH		= 5;	// Dumped due to the decker crashing the system
const DUMP_SYS_OFFLINE		= 6;	// Dumped due to system going offline from a red alert
const DUMP_DISCONNECT		= 7;	// Decker disconnected

// Health bars to update
const BAR_ALL				= 100;
const BAR_DECK				= 0;	// Deck damage
const BAR_MENTAL			= 1;	// Stun damage
const BAR_LETHAL			= 2;	// Lethal damage
const BAR_SHIELD			= 3;	// Shield bar
const BAR_TRANSFER			= 4;	// Upload/download completion bar
const BAR_TRACE				= 5;	// Trace completion bar
const BAR_ICE				= 6;	// Ice health


/* Node.h **************************************************/

// Node Types
const NT_CPU		= 0;	// Central Processing Unit
const NT_SPU		= 1;	// Sub Processing Unit
const NT_COP		= 2;	// Coprocessor
const NT_DS			= 3;	// Data store
const NT_IO			= 4;	// I/O Controller
const NT_JUNC		= 5;	// Junction
const NT_PORTAL_IN	= 6;	// Portal
const NT_PORTAL_OUT	= 7;	// Portal

// Directions
const DIR_NORTH		= 0;
const DIR_EAST		= 1;
const DIR_SOUTH		= 2;
const DIR_WEST		= 3;

const DIR_NONE		= -1;
const DIR_CENTER	= -2;

// Macro to get the opposite direction
function OppDir(n) { return ((n+2)%4); }

// Node subtypes
const NST_IO_USELESS	= 0;	// Useless IO node
const NST_IO_QUEST_NODE	= 1;	// This is the quest node
const NST_IO_ALARM		= 2;	// IO Node - alarm
const NST_IO_ICE_PORT	= 3;	// IO Node - ICE port - ice respawn here (not impl.)
const NST_IO_MATRIX		= 4;	// High-speed matrix port

const NST_DS_NORMAL		= 0;
const NST_DS_QUEST_NODE	= 1;

const NST_COP_NORMAL	= 0;
const NST_COP_SECURITY	= 1;	// FSO 12-17-01

// Node special images
const NSI_COP_SECURITY	= 0;
const NSI_DS_QUEST		= 0;
const NSI_IO_QUEST		= 0;
const NSI_IO_ALARM		= 1;
const NSI_IO_ICE_PORT	= 2;
const NSI_IO_MATRIX		= 3;


/* Program.h **************************************************/

// Program Types
const PROGRAM_ATTACK			= 0;
const PROGRAM_ATTACK_A			= 1;
const PROGRAM_ATTACK_P			= 2;
const PROGRAM_SLOW				= 3;
const PROGRAM_VIRUS				= 4;
const PROGRAM_SILENCE			= 5;
const PROGRAM_CONFUSE			= 6;
const PROGRAM_WEAKEN			= 7;
const PROGRAM_SHIELD			= 8;
const PROGRAM_SMOKE				= 9;
const PROGRAM_DECOY				= 10;
const PROGRAM_MEDIC				= 11;
const PROGRAM_ARMOR				= 12;
const PROGRAM_HIDE				= 13;
const PROGRAM_DECEIVE			= 14;
const PROGRAM_RELOCATE			= 15;
const PROGRAM_ANALYZE			= 16;
const PROGRAM_SCAN				= 17;
const PROGRAM_EVALUATE			= 18;
const PROGRAM_DECRYPT			= 19;
const PROGRAM_REFLECT			= 20;
const PROGRAM_ATTACK_BOOST		= 21;
const PROGRAM_DEFENSE_BOOST		= 22;
const PROGRAM_STEALTH_BOOST		= 23;
const PROGRAM_ANALYSIS_BOOST	= 24;
const PROGRAM_CLIENT			= 25;	// Special program for missions only

const NUM_PROGRAMS				= 26;


/* System.h **************************************************/

// Alert Levels
const ALERT_GREEN	= 0;
const ALERT_YELLOW	= 1;
const ALERT_RED		= 2;

