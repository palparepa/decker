"use strict";

// contract.js



const g_szContractTypeText = [
	"Steal Files",
	"Steal & Erase Files",
	"Erase Files",
	"Alter Files",
	"Deactivate I/O",
	"Activate I/O",
	"Sabotage",
	"Crash System",
	"Create Backdoor",
	"Run Program",
];

// Target Set Limits
const CT_MIN_DS			= CT_RESEARCH_DATA;
const CT_MAX_DS			= CT_INVENTORY_DATA;
const CT_MIN_DEACT		= CT_DOORLOCKS;
const CT_MAX_DEACT		= CT_ALARM_SYSTEMS;
const CT_MIN_ACT		= CT_FIRE_ALARMS;
const CT_MAX_ACT		= CT_CHEM_ALARMS;
const CT_MIN_SAB		= CT_DOORLOCKS;
const CT_MAX_SAB		= CT_VAULT_CONTROLS;
const CT_MIN_RUNPROG	= CT_NODE_IO;
const CT_MAX_RUNPROG	= CT_NODE_CPU;

// Contract Target Object Strings
const g_szTargetObjectText = [
	"valuable research data",
	"chemical formulae",
	"personnel files",
	"financial data",
	"grade reports",
	"security files",
	"security camera recordings",
	"blueprints",
	"employee evaluation records",
	"product information",
	"medical records",
	"records of illegal activity",
	"test results",
	"inventory records",
	"electronic doorlocks",
	"security cameras",
	"alarm systems",
	"fire alarms",
	"security alarms",
	"radiation leak alarms",
	"biohazard alarms",
	"hazardous chemical alarms",
	"manufacturing controls",
	"chemical production",
	"vault controls",
	"CPU",
	"an I/O node",
	"a datastore",
	"the CPU",
];

// Flags for the above
// Datastore targets
const CTF_RESEARCH_DATA		= 0x00000001;
const CTF_CHEM_FORMULA		= 0x00000002;
const CTF_PERSONNEL_FILES	= 0x00000004;	// Common
const CTF_FINANCIAL_DATA	= 0x00000008;	// Common
const CTF_GRADE_REPORTS		= 0x00000010;
const CTF_SECURITY_FILES	= 0x00000020;	// Common
const CTF_SECURITY_CAM_REC	= 0x00000040;	// Common
const CTF_BLUEPRINTS		= 0x00000080;
const CTF_EMPLOYEE_EVAL		= 0x00000100;	// Common
const CTF_PRODUCT_INFO		= 0x00000200;
const CTF_MEDICAL_RECORDS	= 0x00000400;
const CTF_ILLEGAL_ACTIVITY	= 0x00000800;	// Common
const CTF_TEST_RESULTS		= 0x00001000;
const CTF_INVENTORY_DATA	= 0x00002000;
// Deactive IO targets
const CTF_DOORLOCKS			= 0x00004000;	// Common
const CTF_SECURITY_CAMERAS	= 0x00008000;	// Common
const CTF_ALARM_SYSTEMS		= 0x00010000;	// Common
// Activate IO targets
const CTF_FIRE_ALARMS		= 0x00020000;	// Common
const CTF_SECURITY_ALARMS	= 0x00040000;	// Common
const CTF_RADIATION_ALARMS	= 0x00080000;
const CTF_BIOHAZARD_ALARMS	= 0x00100000;
const CTF_CHEM_ALARMS		= 0x00200000;
// Sabotage (only) targets
const CTF_MANUF_CONTROLS	= 0x00400000;
const CTF_CHEM_PRODUCTION	= 0x00800000;
const CTF_VAULT_CONTROLS	= 0x01000000;
// All other mission types are common to all corporations

//--------------------------
// Corporation Information
//--------------------------
// Corporation types (determines missions available)
const CT_MEGACORP		= 0;	// Mega-corporation. Anything possible.
const CT_ELECTRONICS	= 1;	// Electronics design/production
const CT_BANK			= 2;	// Banking
const CT_LAB			= 3;	// Laboratories
const CT_CONSUMER		= 4;	// Consumer goods
const CT_MEDICAL		= 5;	// Any medical
const CT_OIL			= 6;	// Petrolium
const CT_MFG			= 7;	// Manufacturing
const CT_SCHOOL			= 8;	// College/University
const CT_ENVIRON		= 9;	// Environmental

const NUM_CORP_TYPES	= 10;

// Missions available to all
const CTF_COMMON = (CTF_PERSONNEL_FILES|CTF_FINANCIAL_DATA|CTF_SECURITY_FILES|CTF_SECURITY_CAM_REC|CTF_EMPLOYEE_EVAL|CTF_ILLEGAL_ACTIVITY|CTF_DOORLOCKS|CTF_SECURITY_CAMERAS|CTF_ALARM_SYSTEMS|CTF_FIRE_ALARMS|CTF_SECURITY_ALARMS);

