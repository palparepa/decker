"use strict";

// globals.js


// Note on this function:
// It returns the success level of running a program.
// -1 = Catastrophic failure
// 0 = Failure
// 1+ = Success level
function DoDieRoll(iTargetNumber) {

	// Clamp off the target value
	if (iTargetNumber > 20) iTargetNumber = 20;
	//else if (iTargetNumber < 2) iTargetNumber = 2;

	// Roll the die
	let iRoll = Rand(1,20);

	// Check for critical failure
	if (iRoll === 1)
		return -1;

	// Calculate the success level and return it
	let iDiff = iRoll - iTargetNumber;
	if (iDiff < 0)
		return 0; // Failure

	// FSO Changing the way success is calculated
	//if (iDiff <= 1)
	//	return 1;
	//else if (iDiff <= 4)
	//	return 2;
	//else if (iDiff <= 8)
	//	return 3;
	//else if (iDiff <= 13)
	//	return 4;
	//else // iDiff <= 19
	//	return 5;
	let iSuccess = Math.floor( (iDiff+4) / 4 );
	if (iSuccess > 5)
		iSuccess = 5;

	return iSuccess;
}


function GetConditionModifier(nCondition) {
	//if (nCondition<=4)
	//	return -6;
	//else if (nCondition<=7)
	//	return -4;
	//else if (nCondition<=9)
	//	return -2;
	//else
	//	return 0;
	return Math.floor( (nCondition - MAX_HEALTH) / 4 );
}


function CalcRepPointsForNextLevel(nCurrentLevel) {
	let x = (nCurrentLevel+1);
	x = REP_LEVEL_FACTOR * x * (x+1);
	return Math.floor(x/2);
}


function GetDays(nMonth, nYear) {
	let nDays = g_nDaysPerMonth[nMonth];

	// Check for leap year
	if (nMonth === 1 && (nYear%4)===0)
		nDays++;
	return nDays;
}


function ComputeDamage(iSuccess) {
	// Original: Damage = success (too low)
	// Now: Damage = success squared (too high)
	return (iSuccess * iSuccess);
}

