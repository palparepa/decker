"use strict";

// program.js



const g_nProgramComplexity = [
	2,	// PROGRAM_ATTACK
	3,	// PROGRAM_ATTACK_A
	3,	// PROGRAM_ATTACK_P
	2,	// PROGRAM_SLOW
	3,	// PROGRAM_VIRUS
	3,	// PROGRAM_SILENCE
	4,	// PROGRAM_CONFUSE
	2,	// PROGRAM_WEAKEN
	3,	// PROGRAM_SHIELD
	1,	// PROGRAM_SMOKE
	4,	// PROGRAM_DECOY
	4,	// PROGRAM_MEDIC
	3,	// PROGRAM_ARMOR
	3,	// PROGRAM_HIDE
	2,	// PROGRAM_DECEIVE
	2,	// PROGRAM_RELOCATE
	1,	// PROGRAM_ANALYZE
	1,	// PROGRAM_SCAN
	1,	// PROGRAM_EVALUATE
	2,	// PROGRAM_DECRYPT
	4,	// PROGRAM_REFLECT
	3,	// PROGRAM_ATTACK_BOOST
	3,	// PROGRAM_DEFENSE_BOOST
	3,	// PROGRAM_STEALTH_BOOST
	3,	// PROGRAM_ANALYSIS_BOOST
	4,	// PROGRAM_CLIENT
];

const g_szProgramClassName = [
	"Attack",
	"Area Attack",
	"Piercing Attack",
	"Slow",
	"Virus",
	"Silence",
	"Confuse",
	"Weaken",
	"Shield",
	"Smoke",
	"Decoy",
	"Medic",
	"Armor",
	"Hide",
	"Deceive",
	"Relocate",
	"Analyze",
	"Scan",
	"Evaluate",
	"Decrypt",
	"Reflect",
	"Attack Boost",
	"Defense Boost",
	"Stealth Boost",
	"Analysis Boost",
	"Client Program",
];

// Predefined Programs Tables
const g_szAttackPrograms = [
	"Zap 1.0",
	"Zap 2.1",
	"IceBreaker Mk1",
	"Magnum",
	"AK 4.7",
	"Blaster",
	"IceBreaker Mk2",
	"Bazooka",
	"Magnum II",
	"Zap 4.2",
	"Bazooka",
	"CyberDagger",
	"SuperBlaster",
	"Zap 5.0",
	"CyberSword",
	"MegaBlaster",
	"DigiUzi",
	"CyberKatana",
	"IceBreaker Mk3",
	"GigaBlaster",
];

const g_szAttackAPrograms = [
	"Grenade 1.0",
	"Logic Bomb I",
	"Grenade 1.5",
	"BugSwarm",
	"Shrapnel 1.0",
	"Fireball 1.2",
	"Scattergun",
	"Grenade 2.0",
	"BugSwarm II",
	"Logic Bomb II",
	"Shrapnel 3.0",
	"Grenade 3.0",
	"Fireball 3.1",
	"Logic Bomb III",
	"BugSwarm III",
	"Grenade 4.0",
	"Logic Bomb IV",
	"EMP",
	"Logic Bomb V",
	"Nuke",
];

const g_szAttackPPrograms = [
	"Spear 1.0a",
	"Crossbow",
	"Laser 1.1",
	"Javelin 1.0",
	"Scalpel",
	"Drill 2.2",
	"IcePick 1.3",
	"FMJ",
	"Teflon",
	"Stiletto 1.1.0",
	"Awl 1.0",
	"Drill 3.1",
	"Scalpel II",
	"IcePick 2.0",
	"Laser 4.0",
	"IcePick 2.3",
	"Drill 4.0",
	"Laser 5.1",
	"IcePick 3.0",
	"Shredder",
];

const g_szSlowPrograms = [
	"Slow",
	"Bind 1.0",
	"Goo 1.2",
	"Limpets 1.0",
	"Quicksand 2.3",
	"Glue",
	"Flypaper 1.7a",
	"Goo 2.2",
	"Limpets 2.0",
	"Goo 3.0",
	"Quicksand 3.0",
	"Flypaper 2.2b",
	"SuperGlue",
	"Freeze 1.0",
	"Quicksand",
	"Bind 3.1",
	"Limpets 3.0",
	"KrazyGlue",
	"Bind 4.1",
	"TimeStop",
];

const g_szVirusPrograms = [
	"Flu 1.0",
	"Flu 2.0",
	"Pneumonia 1.2",
	"Arsenic",
	"Strep 1.0",
	"BrainBugs 1.2",
	"RotWorms Mk1",
	"Cancer 2.3",
	"BedBugs",
	"Flu 10.0",
	"Pneumonia 3.1",
	"RotWorms Mk2",
	"Cancer 3.0",
	"More Bedbugs",
	"Cyanide",
	"Pneumonia 4.0",
	"RotWorms Mk2",
	"Cancer 4.0",
	"BrainBugs 3.1",
	"Ebola",
];

const g_szSilencePrograms = [
	"Silence",
	"QuietYou",
	"Gag 3.3",
	"ZipIt 1.0",
	"Muffler 2.1",
	"Shhhh!",
	"Laryngitis 2.3",
	"MouthClamp 2.1",
	"Hush 1.0",
	"QuietYou 2.0",
	"Muffler 3.0",
	"Laryngitis 3.3a",
	"QuietYou 3.0",
	"Hush 2.0",
	"Shhhh! II",
	"Muffler 4.0",
	"QuietYou 4.1",
	"Laryngitis 4.02",
	"ZipIt 2.1",
	"MegaMute",
];

const g_szConfusionPrograms = [
	"Confusion",
	"Duh? 12.3",
	"Gremlins",
	"Gremlins II",
	"LSD 4.1",
	"Duh? 192.334",
	"Lobotomy 1.0",
	"Duh? 3.14159",
	"LSD 5.0",
	"Fermat's Theorem",
	"Lobotomy 2.0",
	"Gump 2.3",
	"BrainFry 1.0",
	"Gremlins III",
	"Lobotomy 3.0",
	"Gump 3.1",
	"BrainFry 2.1",
	"Psychadelicious",
	"Lobotomy 4.0",
	"DanQuayle",
];

const g_szWeakenPrograms = [
	"Weaken",
	"WussyBoy 2.0",
	"Shrink 1.0",
	"Hamstring 1.2",
	"WussyBoy 2.3a",
	"Decrepify Mk1",
	"Soften",
	"Shrink 2.0",
	"Weinee 1.0",
	"GirlyMan 1.0",
	"YouPansy 1.0",
	"Nausea 3.2",
	"Decrepify Mk2",
	"Tenderize",
	"Hamstring 2.2",
	"Decrepify Mk3",
	"GirlyMan 3.2",
	"Weinee 2.0",
	"Sap",
	"Impotence",
];