// Valid contract targets per corporation type
const g_dwValidTarget = [
/* CT_MEGACORP */	CTF_COMMON|CTF_RESEARCH_DATA|CTF_CHEM_FORMULA|CTF_BLUEPRINTS|CTF_PRODUCT_INFO|CTF_MEDICAL_RECORDS|CTF_TEST_RESULTS|CTF_INVENTORY_DATA,
/* CT_ELECT */		CTF_COMMON|CTF_RESEARCH_DATA|CTF_BLUEPRINTS|CTF_PRODUCT_INFO|CTF_TEST_RESULTS|CTF_INVENTORY_DATA|CTF_CHEM_ALARMS|CTF_MANUF_CONTROLS,
/* CT_BANK */		CTF_COMMON,
/* CT_LAB */		CTF_COMMON|CTF_RESEARCH_DATA|CTF_CHEM_FORMULA|CTF_PRODUCT_INFO|CTF_MEDICAL_RECORDS|CTF_TEST_RESULTS|CTF_INVENTORY_DATA|CTF_RADIATION_ALARMS|CTF_BIOHAZARD_ALARMS|CTF_CHEM_ALARMS|CTF_CHEM_PRODUCTION,
/* CT_CONSUMER */	CTF_COMMON|CTF_PRODUCT_INFO|CTF_INVENTORY_DATA,
/* CT_MEDICAL */	CTF_COMMON|CTF_RESEARCH_DATA|CTF_CHEM_FORMULA|CTF_MEDICAL_RECORDS|CTF_TEST_RESULTS|CTF_RADIATION_ALARMS|CTF_BIOHAZARD_ALARMS|CTF_CHEM_PRODUCTION,
/* CT_OIL */		CTF_COMMON|CTF_CHEM_FORMULA|CTF_TEST_RESULTS|CTF_CHEM_ALARMS|CTF_CHEM_PRODUCTION,
/* CT_MFG */		CTF_COMMON|CTF_BLUEPRINTS|CTF_PRODUCT_INFO|CTF_INVENTORY_DATA|CTF_MANUF_CONTROLS,
/* CT_SCHOOL */		CTF_COMMON|CTF_RESEARCH_DATA|CTF_CHEM_FORMULA|CTF_GRADE_REPORTS|CTF_BLUEPRINTS|CTF_MEDICAL_RECORDS|CTF_TEST_RESULTS|CTF_RADIATION_ALARMS|CTF_BIOHAZARD_ALARMS|CTF_CHEM_ALARMS,
/* CT_ENVIRON */	CTF_COMMON|CTF_TEST_RESULTS|CTF_BIOHAZARD_ALARMS|CTF_CHEM_ALARMS,
];

// Default contract targets per corporation type
const g_nDefaultTarget = [
/* CT_MEGACORP */	CT_FINANCIAL_DATA,
/* CT_ELECT */		CT_BLUEPRINTS,
/* CT_BANK */		CT_FINANCIAL_DATA,
/* CT_LAB */		CT_RESEARCH_DATA,
/* CT_CONSUMER */	CT_INVENTORY_DATA,
/* CT_MEDICAL */	CT_MEDICAL_RECORDS,
/* CT_OIL */		CT_CHEM_PRODUCTION,
/* CT_MFG */		CT_MANUF_CONTROLS,
/* CT_SCHOOL */		CT_GRADE_REPORTS,
/* CT_ENVIRON */	CT_TEST_RESULTS,
];


// The corporation database (In order of size)
const g_CorpDB = [
	{ szName:"Generic Genetics",						nCorpType:CT_MEDICAL},
	{ szName:"Radio Shack",								nCorpType:CT_CONSUMER },
	{ szName:"Digital Systems",							nCorpType:CT_ELECTRONICS },
	{ szName:"Ron's Repos",								nCorpType:CT_CONSUMER },
	{ szName:"Bubba's Discount Bait & Tackle",			nCorpType:CT_CONSUMER },
	{ szName:"North Carolina State University",			nCorpType:CT_SCHOOL },
	{ szName:"Sperm & Ova Superstore",					nCorpType:CT_CONSUMER },
	{ szName:"Ahab's Quickie Mart",						nCorpType:CT_CONSUMER },
	{ szName:"Kellog-Post",								nCorpType:CT_CONSUMER },
	{ szName:"Smith & Wesson",							nCorpType:CT_MFG },
	{ szName:"Meg-Lo-Mart",								nCorpType:CT_CONSUMER },
	{ szName:"ACME Industries",							nCorpType:CT_MFG },
	{ szName:"PETA's Flaky Granolas",					nCorpType:CT_CONSUMER },
	{ szName:"SAAB",									nCorpType:CT_MFG },
	{ szName:"Winchester",								nCorpType:CT_MFG },
	{ szName:"Limbs-R-Us",								nCorpType:CT_MEDICAL },
	{ szName:"Oxford University",						nCorpType:CT_SCHOOL },
	{ szName:"Little Robot Factory",					nCorpType:CT_ELECTRONICS },
	{ szName:"Henson's Toxic Waste Disposal",			nCorpType:CT_ENVIRON },
	{ szName:"Kraft",									nCorpType:CT_CONSUMER },
	{ szName:"Nike-Adidas",								nCorpType:CT_MFG },
	{ szName:"Me, Myself, & I Cloning",					nCorpType:CT_LAB },
	{ szName:"Luke's 'Danger Boy' RV's",				nCorpType:CT_MFG },
	{ szName:"Kentucky Fried Rodents",					nCorpType:CT_CONSUMER },
	{ szName:"Remington",								nCorpType:CT_MFG },
	{ szName:"Antarctica Bank & Trust",					nCorpType:CT_BANK },
	{ szName:"CalTech",									nCorpType:CT_SCHOOL },
	{ szName:"Noah's Livestock Engineering",			nCorpType:CT_MEDICAL },
	{ szName:"Mueller-Schluter Infotech",				nCorpType:CT_ELECTRONICS },
	{ szName:"Microdeck Technologies",					nCorpType:CT_ELECTRONICS },
	{ szName:"McWendys",								nCorpType:CT_CONSUMER },
	{ szName:"Multiplicity Cloning",					nCorpType:CT_MEDICAL },
	{ szName:"Spacely's Sprockets",						nCorpType:CT_MFG },
	{ szName:"Cross Applied Technologies",				nCorpType:CT_ELECTRONICS },
	{ szName:"SAAB",									nCorpType:CT_MFG },
	{ szName:"Walt Disney",								nCorpType:CT_CONSUMER },
	{ szName:"Watson Electronics",						nCorpType:CT_ELECTRONICS },
	{ szName:"Transys Neuronet",						nCorpType:CT_ELECTRONICS },
	{ szName:"Chevron",									nCorpType:CT_OIL },
	{ szName:"Harley-Davidson",							nCorpType:CT_MFG },
	{ szName:"Texaco",									nCorpType:CT_OIL },
	{ szName:"Shockwave Behavior Management",			nCorpType:CT_MEDICAL },
	{ szName:"Black Mesa Research Facilities",			nCorpType:CT_LAB },
	{ szName:"Shiawise",								nCorpType:CT_ELECTRONICS },
	{ szName:"Kurita Labs",								nCorpType:CT_LAB },
	{ szName:"Intel-TI",								nCorpType:CT_ELECTRONICS },
	{ szName:"Cybernetic Prosthetics",					nCorpType:CT_MEDICAL },
	{ szName:"Envirocon",								nCorpType:CT_ENVIRON },
	{ szName:"Steiner-Davion Robotics",					nCorpType:CT_MFG },
	{ szName:"Yamatetsu",								nCorpType:CT_ELECTRONICS },
	{ szName:"Yamaha",									nCorpType:CT_MFG },
	{ szName:"Warren Pharmaceuticals",					nCorpType:CT_LAB },
	{ szName:"Sara Lee",								nCorpType:CT_MEGACORP },
	{ szName:"Heckler & Koch",							nCorpType:CT_MFG },
	{ szName:"Consolidated Asteroid Mining",			nCorpType:CT_MFG },
	{ szName:"Exxon",									nCorpType:CT_OIL },
	{ szName:"NASA Spaceyachts",						nCorpType:CT_MFG },
	{ szName:"Soilant Products",						nCorpType:CT_LAB },
	{ szName:"Corning",									nCorpType:CT_MFG },
	{ szName:"Lear",									nCorpType:CT_MFG },
	{ szName:"Ewing Oil",								nCorpType:CT_OIL },
	{ szName:"New Earth Terraforming",					nCorpType:CT_ENVIRON },
	{ szName:"Procter & Gamble",						nCorpType:CT_LAB },
	{ szName:"Cessna",									nCorpType:CT_MFG },
	{ szName:"Sendanku",								nCorpType:CT_MFG },
	{ szName:"Sony",									nCorpType:CT_ELECTRONICS },
	{ szName:"Bayer Pharmaceuticals",					nCorpType:CT_LAB },
	{ szName:"Lunar Waste Disposal",					nCorpType:CT_ENVIRON },
	{ szName:"Fisher-Rosemont",							nCorpType:CT_ELECTRONICS },
	{ szName:"Motorola",								nCorpType:CT_ELECTRONICS },
	{ szName:"Bank of AmeriCanada",						nCorpType:CT_BANK },
	{ szName:"CytoTech Labs",							nCorpType:CT_LAB },
	{ szName:"Siemens",									nCorpType:CT_ELECTRONICS },
	{ szName:"Fuchi",									nCorpType:CT_MEGACORP },
	{ szName:"Federated Boeing",						nCorpType:CT_MFG },
	{ szName:"Ford",									nCorpType:CT_MFG },
	{ szName:"Massachussets Institute of Technology",	nCorpType:CT_SCHOOL },
	{ szName:"Johnson & Johnson",						nCorpType:CT_MEGACORP },
	{ szName:"Phillip-Morris Pharmaceuticals",			nCorpType:CT_MEDICAL },
	{ szName:"Integrated Matrix Systems",				nCorpType:CT_ELECTRONICS },
	{ szName:"Cyberdine",								nCorpType:CT_ELECTRONICS },
	{ szName:"IBM",										nCorpType:CT_ELECTRONICS },
	{ szName:"European Financial Conglomeration",		nCorpType:CT_BANK },
	{ szName:"Aztechnology",							nCorpType:CT_ELECTRONICS },
	{ szName:"Chrysler-Nissan",							nCorpType:CT_MFG },
	{ szName:"Toyota",									nCorpType:CT_MFG },
	{ szName:"Gaeatronics",								nCorpType:CT_ELECTRONICS },
	{ szName:"Pepsi Cola",								nCorpType:CT_MFG },
	{ szName:"CryoTech",								nCorpType:CT_MEDICAL },
	{ szName:"Ares Macrotechnology",					nCorpType:CT_ELECTRONICS },
	{ szName:"Weyland-Yutani",							nCorpType:CT_MEGACORP },
	{ szName:"ChildVision Embryonic Design",			nCorpType:CT_MEDICAL },
	{ szName:"Coca Cola",								nCorpType:CT_CONSUMER },
	{ szName:"Zurich Orbital Gemeinschaft Bank",		nCorpType:CT_BANK },
	{ szName:"Renraku",									nCorpType:CT_MEGACORP },
	{ szName:"Novatech",								nCorpType:CT_MEGACORP },
	{ szName:"Mitsuhama",								nCorpType:CT_MEGACORP },
	{ szName:"Bell Labs",								nCorpType:CT_LAB },
	{ szName:"World Banking Consortium",				nCorpType:CT_BANK },
	{ szName:"Saeder-Krupp",							nCorpType:CT_MEGACORP },
];