const g_szShieldPrograms = [
	"Shield",
	"Buckler 1.1a",
	"Umbrella 1.0",
	"Shield Mk2",
	"Blocker 1.0",
	"Bumper",
	"Airbag 1.0",
	"Blocker 2.0",
	"Shield Mk3",
	"Buckler 2.3",
	"Airbag 2.0",
	"Umbrella 3.0",
	"ForceField 1.0",
	"Buckler 3.0",
	"Shield Mk4",
	"Airbag 3.0",
	"Buckler 3.2c",
	"ForceField 2.0",
	"Blocker 7.0",
	"Aegis",
];

const g_szSmokePrograms = [
	"Smoke",
	"Blind 1.0",
	"Darkness 1.1",
	"Distraction 1.1",
	"Escape! 1.2",
	"Fog",
	"Smog",
	"Blind 2.1",
	"Sandstorm",
	"Distraction 2.0",
	"ECM 1.0",
	"Flashbang 1.0",
	"Blind 3.2",
	"Distraction 3.0",
	"WhereDidHeGo?",
	"Blind 3.7",
	"Flashbang 2.0",
	"Distraction 4.1",
	"Blind 4.0a",
	"Houdini",
];

const g_szDecoyPrograms = [
	"Decoy",
	"MirrorImage 1.0",
	"MyBuddy 1.0",
	"StandIn 1.0",
	"Twins 2.0",
	"BodyDouble 1.3",
	"MirrorImage 2.0",
	"Mitosis 1.02",
	"StandIn 2.0",
	"Clone 1.2",
	"MyBuddy 2.0",
	"BodyDouble 2.1",
	"MirrorImage 3.0",
	"Clone 2.0",
	"Mitosis 1.3",
	"Clone 2.21",
	"MirrorImage 4.0",
	"BodyDouble 3.2",
	"StandIn 4.1",
	"Simulacrum",
];

const g_szMedicPrograms = [
	"Medic",
	"FirstAid 1.0",
	"VirtualEMT",
	"Bandage 1.0",
	"Tourniquet 2.2",
	"VirtualNurse",
	"FirstAid 2.4d",
	"MedKit 1.0",
	"Restoration",
	"Succor 1.0",
	"Bandage 2.30",
	"VirtualDoctor",
	"Restoration II",
	"Succor 2.01",
	"Bandage 4.1",
	"Restoration III",
	"Succor 3.2",
	"Restoration IV",
	"VirtualSurgeon",
	"M.A.S.H",
];

const g_szArmorPrograms = [
	"Armor",
	"StoneSkin 1.0",
	"ChainMail",
	"SteelPlate 1.2",
	"Protector 1.2",
	"Kevlar 2.0",
	"Protector 2.3a",
	"SteelPlate 2.1",
	"Kevlar 3.0",
	"StoneSkin 2.0",
	"PlateMail",
	"Kevlar 4.1",
	"Mithril",
	"SteelPlate 3.1",
	"StoneSkin 3.0",
	"Titanium",
	"Mithril II",
	"Titanium Mk2",
	"StoneSkin 4.0",
	"Adamantium",
];

const g_szHidePrograms = [
	"Hide",
	"IgnoreMe 1.0",
	"Cloak",
	"Chameleon 1.0",
	"Hide Mk2",
	"Camouflage 2.1",
	"IgnoreMe 2.0",
	"Inviso",
	"IgnoreMe 2.2a",
	"Camouflage 3.0",
	"Inviso II",
	"Chameleon 2.1",
	"IgnoreMe 3.02",
	"Camouflage 4.1",
	"Inviso III",
	"Enhanced Cloak",
	"IgnoreMe 4.1",
	"Hide Mk5",
	"SuperCloak",
	"HollowMan",
];

const g_szDeceivePrograms = [
	"Deceive",
	"PassGen 2.0",
	"LiarLiar 1.02",
	"FakeOut 3.1",
	"MistakenID 1.2",
	"Masquerade",
	"Costume 2.1",
	"Passport 3.1",
	"Masquerade III",
	"PassGen 3.0",
	"FakeOut 3.2",
	"Masquerade IV",
	"LiarLiar 2.11",
	"Forge 1.0",
	"Costume 3.2",
	"PassGen 4.0",
	"Masquerade VI",
	"Forge 2.0",
	"Forge 2.3a",
	"Politician",
];

const g_szRelocatePrograms = [
	"Relocate",
	"ImGone 1.1",
	"Misdirect 1.0a",
	"WildGooseChase 1.31",
	"TraceBuster 1.0",
	"WrongNumber 1.3",
	"Mislead 1.0",
	"ImGone 2.0",
	"LineSwitch 9.0",
	"Loopback 10.0",
	"WildGooseChase 2.03",
	"Misdirect 2.3b",
	"Mislead 2.0",
	"TraceBuster 2.0",
	"WrongNumber 2.1",
	"RedHerring",
	"Misdirect 3.1a",
	"RedHerring II",
	"TraceBuster 3.0",
	"Trail-B-Gone",
];

const g_szAnalyzePrograms = [
	"Analyze",
	"WhatzIt 1.0",
	"Encyclopedia",
	"Identify 1.0.1",
	"Classify 1.0",
	"Taxonomy 3.0",
	"Autopsy",
	"Classify 2.0",
	"WhatzIt 2.0",
	"Identify 2.1.1",
	"Microscope 1.0",
	"Enhanced Analyze",
	"Taxonomy 5.0",
	"Identify 2.2.0",
	"WhatzIt 3.0",
	"Microscope 3.0",
	"Taxonomy 7.0",
	"WhatzIt 3.2",
	"Identify 3.0.3",
	"Forensics",
];

const g_szScanPrograms = [
	"Scan",
	"FindIt 1.0",
	"NodeSearch 1.2",
	"FindIt 2.0",
	"Detective 1.3",
	"Sherlock 1.1",
	"Flashlight Mk1",
	"FindIt 3.0",
	"NodeSearch 2.0",
	"FindIt 4.0",
	"Snoopy 1.0",
	"Detective 3.1",
	"Flashlight Mk2",
	"NodeSearch 3.1",
	"Snoopy 2.0",
	"Detective 3.5",
	"Sherlock 3.1",
	"Flashlight Mk3",
	"Snoopy 3.0",
	"SuperScan",
];

const g_szEvaluatePrograms = [
	"Evaluate",
	"Priceless 1.0",
	"Divine",
	"BlueBook 1.0",
	"ValueSoft 1.0",
	"Evaluate Mk2",
	"GoldDigger",
	"Priceless 2.0",
	"BlueBook 2.1",
	"Priceless 2.1",
	"Peruse 1.0",
	"Appraise 1.0",
	"Evaluate Mk3",
	"BlueBook 3.0",
	"Priceless 3.0",
	"ValueSoft 7.0",
	"GoldDigger II",
	"Evaluate Mk4",
	"BlueBook 4.0a",
	"ShowMeTheMoney",
];

const g_szDecryptPrograms = [
	"Decrypt",
	"SolveIt 2.0",
	"CodeBreaker 1.1",
	"Descramble",
	"WormKiller 1.2",
	"Untangle",
	"SolveIt 3.0",
	"Decrypt II",
	"CodeBreaker 2.2",
	"WormKiller 1.7",
	"Descramble 95",
	"SolveIt 4.0",
	"Untangle Mk2",
	"WormKiller 2.1",
	"Decrypt III",
	"Descramble 98",
	"CodeBreaker 3.4",
	"SolveIt 6.0",
	"Decrypt IV",
	"SuperCracker",
];