function Contract() {
	this.m_nCorporation = 0;	// Target corporation
	this.m_szSystemName = "";	// Target corporation name
	this.m_nSystemSize = 0;		// Size of system
	this.m_dwTargetFlags = 0;	// Flags (for file types)
	this.m_nType = 0;			// Type of contract
	this.m_nTargetObject = 0;	// Target object
	this.m_nDifficulty = 0;		// Difficulty level
	this.m_nPay = 0;			// Completion pay
	this.m_dwFlags = 0;			// Miscellaneous flags
	this.m_dwTime = 0;			// Time variable for timed missions (minutes)
	this.m_nDaysLeft = 0;		// Days left to complete
	this.m_nNumTargets = 1;		// Number of target objects
}

Contract.prototype.GetDescriptiveText = function() {
	let szText;

	// Each mission type has its own text
	switch (this.m_nType) {
		case CONT_STEAL:
			szText = "A client needs access to "+g_szTargetObjectText[this.m_nTargetObject]+" from the "+this.m_szSystemName+" system. You must recover a copy of this data.";
			break;
		case CONT_STEAL_ERASE:
			szText = "A client desires sole access to "+g_szTargetObjectText[this.m_nTargetObject]+" from the "+this.m_szSystemName+" system. You must recover a copy of this data and erase it from the system.";
			break;
		case CONT_ERASE:
			szText = "A client wishes to destroy "+g_szTargetObjectText[this.m_nTargetObject]+" located on the "+this.m_szSystemName+" system. You must locate this data and erase it from the system.";
			break;
		case CONT_EDIT:
			szText = "A client wishes to alter "+g_szTargetObjectText[this.m_nTargetObject]+" located on the "+this.m_szSystemName+" system. You must locate this data in the system and edit it to the client's specifications.";
			break;
		case CONT_DEACTIVATE_IO:
			szText = "A client wishes to deactivate "+g_szTargetObjectText[this.m_nTargetObject]+" from the "+this.m_szSystemName+" system. You must locate the I/O node controlling this and deactivate it.";
			break;
		case CONT_ACTIVATE_IO:
			szText = "A client wishes to activate "+g_szTargetObjectText[this.m_nTargetObject]+" from the "+this.m_szSystemName+" system. You must locate the I/O node controlling this and activate it.";
			break;
		case CONT_SABOTAGE_IO:
			szText = "A client wishes to sabotage "+g_szTargetObjectText[this.m_nTargetObject]+" at the "+this.m_szSystemName+" system. You must locate the I/O node controlling this and sabotage it.";
			break;
		case CONT_CRASH_SYS:
			szText = "A client wishes to crash the "+this.m_szSystemName+" system. You must locate the CPU for the system and initiate a system failure.";
			break;
		case CONT_BACKDOOR:
			szText = "A client wishes for a backdoor to be created into the "+this.m_szSystemName+" system. You must locate the CPU for the system and create this back door. The client's decker will take care of the rest.";
			break;
		case CONT_RUN_PROGRAM:
			szText = "A client needs a special program activated on the "+this.m_szSystemName+" system. Locate the target node(s) by running the program, then activate the program within the node. You must remain in the node until the program finishes running.";
			break;
	}

	// Add additional lines for various mission options
	if (this.m_nNumTargets > 1)
		szText += "("+this.m_nNumTargets+" targets)";
	if (this.m_dwFlags&CF_NO_ALARMS)
		szText += " The target system must not become aware of any tampering.";
	if (this.m_dwFlags&CF_TIMED)
		szText += " The mission must be completed within "+this.m_dwTime+" minutes of system entry";

	return szText;
}

Contract.prototype.GetTypeText = function() {
	let szTmp = "";

	// Get the basic text
	let szTypeText = g_szContractTypeText[this.m_nType];

	// Add qualifiers
	if (this.m_nNumTargets !== 1)
		szTmp += this.m_nNumTargets;
	if (this.m_dwFlags & CF_NO_ALARMS)
		szTmp += "N";
	if (this.m_dwFlags & CF_TIMED)
		szTmp += "T";

	if (szTmp !== "")
		szTypeText += " (" + szTmp + ")";

	return szTypeText;
}

Contract.prototype.GetTargetObjectText = function() {
	return g_szTargetObjectText[this.m_nTargetObject];
}

Contract.prototype.HintAvailable = function() {
	switch(this.m_nType) {
		case CONT_STEAL:
		case CONT_STEAL_ERASE:
		case CONT_ERASE:
		case CONT_EDIT:
		case CONT_DEACTIVATE_IO:
		case CONT_ACTIVATE_IO:
		case CONT_SABOTAGE_IO:
			return true;
		//case CONT_CRASH_SYS:
		//case CONT_BACKDOOR:
		//case CONT_RUN_PROGRAM:
		default:
			return false;
	}
}

Contract.prototype.Generate = function(bEasy) {

	// Get the base difficulty
	let nBaseDifficulty;
	if (g_pChar.m_nRepLevel > (g_pChar.m_nLifestyle + 1) * 4)
		nBaseDifficulty = (g_pChar.m_nLifestyle + 1) * 4;
	else
		nBaseDifficulty = g_pChar.m_nRepLevel;

	// Set minimum difficulty to 1
	if (nBaseDifficulty < 1)
		nBaseDifficulty = 1;

	// Set the actual difficulty to the base difficulty.
	// This will be adjusted as we go
	this.m_nDifficulty = nBaseDifficulty;

	// Choose a system size around the target difficulty
	// 10% -2, 20% -1, 40% 0, 20% +1, 10% +2
	if (!bEasy) {
		switch (Random(10)) {
			case 0:	// -2
				if (this.m_nDifficulty!=1)
					this.m_nDifficulty--;
				// Fall through
			case 1:	//-1
			case 2:
				if (this.m_nDifficulty!=1)
					this.m_nDifficulty--;
				break;
			case 3:	// +2
				if (this.m_nDifficulty!=20)
					this.m_nDifficulty++;
				// Fall through
			case 4:	// +1
			case 5:
				if (this.m_nDifficulty!=20)
					this.m_nDifficulty++;
				break;
		}
	}

	//------------------------------------
	// Choose the system to attack
	//------------------------------------
	// Set the initial system size to be the difficulty
	this.m_nSystemSize = this.m_nDifficulty;

	// Choose one of the five corps at this size
	this.m_nCorporation = ((this.m_nSystemSize-1)*5) + Random(5);

	// Get the name
	this.m_szSystemName = g_CorpDB[this.m_nCorporation].szName;

	//FSO 3-30-04	Changing the way contract targets are generated. Previously, we chose a target and got the
	//				mission type from the target type (backwards). Now, we are going to choose a mission type first
	//				and then choose a target.
	//
	//	Breakdown:
	//		Steal files - 15%
	//		Steal and erase - 10%
	//		Erase - 10%
	//		Edit - 10%						DataStore: 45%
	//		Deactivate - 15%
	//		Activate - 15%
	//		Sabotage - 10%					I/O Node: 40
	//		Crash - 5%
	//		Backdoor - 5%					CPU: 10%
	//		Run Program - 5%				Steal Files: 5%
	//
	// Choose a mission type
	let i = Random(bEasy ? 40 : 100);
	if      (i < 15) this.m_nType = CONT_DEACTIVATE_IO;	// Deactivate - 15%
	else if (i < 30) this.m_nType = CONT_ACTIVATE_IO;	// Activate - 15%
	else if (i < 40) this.m_nType = CONT_SABOTAGE_IO;	// Sabotage - 10%
	else if (i < 55) this.m_nType = CONT_STEAL;			// Steal files - 15%
	else if (i < 65) this.m_nType = CONT_STEAL_ERASE;	// Steal and erase - 10%
	else if (i < 75) this.m_nType = CONT_ERASE;			// Erase - 10%
	else if (i < 85) this.m_nType = CONT_EDIT;			// Edit - 10%
	else if (i < 90) this.m_nType = CONT_CRASH_SYS;		// Crash - 5%
	else if (i < 95) this.m_nType = CONT_BACKDOOR;		// Backdoor - 5%
	else             this.m_nType = CONT_RUN_PROGRAM;	// Run Program - 5%

	// Generate the valid target flags for the corporation. Note that this is used later for
	// generating file types for datastores in the matrix.
	this.m_dwTargetFlags = g_dwValidTarget[g_CorpDB[this.m_nCorporation].nCorpType];

	// Choose a target based on mission type
	let nMinType;
	let nMaxType;
	let bDone = false;
	switch (this.m_nType) {
		case CONT_STEAL			:
		case CONT_STEAL_ERASE	:
		case CONT_ERASE			:
		case CONT_EDIT			:
			nMinType = CT_MIN_DS;
			nMaxType = CT_MAX_DS;
			break;
		case CONT_DEACTIVATE_IO	:
			nMinType = CT_MIN_DEACT;
			nMaxType = CT_MAX_DEACT;
			break;
		case CONT_ACTIVATE_IO	:
			nMinType = CT_MIN_ACT;
			nMaxType = CT_MAX_ACT;
			break;
		case CONT_SABOTAGE_IO	:
			nMinType = CT_MIN_SAB;
			nMaxType = CT_MAX_SAB;
			break;
		case CONT_CRASH_SYS		:
		case CONT_BACKDOOR		:
			this.m_nTargetObject = CT_CPU;
			bDone = true;
			break;
		case CONT_RUN_PROGRAM	:
			this.m_nTargetObject = CT_MIN_RUNPROG + Random(1 + CT_MAX_RUNPROG - CT_MIN_RUNPROG);
			bDone = true;
			break;
	}

	// Choose until we get a valid one
	while (!bDone) {
		this.m_nTargetObject = nMinType + Random(1 + nMaxType - nMinType);
		if (this.m_dwTargetFlags & (1<<this.m_nTargetObject))
			bDone = true;
	}

	if (!bEasy) {
		// Check for mission enhancers
		// Check for no alarms (20% chance, 40% for edit, 50% for backdoor, no chance for crash)
		let nChance;
		switch (this.m_nType) {
			case CONT_CRASH_SYS:
				nChance = 0;
				break;
			case CONT_EDIT:
				nChance = 4;
				break;
			case CONT_BACKDOOR:
				nChance = 5;
				break;
			default:
				nChance = 2;
				break;
		}
		if (Random(10) < nChance) {
			this.m_dwFlags |= CF_NO_ALARMS;
			this.m_nDifficulty++;
		}

		// Check for timed mission (10% chance)
		if (nBaseDifficulty>4) { // Not until base level 5
			if (Random(10)===0) {
				// Time is three minutes per area (3..15)
				this.m_dwFlags |= CF_TIMED;
				this.m_dwTime = 3 * Math.ceil(this.m_nSystemSize / 4);
				this.m_nDifficulty += 2;
			}
		}

		// Check for multiple targets
		if ( this.m_nTargetObject !== CT_CPU && this.m_nTargetObject !== CT_NODE_CPU ) {
			// 2.5% at level 1. 50% chance at level 20.
			if (Random(40) < nBaseDifficulty) {
				// 2 to 5 targets
				this.m_nNumTargets = 2 + Random(4);
				this.m_nDifficulty += Math.floor(this.m_nNumTargets/2);
			}
		}
	}

	// Generate the days allowed
	if (this.m_dwFlags & CF_TIMED) {
		// Timed missions happen immediately
		this.m_nDaysLeft = 1;
	} else {
		// Others have 1 to 5 days
		this.m_nDaysLeft = bEasy ? 5 : (Random(5) + 1);
	}

	// Generate the pay
	// Base pay is 100 * (difficulty + lifestyle))
	this.m_nPay = 100 * (this.m_nDifficulty + g_pChar.m_nLifestyle);

	// Modify for length of time allowed, with 3 being average (-20%..+20%)
	this.m_nPay += Math.floor( (this.m_nPay * (3-this.m_nDaysLeft)) / 10 );

	// Modify by a random factor (+/- 1..15%), which represents client's cheapness/generosity
	this.m_nPay += Math.floor( ( this.m_nPay * (Random(31)-15) ) / 100 );

	if (bEasy)
		this.m_nPay = Math.floor(this.m_nPay * 1.2);
}