const g_szReflectPrograms = [
	"Reflect",
	"ImRubber 1.1",
	"Reflect Mk2",
	"BounceBack",
	"Reflect Mk3",
	"ImRubber 2.1",
	"Reflect Mk4",
	"ImRubber 3.0",
	"BounceBackEx",
	"Deflector I",
	"Reflect Mk5",
	"BounceBackDeluxe",
	"ImRubber 3.4",
	"Deflector II",
	"ImRubber 4.2",
	"Deflector III",
	"BounceBackPremium",
	"Deflector IV",
	"BounceBackSupreme",
	"Trampoline",
];

const g_szAttackBoostPrograms = [
	"Attack Boost 1.0",
	"Attack Boost 1.1",
	"Attack Boost 1.2",
	"Attack Boost 1.3",
	"Attack Boost 1.4",
	"Attack Boost 1.5",
	"Attack Boost 2.0",
	"Attack Boost 2.1",
	"Attack Boost 2.2",
	"Attack Boost 2.3",
	"Attack Boost 3.1",
	"Attack Boost 3.2",
	"Attack Boost 3.3",
	"Attack Boost 3.4",
	"Attack Boost 4.1",
	"Attack Boost 4.2",
	"Attack Boost 4.3",
	"Attack Boost 5.0",
	"Attack Boost 5.1",
	"Attack Boost 6.0",
];

const g_szDefenseBoostPrograms = [
	"Defense Boost 1.0",
	"Defense Boost 1.1",
	"Defense Boost 1.2",
	"Defense Boost 1.3",
	"Defense Boost 1.4",
	"Defense Boost 1.5",
	"Defense Boost 2.0",
	"Defense Boost 2.1",
	"Defense Boost 2.2",
	"Defense Boost 2.3",
	"Defense Boost 3.1",
	"Defense Boost 3.2",
	"Defense Boost 3.3",
	"Defense Boost 3.4",
	"Defense Boost 4.1",
	"Defense Boost 4.2",
	"Defense Boost 4.3",
	"Defense Boost 5.0",
	"Defense Boost 5.1",
	"Defense Boost 6.0",
];

const g_szStealthBoostPrograms = [
	"Stealth Boost 1.0",
	"Stealth Boost 1.1",
	"Stealth Boost 1.2",
	"Stealth Boost 1.3",
	"Stealth Boost 1.4",
	"Stealth Boost 1.5",
	"Stealth Boost 2.0",
	"Stealth Boost 2.1",
	"Stealth Boost 2.2",
	"Stealth Boost 2.3",
	"Stealth Boost 3.1",
	"Stealth Boost 3.2",
	"Stealth Boost 3.3",
	"Stealth Boost 3.4",
	"Stealth Boost 4.1",
	"Stealth Boost 4.2",
	"Stealth Boost 4.3",
	"Stealth Boost 5.0",
	"Stealth Boost 5.1",
	"Stealth Boost 6.0",
];

const g_szAnalysisBoostPrograms = [
	"Analysis Boost 1.0",
	"Analysis Boost 1.1",
	"Analysis Boost 1.2",
	"Analysis Boost 1.3",
	"Analysis Boost 1.4",
	"Analysis Boost 1.5",
	"Analysis Boost 2.0",
	"Analysis Boost 2.1",
	"Analysis Boost 2.2",
	"Analysis Boost 2.3",
	"Analysis Boost 3.1",
	"Analysis Boost 3.2",
	"Analysis Boost 3.3",
	"Analysis Boost 3.4",
	"Analysis Boost 4.1",
	"Analysis Boost 4.2",
	"Analysis Boost 4.3",
	"Analysis Boost 5.0",
	"Analysis Boost 5.1",
	"Analysis Boost 6.0",
];

const g_ProgramNames = [
	g_szAttackPrograms,
	g_szAttackAPrograms,
	g_szAttackPPrograms,
	g_szSlowPrograms,
	g_szVirusPrograms,
	g_szSilencePrograms,
	g_szConfusionPrograms,
	g_szWeakenPrograms,
	g_szShieldPrograms,
	g_szSmokePrograms,
	g_szDecoyPrograms,
	g_szMedicPrograms,
	g_szArmorPrograms,
	g_szHidePrograms,
	g_szDeceivePrograms,
	g_szRelocatePrograms,
	g_szAnalyzePrograms,
	g_szScanPrograms,
	g_szEvaluatePrograms,
	g_szDecryptPrograms,
	g_szReflectPrograms,
	g_szAttackBoostPrograms,
	g_szDefenseBoostPrograms,
	g_szStealthBoostPrograms,
	g_szAnalysisBoostPrograms,
];

function GetProgramClassName(nClass) {
	return g_szProgramClassName[nClass];
}






var Program = function() {
	// Data Members
	this.m_szName = "";
	this.m_nClass = 0;
	this.m_nRating = 0;
	this.m_bLoadByDefault = false;
	this.m_nLoadedRating = 0;
	this.m_nSound = 0;
};

Program.create = function(nClass, nRating) {
	let pProgram = new Program;

	if (nClass === PROGRAM_CLIENT) {
		pProgram.m_szName = "Client Supplied Program";
		pProgram.m_nSound = SOUND_DEFAULTCLIENT;
	} else {
		if (nRating > 20)
			pProgram.m_szName = g_ProgramNames[nClass][19];
		else
			pProgram.m_szName = g_ProgramNames[nClass][nRating-1];
		pProgram.m_nSound = nClass;
	}
	pProgram.m_nClass = nClass;
	pProgram.m_nRating = nRating;

	return pProgram;
}


// Member Functions
Program.prototype.GetLoadTime = function() {
	// If have a high-speed connection, time is 1 turn
	if ( g_pChar.m_pCurrentNode.m_pParentArea.m_pHighSpeedIONode !== null && g_pChar.m_pCurrentNode.m_pParentArea.m_pHighSpeedIONode.m_bActivated )
		return 1;

	// Time is size / (2^(bus size))
	let nRate = (1 << (g_pChar.m_nHardware[HW_HIGH_BW_BUS]));
	let nTime = Math.ceil(this.GetSize() / nRate);
	if (nTime < 1)
		nTime = 1;
	return nTime;
}

Program.prototype.GetSize = function() {
	return GetProgramSize(this.m_nClass, this.m_nRating);
}


// Global functions
function GetSoftwarePrice(nClass, nRating) {
	return g_nProgramComplexity[nClass] * nRating * nRating * 25;
}
function GetSoftwareText(nClass, nRating) {
	let nIndex;
	if (nRating > 20)
		nIndex = 19;
	else
		nIndex = nRating-1;

	return g_ProgramNames[nClass][nIndex] + " (" + g_szProgramClassName[nClass] + " " + nRating + ")";
}
function GetProgramComplexity(nClass) {
	return g_nProgramComplexity[nClass];
}
function GetProgramSize(nClass, nRating) {
	return g_nProgramComplexity[nClass] * nRating;
}