// Global functions
function GetFileTypePerCorp() {
	let nFileType;

	// Generate until we get a valid one
	while (1) {
		// Generate a random file type
		nFileType = Random(1 + CT_MAX_DS);

		// And see if it is valid
		if (g_pChar.m_pCurrentContract.m_dwTargetFlags & (1<<nFileType)) break;
	}

	return nFileType;
}


function GetContractStatus(bInProgress, bCrash) {
	let szBreakdown = "";

	let bFailed = false;
	let bIncomplete = false;

	switch (g_pChar.m_pCurrentContract.m_nType) {
		case CONT_STEAL			:
			//szBreakdown += "Steal Files:\n";

			// Find the quest files
			g_pChar.m_pSystem.BuildFileList(true).forEach(pFile => {
				// Is it in the deck?
				if (pFile.m_nState & STATE_IN_DECK) {
					// Is it edited?
					if (pFile.m_nState & STATE_EDITED_D) {
						bFailed = true;
						szBreakdown += "(F) File "+pFile.m_szName+" was edited before download, making it useless.\n";
					} else {
						szBreakdown += "(C) File "+pFile.m_szName+" was downloaded.\n";
					}
				} else {
					bIncomplete = true;
					if (bInProgress) {
						if (pFile.m_nState & STATE_SCAN) {
							szBreakdown += "(I) File "+pFile.m_szName+" has not been downloaded.\n";
						} else {
							szBreakdown += "(I) File ??? has not been downloaded.\n";
						}
					} else {
						szBreakdown += "(I) File "+pFile.m_szName+" was not downloaded.\n";
					}
				}
			});
			break;

		case CONT_STEAL_ERASE	:
			//szBreakdown += "Steal & Erase Files:\n";

			// Find the quest files
			g_pChar.m_pSystem.BuildFileList(true).forEach(pFile => {
				// Is it in the deck?
				if (pFile.m_nState & STATE_IN_DECK) {
					// Is it edited?
					if (pFile.m_nState & STATE_EDITED_D) {
						bFailed = true;
						szBreakdown += "(F) File "+pFile.m_szName+" was edited before download, making it useless.\n";
					} else {
						szBreakdown += "(C) File "+pFile.m_szName+" was successfully downloaded.\n";
					}
				} else {
					bIncomplete = true;
					if (bInProgress) {
						if (pFile.m_nState & STATE_SCAN) {
							szBreakdown += "(I) File "+pFile.m_szName+" has not been downloaded.\n";
						} else {
							szBreakdown += "(I) File ??? has not been downloaded.\n";
						}
					} else {
						szBreakdown += "(I) File "+pFile.m_szName+" was not downloaded.\n";
					}
				}

				// Is it erased?
				if (pFile.m_nState & STATE_IN_NODE) {
					bIncomplete = true;
					if (bInProgress) {
						if (pFile.m_nState & STATE_SCAN) {
							szBreakdown += "(I) File "+pFile.m_szName+" has not been erased.\n";
						} else {
							szBreakdown += "(I) File ??? has not been erased.\n";
						}
					} else {
						szBreakdown += "(I) File "+pFile.m_szName+" was not erased.\n";
					}
				} else {
					szBreakdown += "(C) Mission file "+pFile.m_szName+" was erased.\n";
				}
			});
			break;

		case CONT_ERASE			:
			//szBreakdown += "Erase Files:\n";

			// Find the quest files
			g_pChar.m_pSystem.BuildFileList(true).forEach(pFile => {
				// Is it erased?
				if (pFile.m_nState & STATE_IN_NODE) {
					bIncomplete = true;
					if (bInProgress) {
						if (pFile.m_nState & STATE_SCAN) {
							szBreakdown += "(I) File "+pFile.m_szName+" has not been erased.\n";
						} else {
							szBreakdown += "(I) File ??? has not been erased.\n";
						}
					} else {
						szBreakdown += "(I) File "+pFile.m_szName+" was not erased.\n";
					}
				} else {
					szBreakdown += "(C) Mission file "+pFile.m_szName+" was erased.\n";
				}
			});
			break;

		case CONT_EDIT			:
			//szBreakdown += "Edit Files:\n";

			// Find the quest files
			g_pChar.m_pSystem.BuildFileList(true).forEach(pFile => {
				// Is it erased?
				if (pFile.m_nState & STATE_IN_NODE) {
					// Was it edited
					if (pFile.m_nState & STATE_EDITED_N) {
						szBreakdown += "(C) File "+pFile.m_szName+" was edited.\n";
					} else {
						bIncomplete = true;
						if (bInProgress) {
							if (pFile.m_nState & STATE_SCAN) {
								szBreakdown += "(I) File "+pFile.m_szName+" has not been edited.\n";
							} else {
								szBreakdown += "(I) File ??? has not been edited.\n";
							}
						} else {
							szBreakdown += "(I) File "+pFile.m_szName+" was not edited.\n";
						}
					}
				} else {
					bFailed = true;
					szBreakdown += "(F)File "+pFile.m_szName+" was erased.\n";
				}
			});
			break;

		case CONT_DEACTIVATE_IO	:
			//szBreakdown += "Deactivate IO:\n";

			// Go through the list of nodes, looking for the IO node
			g_pChar.m_pSystem.BuildNodeList(NT_IO, true).forEach(pNode => {
				if (pNode.m_bActivated) {
					szBreakdown += "(C) IO node "+pNode.m_szName+" was deactivated\n";
				} else {
					bIncomplete = true;
					if (bInProgress) {
						if (pNode.m_nSpecialImage === -1) {
							szBreakdown += "(I) IO node ??? has not been deactivated\n";
						} else {
							szBreakdown += "(I) IO node "+pNode.m_szName+" has not been deactivated\n";
						}
					} else {
						szBreakdown += "(I) IO node "+pNode.m_szName+" was not deactivated\n";
					}
				}
			});
			break;

		case CONT_ACTIVATE_IO	:
			//szBreakdown += "Activate IO:\n";

			// Go through the list of nodes, looking for the IO node
			g_pChar.m_pSystem.BuildNodeList(NT_IO, true).forEach(pNode => {
				if (pNode.m_bActivated) {
					szBreakdown += "(C) IO node "+pNode.m_szName+" was activated\n";
				} else {
					bIncomplete = true;
					if (bInProgress) {
						if (pNode.m_nSpecialImage === -1) {
							szBreakdown += "(I) IO node ??? has not been activated\n";
						} else {
							szBreakdown += "(I) IO node "+pNode.m_szName+" has not been activated\n";
						}
					} else {
						szBreakdown += "(I) IO node "+pNode.m_szName+" was not activated\n";
					}
				}
			});
			break;

		case CONT_SABOTAGE_IO	:
			//szBreakdown += "Sabotage IO:\n";

			// Go through the list of nodes, looking for the IO node
			g_pChar.m_pSystem.BuildNodeList(NT_IO, true).forEach(pNode => {
				if (pNode.m_bActivated) {
					szBreakdown += "(C) IO node "+pNode.m_szName+" was sabotaged\n";
				} else {
					bIncomplete = true;
					if (bInProgress) {
						if (pNode.m_nSpecialImage === -1) {
							szBreakdown += "(I) IO node ??? has not been sabotaged\n";
						} else {
							szBreakdown += "(I) IO node "+pNode.m_szName+" has not been sabotaged\n";
						}
					} else {
						szBreakdown += "(I) IO node "+pNode.m_szName+" was not sabotaged\n";
					}
				}
			});
			break;

		case CONT_CRASH_SYS		:
			if (bCrash) {
				szBreakdown += "(C) System was crashed.\n";
			} else {
				bIncomplete = true;
				if (bInProgress)
					szBreakdown += "(I) System has not been crashed.\n";
				else
					szBreakdown += "(I) System was not crashed.\n";
			}
			break;

		case CONT_BACKDOOR		:
			if (g_pChar.m_pSystem.m_bBackdoor) {
				szBreakdown += "(C) Backdoor was created.\n";
			} else {
				bIncomplete = true;
				if (bInProgress)
					szBreakdown += "(I) Backdoor has not been created.\n";
				else
					szBreakdown += "(I) Backdoor was not created.\n";
			}
			break;

		case CONT_RUN_PROGRAM		:
			// Build a list of quest nodes
			let olNodes = [];
			if (g_pChar.m_pCurrentContract.m_nTargetObject === CT_NODE_IO)
				olNodes = g_pChar.m_pSystem.BuildNodeList(NT_IO, true);
			else if (g_pChar.m_pCurrentContract.m_nTargetObject === CT_NODE_DS)
				olNodes = g_pChar.m_pSystem.BuildNodeList(NT_DS, true);
			else //if (g_pChar.m_pCurrentContract.m_nTargetObject === CT_NODE_CPU)
				olNodes.push(g_pChar.m_pSystem.m_pSystemCPU);

			// Go through the list of nodes, looking for the IO node
			olNodes.forEach(pNode => {
				if (pNode.m_bActivated) {
					szBreakdown += "(C) Program was successfully run in node "+pNode.m_szName+"\n";
				} else {
					bIncomplete = true;
					if (bInProgress) {
						if (pNode.m_nSpecialImage === -1)
							szBreakdown += "(I) Program has not been run in node ???\n";
						else
							szBreakdown += "(I) Program has not been run in node "+pNode.m_szName+"\n";
					} else {
						szBreakdown += "(I) Program was not run in node "+pNode.m_szName+"\n";
					}
				}
			});
			break;
	}

	// Check for no alarms
	if (g_pChar.m_pCurrentContract.m_dwFlags & CF_NO_ALARMS) {
		// See if alarms were set
		if (g_pChar.m_dwRunFlags & CRF_ALARMS_SET) {
			bFailed = true;
			szBreakdown += "(F) A red alert was triggered.\n";
		} else {
			if (bInProgress)
				szBreakdown += "(C) No red alerts have been detected.\n";
			else
				szBreakdown += "(C) No red alerts were detected.\n";
		}
	}

	// Check timer
	if (g_pChar.m_pCurrentContract.m_dwFlags & CF_TIMED) {
		// See if the time was ok (Contract time is in minutes)
		if (g_pChar.m_nRunTime <= g_pChar.m_pCurrentContract.m_dwTime*60) {
			if (bInProgress)
				szBreakdown += "(I) Time limit has not expired.\n";
			else
				szBreakdown += "(C) Time limit did not expire.\n";
		} else {
			bFailed = true;
			szBreakdown += "(F) Time limit expired.\n";
		}
	}

	// Check deadline
	if ( !bInProgress && !bFailed && bIncomplete ) {
		if (g_pChar.m_pCurrentContract.m_nDaysLeft === 1) {
			bFailed = true;
			szBreakdown += "Mission was not completed before deadline.\n";
		} else {
			szBreakdown += "You have "+(g_pChar.m_pCurrentContract.m_nDaysLeft-1)+" days left before deadline.\n";
		}
	}

	// Now, compute overall success/failure
	if (bFailed)
		return ["Failed", szBreakdown, -1];
	else if (bIncomplete)
		return ["Incomplete", szBreakdown, 0];
	else
		return ["Complete", szBreakdown, 1];
}