function DoAttackVsIce(pProgram, pIce) {
	let bLessDamage = false;

	// Get the target number
	let iTargetNumber = 10 + (2*g_pChar.m_pSystem.m_nRating + pIce.GetEffectiveRating(RATING_COMBAT)) - (g_pChar.GetEffectiveRating(RATING_ATTACK) + pProgram.m_nLoadedRating);

	if ( pProgram.m_nClass === PROGRAM_ATTACK ) {
		// Modify if ice is hardened/area/etc
		if ( pIce.m_nType === ICE_ATTACK && ( (pIce.m_nSubType&AST_MASK_HARDENED) || (pIce.m_nSubType&AST_MASK_PHASING) ) )
			iTargetNumber += 3;
	} else if ( pProgram.m_nClass === PROGRAM_ATTACK_A ) {
		// Modify if ice is hardened/area/etc
		if (pIce.m_nType === ICE_ATTACK) {
			if (pIce.m_nSubType&AST_MASK_HARDENED) {
				// Area attacks sucks against hardened
				iTargetNumber += 6;
				bLessDamage = true;
			}
			else if (!(pIce.m_nSubType&AST_MASK_PHASING)) {
				// Against normal targets, target number is increased by 2
				iTargetNumber += 2;
			}
		} else {
			// Against normal targets, target number is increased by 2
			iTargetNumber += 2;
		}
	} else if ( pProgram.m_nClass === PROGRAM_ATTACK_P ) {
		// Modify if ice is hardened/area/etc
		if (pIce.m_nType === ICE_ATTACK) {
			if (pIce.m_nSubType&AST_MASK_PHASING) {
				// Piercing sucks against phasing
				iTargetNumber += 6;
				bLessDamage = true;
			} else if (!(pIce.m_nSubType&AST_MASK_HARDENED)) {
				// Against normal targets, target number is reduced by 2, but damage is also reduced // FIXME: it says 2, but does 3
				iTargetNumber -= 3;
				bLessDamage = true;
			}
		} else {
			// Against normal targets, target number is reduced by 2, but damage is also reduced // FIXME: it says 2, but does 3
			iTargetNumber -= 3;
			bLessDamage = true;
		}
	}

	// Roll the die
	let iSuccess = DoDieRoll(iTargetNumber);

	if (iSuccess>0) {
		// We hit. Compute damage
		let iDamage = ComputeDamage(iSuccess);

		// If we are reducing damage, do it
		if (bLessDamage) {
			// Divide damage in half (round up)
			iDamage = Math.ceil(iDamage/2);
		}

		// Play the program sound effect
		MV.PlayGameSound(pProgram.m_nSound);

		// Print out a message saying so
		MV.l_MessageView.AddMessage(pProgram.m_szName+" program does "+(iDamage*5)+"% damage to "+pIce.m_szName+".", BLACK);

		// Draw the damage
		MV.l_NodeView.DrawDamage(pIce);

		// Modify the Ice's health
		pIce.m_nHealth -= iDamage;
		if (pIce.m_nHealth<=0)
			pIce.Crash();
	} else {
		// We missed. Print out a message saying so
		MV.l_MessageView.AddMessage(pProgram.m_szName+" program missed.", BLACK);
	}

	// It this is a tapeworm set it to destroy the file
	if (pIce.m_nType === ICE_TAPEWORM)
		pIce.m_nState = STATE_DESTROYING;
}

function DoRunProgram(pProgram) {
	let iTargetNumber;
	let iSuccess;

	// Process according to what type of program it is
	switch (pProgram.m_nClass) {
		case PROGRAM_ATTACK:
		case PROGRAM_ATTACK_P:
		case PROGRAM_VIRUS:
		case PROGRAM_CONFUSE:
		case PROGRAM_WEAKEN:
		case PROGRAM_DECEIVE:
		case PROGRAM_DECRYPT:
			// Just make sure we have a target ice
			if (g_pChar.m_pTargettedIce === null) {
				MV.l_MessageView.AddMessage(pProgram.m_szName+" cannot run without a target selected.", BLACK);
				Anim.run();
				return;
			}

		// These are area-effect
		case PROGRAM_ATTACK_A:
		case PROGRAM_SLOW:
			// Run the program
			DoRunProgramVsIce(pProgram, g_pChar.m_pTargettedIce);
			break;

		case PROGRAM_RELOCATE:
			// Make sure we have a trace going
			if (g_pChar.m_pTraceIce === null) {
				// No trace active
				MV.l_MessageView.AddMessage(pProgram.m_szName+" cannot run without an active trace.", BLACK);
				Anim.run();
				return;
			} else {
				// Run the program
				DoRunProgramVsIce(pProgram, g_pChar.m_pTraceIce);
			}
			break;

		case PROGRAM_ANALYZE:
			// Just make sure we have a target ice
			if (g_pChar.m_pTargettedIce === null) {
				MV.l_MessageView.AddMessage(pProgram.m_szName+" cannot run without a target selected.", BLACK);
				Anim.run();
				return;
			}

			// Run the program
			if (!DoRunProgramVsIce(pProgram, g_pChar.m_pTargettedIce)) {
				// Analyze failed
				break;
			}

			if (Config.viewice) {
				Anim.run(() => {
					Popup.icedata().then(DoEndPlayerTurn);
				});
				return;
			}
			break;

		case PROGRAM_SHIELD:
			// See if this is the active shield
			if (pProgram === g_pChar.m_pActiveShield) {
				MV.l_MessageView.AddMessage(pProgram.m_szName+" already active.", BLACK);
			} else {
				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				// Set the new program as the default
				g_pChar.m_pActiveShield = pProgram;

				// redraw icons
				MV.l_tProgramList.redraw();

				MV.l_MessageView.AddMessage(pProgram.m_szName+" activated.", BLUE);

				// Show the 'Shield Active' symbol
				MV.UpdateBar(BAR_SHIELD);
				MV.UpdateActiveBar();
			}
			break;

		case PROGRAM_SILENCE:
			// Get the target number
			iTargetNumber = 10 + 3*g_pChar.m_pSystem.m_nRating - (g_pChar.GetEffectiveRating(RATING_STEALTH) + pProgram.m_nLoadedRating);

			// Roll the die
			iSuccess = DoDieRoll(iTargetNumber);

			if (iSuccess>=0) { // Note - only fails on critical failure, but may only last one round
				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				// Success. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program succeeds. Node is silenced.", BLUE);

				// Set the node's silence level (At least 2 turns)
				g_pChar.m_pCurrentNode.m_nActiveSilenceLevel = 2 + (2*iSuccess);
				MV.UpdateNodeIcons();
			} else {
				// We missed. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program failed.", RED);
			}
			break;

		case PROGRAM_SMOKE:
			// Get the target number
			iTargetNumber = 10 + 3*g_pChar.m_pSystem.m_nRating - (g_pChar.GetEffectiveRating(RATING_STEALTH) + pProgram.m_nLoadedRating);

			// Roll the die
			iSuccess = DoDieRoll(iTargetNumber);

			if (iSuccess>=0) { //Note - only fails on critical failure, but may only last one round
				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				// Success. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program succeeds. Node is smoked.", BLUE);

				// Set the node's silence level (At least two turns)
				g_pChar.m_pCurrentNode.m_nActiveSmokeLevel = 2 + (2*iSuccess);
				MV.UpdateNodeIcons();
			} else {
				// We missed. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program failed.", RED);
			}
			break;

		case PROGRAM_DECOY:
			// Get the target number
			iTargetNumber = 8 + (3*g_pChar.m_pSystem.m_nRating) - (g_pChar.GetEffectiveRating(RATING_STEALTH) + pProgram.m_nLoadedRating);

			// Roll the die
			iSuccess = DoDieRoll(iTargetNumber);

			if (iSuccess>0) {
				// Set the number of decoys
				if (iSuccess > MAX_DECOYS)
					iSuccess = MAX_DECOYS;

				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				// Success. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program succeeds. "+iSuccess+" duplicates created.", BLACK);

				// Add the decoys (keep ones already active)
				while (g_pChar.m_nDecoyCount < iSuccess) {
					// Choose a location
					g_pChar.m_ptDecoyLocation[g_pChar.m_nDecoyCount] = g_pChar.m_pCurrentNode.ChooseLocation(DIR_NONE);

					// Draw a decoy
					MV.l_NodeView.DrawDecoy(g_pChar.m_ptDecoyLocation[g_pChar.m_nDecoyCount]);

					// Increment the decoy count
					g_pChar.m_nDecoyCount++;
				}

			} else {
				// We missed. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program failed.", BLUE);
			}
			break;

		case PROGRAM_MEDIC:
			// Medic automatically works, but loses effectiveness
			if (g_pChar.m_nHealthDeck === MAX_HEALTH) {
				MV.l_MessageView.AddMessage(pProgram.m_szName+" failed because you are not damaged.", BLACK);
			} else {
				// Get target number
				iTargetNumber = 8 + (3*g_pChar.m_pSystem.m_nRating) - (pProgram.m_nLoadedRating + g_pChar.GetEffectiveRating(RATING_DEFENSE));

				// Roll the die
				iSuccess = DoDieRoll(iTargetNumber);

				// Did we succeed?
				if (iSuccess>0) {
					// Play the program sound effect
					MV.PlayGameSound(pProgram.m_nSound);

					// Heal 4*success (4..20)
					g_pChar.m_nHealthDeck += iSuccess*4;
					if (g_pChar.m_nHealthDeck > MAX_HEALTH)
						g_pChar.m_nHealthDeck = MAX_HEALTH;

					// Print a message
					MV.l_MessageView.AddMessage(pProgram.m_szName+" restored your deck to "+(100/MAX_HEALTH*g_pChar.m_nHealthDeck)+"% health.", BLACK);

					// Succeeded. Just reduce the rating by 1
					pProgram.m_nLoadedRating--;
				} else if (iSuccess === -1) {
					// Crash on catastrophic failure
					pProgram.m_nLoadedRating = 0;
				} else {
					// Print a message
					MV.l_MessageView.AddMessage(pProgram.m_szName+" failed.", BLACK);
				}

				// Crash the program if necessary
				if (pProgram.m_nLoadedRating === 0) {
					MV.l_MessageView.AddMessage(pProgram.m_szName+" has crashed.", BLACK);
					DoRemoveProgram(pProgram);
				} else {
					// Update the program's rating in the view
					MV.l_tProgramList.redraw();
				}

				MV.UpdateBar(BAR_DECK);
			}
			break;

		case PROGRAM_ARMOR:
			// See if this is the active armor
			if (pProgram === g_pChar.m_pActiveArmor) {
				MV.l_MessageView.AddMessage(pProgram.m_szName+" already active.", BLACK);
			} else {
				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				// set the new program as the default
				g_pChar.m_pActiveArmor = pProgram;

				// redraw icons
				MV.l_tProgramList.redraw();

				MV.l_MessageView.AddMessage(pProgram.m_szName+" activated.", BLUE);

				// Show the 'Armor Active' symbol
				MV.UpdateActiveBar();
			}
			break;

		case PROGRAM_HIDE:
			// See if this is the active hide
			if (pProgram === g_pChar.m_pActiveHide) {
				MV.l_MessageView.AddMessage(pProgram.m_szName+" already active.", BLACK);
			} else {
				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				// set the new program as the default
				g_pChar.m_pActiveHide = pProgram;

				// redraw icons
				MV.l_tProgramList.redraw();

				MV.l_MessageView.AddMessage(pProgram.m_szName+" activated.", BLUE);

				// Show the 'Hide Active' symbol
				MV.UpdateActiveBar();
			}
			break;

		case PROGRAM_SCAN:
			// What type of node is this
			if (g_pChar.m_pCurrentNode.m_nType === NT_DS) {
				// Get the first program to scan
				g_pChar.m_posScanFile = g_pChar.m_pCurrentNode.m_olFileList.find(pFile => pFile.IsValidForScanEval(PROGRAM_SCAN));
				if (!g_pChar.m_posScanFile) {
					// No scannable files
					g_pChar.m_posScanFile = null;
					g_pChar.m_pActiveScan = null;
					MV.l_MessageView.AddMessage("There are no valid targets for the "+pProgram.m_szName+" program in this node.", BLACK);
					MV.UpdateNodeIcons();
				} else {
					// Start a scan
					g_pChar.m_pActiveScan = pProgram;
					g_pChar.m_nCurrentScanMP = 0;

					// Play the program sound effect
					MV.PlayGameSound(pProgram.m_nSound);

					MV.l_MessageView.AddMessage("Scan started.", BLACK);
					MV.UpdateNodeIcons();
				}
				MV.SoftwareListUpdate();
			} else if (g_pChar.m_pCurrentNode.m_nType === NT_IO) {
				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				switch (g_pChar.m_pCurrentNode.m_nSubType) {
					case NST_IO_QUEST_NODE:
						if (g_pChar.m_pCurrentContract.m_nType !== CONT_RUN_PROGRAM) {
							g_pChar.m_pCurrentNode.m_nSpecialImage = NSI_IO_QUEST;
							MV.l_MapView.RedrawWindow();
							MV.l_MessageView.AddMessage("This node controls the "+g_pChar.m_pCurrentContract.GetTargetObjectText()+" you are searching for.", BLACK);
							break;
						}
						// For Run Program contracts, fall through
					case NST_IO_USELESS:
						MV.l_MessageView.AddMessage("This node controls unimportant IO.", BLACK);
						break;
					case NST_IO_ALARM:
						MV.l_MessageView.AddMessage("This node handles system administrator alarm notification.", BLACK);
						g_pChar.m_pCurrentNode.m_nSpecialImage = NSI_IO_ALARM;
						MV.l_MapView.RedrawWindow();
						break;
					case NST_IO_ICE_PORT:
						MV.l_MessageView.AddMessage("This node is the entry point for ICE into the system.", BLACK);
						g_pChar.m_pCurrentNode.m_nSpecialImage = NSI_IO_ICE_PORT;
						MV.l_MapView.RedrawWindow();
						break;
					case NST_IO_MATRIX:
						MV.l_MessageView.AddMessage("This node contains a high-speed connection to cyberspace.", BLACK);
						g_pChar.m_pCurrentNode.m_nSpecialImage = NSI_IO_MATRIX;
						MV.l_MapView.RedrawWindow();
						break;
				}
			} else if (g_pChar.m_pCurrentNode.m_nType === NT_COP) {
				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				switch (g_pChar.m_pCurrentNode.m_nSubType) {
					case NST_COP_NORMAL:
						MV.l_MessageView.AddMessage("This is a standard coprocessor.", BLACK);
						break;
					case NST_COP_SECURITY:
						MV.l_MessageView.AddMessage("This is the area security node.", BLACK);
						g_pChar.m_pCurrentNode.m_nSpecialImage = NSI_COP_SECURITY;
						MV.UpdateNodeAccessButtons(); // knowing this node subtype may change the available options
						MV.l_MapView.RedrawWindow();
						break;
				}
			} else {
				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				MV.l_MessageView.AddMessage("There is nothing in this node to scan.", BLACK);
			}
			break;

		case PROGRAM_EVALUATE:
			// Get the first program to evaluate
			g_pChar.m_posScanFile = g_pChar.m_pCurrentNode.m_olFileList.find(pFile => pFile.IsValidForScanEval(PROGRAM_EVALUATE));
			if (!g_pChar.m_posScanFile) {
				// No scannable files
				g_pChar.m_posScanFile = null;
				MV.l_MessageView.AddMessage("There are no valid targets for the "+pProgram.m_szName+" program in this node.", BLACK);
				g_pChar.m_pActiveScan = null;
				MV.UpdateNodeIcons();
			} else {
				// Start a scan
				g_pChar.m_pActiveScan = pProgram;
				g_pChar.m_nCurrentScanMP = 0;

				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				MV.l_MessageView.AddMessage("Evaluation started.", BLACK);
			}
			MV.SoftwareListUpdate();
			break;

		case PROGRAM_REFLECT:
			// See if this is the active reflect
			if (pProgram === g_pChar.m_pActiveReflect) {
				MV.l_MessageView.AddMessage(pProgram.m_szName+" already active.", BLACK);
			} else {
				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				// set the new program as the default
				g_pChar.m_pActiveReflect = pProgram;

				// redraw icons
				MV.l_tProgramList.redraw();

				MV.l_MessageView.AddMessage(pProgram.m_szName+" activated.", BLUE);

				// Show the 'Reflect Active' symbol
				MV.UpdateActiveBar();
			}
			break;

		case PROGRAM_ATTACK_BOOST:
		case PROGRAM_DEFENSE_BOOST:
		case PROGRAM_STEALTH_BOOST:
		case PROGRAM_ANALYSIS_BOOST:
			// See if this is the active boost
			if (pProgram === g_pChar.m_pActiveBoost) {
				MV.l_MessageView.AddMessage(pProgram.m_szName+" already active.", BLACK);
			} else {
				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				// set the new program as the default
				g_pChar.m_pActiveBoost = pProgram;

				// redraw icons
				MV.l_tProgramList.redraw();

				MV.l_MessageView.AddMessage(pProgram.m_szName+" activated.", BLUE);

				// Show the 'Boost Active' symbol
				MV.UpdateActiveBar();
			}
			break;

		case PROGRAM_CLIENT:
			// Are we in a target node?
			let inTargetNode = false;
			if (g_pChar.m_pCurrentContract.m_nTargetObject === CT_NODE_CPU && g_pChar.m_pCurrentNode.m_nType === NT_CPU) inTargetNode = true;
			if (g_pChar.m_pCurrentContract.m_nTargetObject === CT_NODE_IO && g_pChar.m_pCurrentNode.m_nType === NT_IO && g_pChar.m_pCurrentNode.m_nSubType === NST_IO_QUEST_NODE) inTargetNode = true;
			if (g_pChar.m_pCurrentContract.m_nTargetObject === CT_NODE_DS && g_pChar.m_pCurrentNode.m_nType === NT_DS && g_pChar.m_pCurrentNode.m_nSubType === NST_DS_QUEST_NODE) inTargetNode = true;

			if (inTargetNode) {
				// We are in the correct node.
				// Is the program already running?
				if (g_pChar.m_nClientProgramStatus !== 0) {
					// Program is already running.
					MV.l_MessageView.AddMessage("Client program is already running.", BLUE);
				} else {
					// Start program running.
					g_pChar.m_nClientProgramStatus = 6 + Math.floor(pProgram.m_nRating/2);

					// redraw icons
					MV.l_tProgramList.redraw();

					// Play the program sound effect
					MV.PlayGameSound(pProgram.m_nSound);

					MV.l_MessageView.AddMessage("Client program activated. "+(g_pChar.m_nClientProgramStatus-1)+" seconds until completion.", BLUE);

					// Show the 'Special Active' symbol
					MV.UpdateNodeIcons();
				}
			} else {
				// Show where the correct nodes are
				let olNodes;

				if (g_pChar.m_pCurrentContract.m_nTargetObject === CT_NODE_IO)
					olNodes = g_pChar.m_pSystem.BuildNodeList(NT_IO, true);
				else if (g_pChar.m_pCurrentContract.m_nTargetObject === CT_NODE_DS)
					olNodes = g_pChar.m_pSystem.BuildNodeList(NT_DS, true);
				else // if (g_pChar.m_pCurrentContract.m_nTargetObject === CT_NODE_CPU)
					olNodes = [ g_pChar.m_pSystem.m_pSystemCPU ];

				// Go through the list of nodes, looking for the IO node
				olNodes.forEach(pNode => {
					if (!pNode.m_bActivated) {
						// This node has not been activated. Let the user know
						MV.l_MessageView.AddMessage("Target node "+pNode.m_szName+" located.", BLUE);
					}

					pNode.m_bMapped = true;

					if (pNode.m_nType === NT_IO)
						pNode.m_nSpecialImage = NSI_IO_QUEST;
					else if (pNode.m_nType === NT_DS)
						pNode.m_nSpecialImage = NSI_DS_QUEST;
				});

				MV.l_MapView.RedrawWindow();
			}
	}

	// End the turn
	DoEndPlayerTurn();
}