Contract.prototype.Save = function(Buffer) {
	Buffer.addInteger(this.m_nCorporation);
	Buffer.addString(this.m_szSystemName);
	Buffer.addInteger(this.m_nSystemSize);
	Buffer.addInteger(this.m_dwTargetFlags);
	Buffer.addInteger(this.m_nType);
	Buffer.addInteger(this.m_nTargetObject);
	Buffer.addInteger(this.m_nDifficulty);
	Buffer.addInteger(this.m_nPay);
	Buffer.addInteger(this.m_dwFlags);
	Buffer.addInteger(this.m_dwTime);
	Buffer.addInteger(0); // Not used (this.m_nCompletionTime)
	Buffer.addInteger(this.m_nDaysLeft);
	Buffer.addInteger(this.m_nNumTargets);
}
Contract.prototype.Load = function(Buffer, version) {
	this.m_nCorporation = Buffer.getInteger();
	this.m_szSystemName = Buffer.getString();
	this.m_nSystemSize = Buffer.getInteger();
	this.m_dwTargetFlags = Buffer.getInteger();
	this.m_nType = Buffer.getInteger();
	this.m_nTargetObject = Buffer.getInteger();
	this.m_nDifficulty = Buffer.getInteger();
	this.m_nPay = Buffer.getInteger();
	this.m_dwFlags = Buffer.getInteger();
	this.m_dwTime = Buffer.getInteger();
	Buffer.getInteger(); // Not used (this.m_nCompletionTime)
	if (version < 6)
		this.m_nDaysLeft = 3;
	else
		this.m_nDaysLeft = Buffer.getInteger();
	if (version >= 1006)
		this.m_nNumTargets = Buffer.getInteger();
}