function DoRunProgramVsIce(pProgram, pIce) {
	let iTargetNumber;
	let iSuccess;
	let iDamage;
	let bLessDamage = false;

	// Process according to program type
	switch (pProgram.m_nClass) {
		//-----------------
		// Attack Programs
		//-----------------
		case PROGRAM_ATTACK:
		case PROGRAM_ATTACK_P:
			DoAttackVsIce(pProgram, pIce);

			// Need to mark all ice as hostile
			MarkIceAsHostile();
			break;

		case PROGRAM_ATTACK_A:
			// Area attack affects everyone in node
			g_pChar.m_olCurrentIceList.slice(0).forEach(pIce => { // work on a copy, since we may remove elements
				DoAttackVsIce(pProgram, pIce);
			});

			// Need to mark all ice as hostile
			MarkIceAsHostile();
			break;

		case PROGRAM_SLOW:
			g_pChar.m_olCurrentIceList.forEach(pIce => {
				// Get the target number
				iTargetNumber = 10 + (2*g_pChar.m_pSystem.m_nRating + pIce.GetEffectiveRating(RATING_COMBAT)) - (g_pChar.GetEffectiveRating(RATING_ATTACK) + pProgram.m_nLoadedRating);

				// Roll the die
				iSuccess = DoDieRoll(iTargetNumber);

				if (iSuccess>0) {
					// Slow lasts for 4 turns per success
					iSuccess *= 4;

					// Play the program sound effect
					MV.PlayGameSound(pProgram.m_nSound);

					// Success. Print out a message saying so
					MV.l_MessageView.AddMessage(pProgram.m_szName+" program succeeds. "+pIce.m_szName+" is slowed for "+iSuccess+" seconds.", BLACK);

					// Add one to the slow level because it is reduced at the end of the turn
					iSuccess++;

					// Modify the Ice's status only if higher
					if (iSuccess > pIce.m_nSlowLevel)
						pIce.m_nSlowLevel = iSuccess;
				} else {
					// We missed. Print out a message saying so
					MV.l_MessageView.AddMessage(pIce.m_szName+" is unaffected by "+pProgram.m_szName+".", BLACK);
				}

				// It this is a tapeworm set it to destroy the file
				if (pIce.m_nType === ICE_TAPEWORM)
					pIce.m_nState = STATE_DESTROYING;
			});

			// Need to mark all ice as hostile
			MarkIceAsHostile();
			break;

		case PROGRAM_VIRUS:
			// Get the target number
			iTargetNumber = 10 + (2*g_pChar.m_pSystem.m_nRating + pIce.GetEffectiveRating(RATING_COMBAT)) - (g_pChar.GetEffectiveRating(RATING_ATTACK) + pProgram.m_nRating);

			// Roll the die
			iSuccess = DoDieRoll(iTargetNumber);

			if (iSuccess>0) {
				// Virus level is success level * 4
				iSuccess *= 4;

				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				// Success. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program succeeds. "+pIce.m_szName+" is infected for "+iSuccess+" seconds.", BLACK);

				// Add one to the virus level because it is reduced at the end of the turn
				iSuccess++;

				// Modify the Ice's status only if higher
				if (iSuccess > pIce.m_nVirusLevel)
					pIce.m_nVirusLevel = iSuccess;
			} else {
				// We missed. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program failed.", BLACK);
			}

			// Make a second roll versus stealth to see if the ice noticed it
			if (!(pIce.m_nState & STATE_MASK_HOSTILE)) {
				iTargetNumber = 10 + (2*g_pChar.m_pSystem.m_nRating + pIce.GetEffectiveRating(RATING_SENSORS)) - (g_pChar.GetEffectiveRating(RATING_STEALTH) + pProgram.m_nLoadedRating);

				// Roll the die
				iSuccess = DoDieRoll(iTargetNumber);

				if (iSuccess>0)
					MV.l_MessageView.AddMessage("The virus attack goes unnoticed.", BLACK);
				else {
					MV.l_MessageView.AddMessage("The virus attack is noticed!", BLACK);

					// It this is a tapeworm set it to destroy the file
					if (pIce.m_nType === ICE_TAPEWORM)
						pIce.m_nState = STATE_DESTROYING;

					// Need to mark all ice as hostile
					MarkIceAsHostile();
				}
			}
			break;

		case PROGRAM_CONFUSE:
			// Get the target number
			iTargetNumber = 10 + (2*g_pChar.m_pSystem.m_nRating + pIce.GetEffectiveRating(RATING_COMBAT)) - (g_pChar.GetEffectiveRating(RATING_ATTACK) + pProgram.m_nLoadedRating);

			// Roll the die
			iSuccess = DoDieRoll(iTargetNumber);

			if (iSuccess>0) {
				// Confusion lasts for 4 turns per success
				iSuccess *= 4;

				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				// Success. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program succeeds. "+pIce.m_szName+" is confused for "+iSuccess+" seconds.", BLACK);

				// Add one to the confusion level because it is reduced at the end of the turn
				iSuccess++;

				// Modify the Ice's status only if higher
				if (iSuccess > pIce.m_nConfusionLevel)
					pIce.m_nConfusionLevel = iSuccess;
			} else {
				// We missed. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program failed.", BLACK);
			}

			// Only mark ice as hostile if other programs were in the node, or the attack failed
			if (g_pChar.m_olCurrentIceList.length > 1 || iSuccess<1) {
				// It this is a tapeworm set it to destroy the file
				if (pIce.m_nType === ICE_TAPEWORM)
					pIce.m_nState = STATE_DESTROYING;

				// Need to mark all ice as hostile
				MarkIceAsHostile();
			}
			break;

		case PROGRAM_WEAKEN:
			// Get the target number
			iTargetNumber = 10 + (2*g_pChar.m_pSystem.m_nRating + pIce.GetEffectiveRating(RATING_COMBAT)) - (g_pChar.GetEffectiveRating(RATING_ATTACK) + pProgram.m_nLoadedRating);

			// Roll the die
			iSuccess = DoDieRoll(iTargetNumber);

			if (iSuccess>0) {
				// Weaken lasts for 4 turns per success
				iSuccess *= 4;

				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				// Success. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program succeeds. "+pIce.m_szName+" is weakened for "+iSuccess+" seconds.", BLACK);

				// Add one to the weaken level because it is reduced at the end of the turn
				iSuccess++;

				// Modify the Ice's status only if higher
				if (iSuccess > pIce.m_nWeakenLevel)
					pIce.m_nWeakenLevel = iSuccess;
			} else {
				// We missed. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program failed.", BLACK);
			}

			// It this is a tapeworm set it to destroy the file
			if (pIce.m_nType === ICE_TAPEWORM)
				pIce.m_nState = STATE_DESTROYING;

			// Need to mark all ice as hostile
			MarkIceAsHostile();
			break;

		//------------------
		// Stealth Programs
		//------------------
		case PROGRAM_HIDE:
			// Special Case: This is an always active program, so if this function is being called,
			// we must be trying to bypass a gateway/guardian with a hide program active,
			// or else a piece of ice is trying to notice us.
			iTargetNumber = 10 + (2*g_pChar.m_pSystem.m_nRating + pIce.GetEffectiveRating(RATING_SENSORS)) - (g_pChar.GetEffectiveRating(RATING_STEALTH) + pProgram.m_nLoadedRating);

			// If decoys are in use, big penalty
			if (g_pChar.m_nDecoyCount>0)
				iTargetNumber += 4;

			iSuccess = DoDieRoll(iTargetNumber);

			if (iSuccess>0) {
				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);
				return true;
			} else {
				return false;
			}
			break;

		case PROGRAM_DECEIVE:
			// If the ICE is hostile, it automatically fails
			if (pIce.m_nState & STATE_MASK_HOSTILE) {
				MV.l_MessageView.AddMessage(pIce.m_szName+" already knows you are hostile. Program "+pProgram.m_szName+" has no effect.", BLUE);
				return false;
			}

			// Get the target number
			iTargetNumber = 10 + (2*g_pChar.m_pSystem.m_nRating + pIce.GetEffectiveRating(RATING_SENSORS)) - (g_pChar.GetEffectiveRating(RATING_STEALTH) + pProgram.m_nLoadedRating);
			// If the user has accessed a passcode file, reduce by 4 (20%)
			if (g_pChar.m_pSystem.m_bPasscodeAccessed)
				iTargetNumber -= 4;

			// Roll the die
			iSuccess = DoDieRoll(iTargetNumber);

			if (iSuccess>0) {
				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				// Success. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program succeeds. "+pIce.m_szName+" is deceived.", BLACK);

				MV.l_NodeView.DrawBypass(pIce);

				// Modify the Ice's status
				pIce.m_bBypassed = true;

				// Set the highest deceived level
				if (pIce.m_nRating > g_pChar.m_nHighestDeceivedIce)
					g_pChar.m_nHighestDeceivedIce = pIce.m_nRating;

				// Now, mark everyone at a lower or same rating as deceived
				g_pChar.m_olCurrentIceList.forEach(pTmpIce => {
					// Only mark if rating is same or higher
					if (pTmpIce.m_nRating <= pIce.m_nRating)
						pTmpIce.m_bBypassed = true;
				});

				return true;
			} else {
				// We missed. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program failed. "+pIce.m_szName+" was not deceived.", BLACK);

				// Trigger an alert - only if the ice is not in the query state. If it is in
				// the query state, it will trigger an alert on its next action.
				if (pIce.HasQueried())
					pIce.m_nState = STATE_QUERIED3;
				else {
					DoSetAlert(pIce, ALERT_YELLOW);
					// It this is a tapeworm set it to destroy the file
					if (g_pChar.m_pSystem.m_nAlert === ALERT_RED && pIce.m_nType === ICE_TAPEWORM)
						pIce.m_nState = STATE_DESTROYING;
				}
			}
			break;

		case PROGRAM_RELOCATE:
			// Note - At this point, should have already checked to see
			//        that a trace is actually occurring.

			// Get the target number
			iTargetNumber = 10 + (2*g_pChar.m_pSystem.m_nRating + pIce.GetEffectiveRating(RATING_COMBAT)) - (g_pChar.GetEffectiveRating(RATING_STEALTH) + pProgram.m_nLoadedRating);

			// Roll the die
			iSuccess = DoDieRoll(iTargetNumber);

			if (iSuccess>0) {
				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				// Success. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program succeeds.", BLACK);

				// Remove the trace
				DoClearTrace();

				return true;
			} else {
				// We missed. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program failed.", BLACK);
			}
			break;

		//-------------------
		// Analysis Programs
		//-------------------
		case PROGRAM_ANALYZE:
			// Get the target number (low for analyze)
			iTargetNumber = 8 + (2*g_pChar.m_pSystem.m_nRating + pIce.GetEffectiveRating(RATING_NORMAL)) - (g_pChar.GetEffectiveRating(RATING_ANALYSIS) + pProgram.m_nLoadedRating);

			// Roll the die
			iSuccess = DoDieRoll(iTargetNumber);

			if (iSuccess > pIce.m_nAnalyzed) {
				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				// Success. Print out a message saying so
				MV.l_MessageView.AddMessage(pIce.m_szName+" analyzed ("+(iSuccess*20)+"%)", BLACK);

				pIce.m_nAnalyzed = iSuccess;

				return true;
			} else {
				// We missed. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program failed.", BLACK);

				return false;
			}
			break;

		case PROGRAM_DECRYPT:
			// Make sure this is a tapeworm (should have already been done)
			if (pIce.m_nType !== ICE_TAPEWORM) {
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program only works against tapeworms.", BLACK);
				return false;
			}

			// Get the target number - Decrypt has a base 60% chance of working.
			//   Lower target number so player will want to use this program over deceive.
			// NOPE, same as deceive. But better, tough: grants more access, and if it fails, the worm may not destroy the file
			iTargetNumber = 10 + (2*g_pChar.m_pSystem.m_nRating + pIce.GetEffectiveRating(RATING_NORMAL)) - (g_pChar.GetEffectiveRating(RATING_ANALYSIS) + pProgram.m_nLoadedRating);
			// If the user has accessed a passcode file, reduce by 2 (10%)
			if (g_pChar.m_pSystem.m_bPasscodeAccessed)
				iTargetNumber -= 2;

			// Roll the die
			iSuccess = DoDieRoll(iTargetNumber);

			if (iSuccess>0) {
				// Play the program sound effect
				MV.PlayGameSound(pProgram.m_nSound);

				// Success. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program succeeds. "+pIce.m_szName+" decrypted.", BLACK);

				pIce.Crash();

				return true;
			} else {
				// We missed. Print out a message saying so
				MV.l_MessageView.AddMessage(pProgram.m_szName+" program failed.", BLACK);

				// Make a second roll versus stealth to see if the ice noticed it
				iTargetNumber = 8 + (2*g_pChar.m_pSystem.m_nRating + pIce.GetEffectiveRating(RATING_SENSORS)) - (g_pChar.GetEffectiveRating(RATING_STEALTH) + pProgram.m_nLoadedRating);

				// Roll the die
				iSuccess = DoDieRoll(iTargetNumber);

				if (iSuccess<=0) {
					MV.l_MessageView.AddMessage(pIce.m_szName+" noticed the decrypt attempt!", RED);

					// Need to mark all ice as hostile
					MarkIceAsHostile();
					pIce.m_nState = STATE_DESTROYING;
				}

				return false;
			}
			break;

		//---------------------------------------------
		// These do not target ice, and so are illegal
		//---------------------------------------------
		//case PROGRAM_SILENCE:
		//case PROGRAM_SHIELD:
		//case PROGRAM_SMOKE:
		//case PROGRAM_DECOY:
		//case PROGRAM_MEDIC:
		//case PROGRAM_ARMOR:
		//case PROGRAM_SCAN:
		//case PROGRAM_EVALUATE:
	}

	// Done
	return false;
}




Program.prototype.Save = function(Buffer) {
	Buffer.addString(this.m_szName);
	Buffer.addInteger(this.m_nClass);
	Buffer.addInteger(this.m_nRating);
	Buffer.addInteger(this.m_bLoadByDefault);
	Buffer.addInteger(this.m_nLoadedRating);
	Buffer.addInteger(this.m_nSound);
}
Program.Load = function(Buffer, version) {
	let pProgram = new Program;

	pProgram.m_szName = Buffer.getString();
	pProgram.m_nClass = Buffer.getInteger();
	pProgram.m_nRating = Buffer.getInteger();
	pProgram.m_bLoadByDefault = Buffer.getInteger();
	pProgram.m_nLoadedRating = Buffer.getInteger();
	if (version < 1000)
		pProgram.m_nSound = this.m_nClass;
	else
		pProgram.m_nSound = Buffer.getInteger();

	return pProgram;
}

