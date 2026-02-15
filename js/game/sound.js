"use strict";

// sound.js


// Sound directory
const g_szSoundDirectory = "snd";

// Sound file extension
const g_szSoundExtension = ".ogg";


const SOUND_DEFAULTATTACK			= 0;
const SOUND_DEFAULTAREAATTACK		= 1;
const SOUND_DEFAULTPIERCINGATTACK	= 2;
const SOUND_DEFAULTSLOW				= 3;
const SOUND_DEFAULTVIRUS			= 4;
const SOUND_DEFAULTSILENCE			= 5;
const SOUND_DEFAULTCONFUSE			= 6;
const SOUND_DEFAULTWEAKEN			= 7;
const SOUND_DEFAULTSHIELD			= 8;
const SOUND_DEFAULTSMOKE			= 9;
const SOUND_DEFAULTDECOY			= 10;
const SOUND_DEFAULTMEDIC			= 11;
const SOUND_DEFAULTARMOR			= 12;
const SOUND_DEFAULTHIDE				= 13;
const SOUND_DEFAULTDECEIVE			= 14;
const SOUND_DEFAULTRELOCATE			= 15;
const SOUND_DEFAULTANALYZE			= 16;
const SOUND_DEFAULTSCAN				= 17;
const SOUND_DEFAULTEVALUATE			= 18;
const SOUND_DEFAULTDECRYPT			= 19;
const SOUND_DEFAULTREFLECT			= 20;
const SOUND_DEFAULTATTACKBOOST		= 21;
const SOUND_DEFAULTDEFENSEBOOST		= 22;
const SOUND_DEFAULTSTEALTHBOOST		= 23;
const SOUND_DEFAULTANALYSISBOOST	= 24;
const SOUND_DOWNLOADFILE			= 25;
const SOUND_EDITFILE				= 26;
const SOUND_ERASEFILE				= 27;
const SOUND_CRASHSYSTEM				= 28;
const SOUND_USEIO					= 29;
const SOUND_GETMAP					= 30;
const SOUND_CREATEBACKDOOR			= 31;
const SOUND_CANCELALERT				= 32;
const SOUND_ENTERPORTAL				= 33;
const SOUND_CANCELTRACE				= 34;
const SOUND_CANCELSHUTDOWN			= 35;
const SOUND_MOVE					= 36;
const SOUND_UNLOADPROGRAM			= 37;
const SOUND_ENTERMATRIX				= 38;
const SOUND_DUMPDISCONNECT			= 39;
const SOUND_DUMPDECKDAMAGE			= 40;
const SOUND_DUMPUNCONSCIOUS			= 41;
const SOUND_DUMPDEATH				= 42;
const SOUND_DUMPTRACE				= 43;
const SOUND_DUMPSYSCRASH			= 44;
const SOUND_DUMPSYSOFFLINE			= 45;
const SOUND_QUERIED					= 46;
const SOUND_ATTACKED				= 47;
const SOUND_YELLOWALERT				= 48;
const SOUND_REDALERT				= 49;
const SOUND_SHUTDOWN_COMMENCE		= 50;
const SOUND_TRACESTART				= 51;
const SOUND_ICECRASH				= 52;
const SOUND_DOWNLOADCOMPLETE		= 53;
const SOUND_EDITCOMPLETE			= 54;
const SOUND_ICEENTERNODE			= 55;
const SOUND_ICELEAVENODE			= 56;
const SOUND_PROGRAMLOADED			= 57;
const SOUND_SCANCOMPLETE			= 58;
const SOUND_EVALCOMPLETE			= 59;
const SOUND_FILEDESTROYED			= 60;
const SOUND_CUSTOM1					= 61;
const SOUND_CUSTOM2					= 62;
const SOUND_CUSTOM3					= 63;
const SOUND_CUSTOM4					= 64;
const SOUND_CUSTOM5					= 65;
const SOUND_CUSTOM6					= 66;
const SOUND_CUSTOM7					= 67;
const SOUND_CUSTOM8					= 68;
const SOUND_CUSTOM9					= 69;
const SOUND_CUSTOM10				= 70;
const SOUND_CUSTOM11				= 71;
const SOUND_CUSTOM12				= 72;
const SOUND_CUSTOM13				= 73;
const SOUND_CUSTOM14				= 74;
const SOUND_CUSTOM15				= 75;
const SOUND_CUSTOM16				= 76;
const SOUND_CUSTOM17				= 77;
const SOUND_CUSTOM18				= 78;
const SOUND_CUSTOM19				= 79;
const SOUND_CUSTOM20				= 80;
const SOUND_DEFAULTCLIENT			= 81;
const SOUND_STOPROGRAM				= 82;


var g_szSoundKey = [
	"Pulse3",					// SOUND_DEFAULTATTACK
	"9mmPistol",				// SOUND_DEFAULTAREAATTACK
	"44Magnum",					// SOUND_DEFAULTPIERCINGATTACK
	"Misc1",					// SOUND_DEFAULTSLOW
	"Misc1",					// SOUND_DEFAULTVIRUS
	"Silence",					// SOUND_DEFAULTSILENCE
	"Misc1",					// SOUND_DEFAULTCONFUSE
	"Misc1",					// SOUND_DEFAULTWEAKEN
	"Misc3",					// SOUND_DEFAULTSHIELD
	"Smoke",					// SOUND_DEFAULTSMOKE
	"Pulse2",					// SOUND_DEFAULTDECOY
	"Misc2",					// SOUND_DEFAULTMEDIC
	"Spike",					// SOUND_DEFAULTARMOR
	"Hide",						// SOUND_DEFAULTHIDE
	"Deceive",					// SOUND_DEFAULTDECEIVE
	"Relocate",					// SOUND_DEFAULTRELOCATE
	"Analyze",					// SOUND_DEFAULTANALYZE
	"Scan",						// SOUND_DEFAULTSCAN
	"Scan",						// SOUND_DEFAULTEVALUATE
	"Decrypt",					// SOUND_DEFAULTDECRYPT
	"Reflect",					// SOUND_DEFAULTREFLECT
	"Boost",					// SOUND_DEFAULTATTACKBOOST
	"Boost",					// SOUND_DEFAULTDEFENSEBOOST
	"Boost",					// SOUND_DEFAULTSTEALTHBOOST
	"Boost",					// SOUND_DEFAULTANALYSISBOOST
	"StartDownload",			// SOUND_DOWNLOADFILE
	"Edit",						// SOUND_EDITFILE
	"Erase",					// SOUND_ERASEFILE
	"Crash",					// SOUND_CRASHSYSTEM
	"IO",						// SOUND_USEIO
	"Map",						// SOUND_GETMAP
	"Backdoor",					// SOUND_CREATEBACKDOOR
	"CancelAlert",				// SOUND_CANCELALERT
	"Portal",					// SOUND_ENTERPORTAL
	"CancelAlert",				// SOUND_CANCELTRACE
	"CancelAlert",				// SOUND_CANCELSHUTDOWN
	"Move",						// SOUND_MOVE
	"Flush",					// SOUND_UNLOADPROGRAM
	"Dialup",					// SOUND_ENTERMATRIX
	"EndOfLine",				// SOUND_DUMPDISCONNECT
	"EndOfLine",				// SOUND_DUMPDECKDAMAGE
	"EndOfLine",				// SOUND_DUMPUNCONSCIOUS
	"EndOfLine",				// SOUND_DUMPDEATH
	"EndOfLine",				// SOUND_DUMPTRACE
	"EndOfLine",				// SOUND_DUMPSYSCRASH
	"EndOfLine",				// SOUND_DUMPSYSOFFLINE
	"ICEQuery",					// SOUND_QUERIED
	"Pulse1",					// SOUND_ATTACKED
	"YellowAlert",				// SOUND_YELLOWALERT
	"RedAlert",					// SOUND_REDALERT
	"RedAlert",					// SOUND_SHUTDOWN_COMMENCE
	"Ping",						// SOUND_TRACESTART
	"Error",					// SOUND_ICECRASH
	"Download-EditComplete",	// SOUND_DOWNLOADCOMPLETE
	"Download-EditComplete",	// SOUND_EDITCOMPLETE
	"ICEEnter",					// SOUND_ICEENTERNODE
	"ICELeave",					// SOUND_ICELEAVENODE
	"LoadComplete",				// SOUND_PROGRAMLOADED
	"ScanDone",					// SOUND_SCANCOMPLETE
	"ScanDone",					// SOUND_EVALCOMPLETE
	"Tapeworm",					// SOUND_FILEDESTROYED
	"Pulse1",					// SOUND_CUSTOM1
	"Pulse2",					// SOUND_CUSTOM2
	"Pulse3",					// SOUND_CUSTOM3
	"9mmPistol",				// SOUND_CUSTOM4
	"44Magnum",					// SOUND_CUSTOM5
	"",							// SOUND_CUSTOM6
	"",							// SOUND_CUSTOM7
	"",							// SOUND_CUSTOM8
	"",							// SOUND_CUSTOM9
	"",							// SOUND_CUSTOM10
	"",							// SOUND_CUSTOM11
	"",							// SOUND_CUSTOM12
	"",							// SOUND_CUSTOM13
	"",							// SOUND_CUSTOM14
	"",							// SOUND_CUSTOM15
	"",							// SOUND_CUSTOM16
	"",							// SOUND_CUSTOM17
	"",							// SOUND_CUSTOM18
	"",							// SOUND_CUSTOM19
	"",							// SOUND_CUSTOM20
	"Misc4",					// SOUND_DEFAULTCLIENT
	"CancelAlert",				// SOUND_STOPROGRAM
];


var preloadedSounds = { }; // filename => true. Exists only if it loaded ok


function HasGameSound(nSound) {
	// Check for valid sound effect
	return !( nSound < 0 || nSound >= g_szSoundKey.length || g_szSoundKey[nSound] === "" );
}
function PlayGameSound(nSound) {
	// Check for sound off
	if (Config.mute) return;

	// Check for valid sound effect
	if ( nSound < 0 || nSound >= g_szSoundKey.length || g_szSoundKey[nSound] === "" )
		return;

	// Check if sound has loaded properly
	if ( !preloadedSounds[g_szSoundKey[nSound]] ) return;

	let szSound = g_szSoundDirectory + "/" + g_szSoundKey[nSound] + g_szSoundExtension;
	let audio = new Audio(szSound);
	audio.volume = Config.volume / 100;

	// Play the sound file
	audio.play();
}


// Preload sounds
g_szSoundKey.forEach((val,i) => {
	if ( val !== "" && preloadedSounds[g_szSoundKey[i]] === undefined ) {
		preloadedSounds[g_szSoundKey[i]] = false;

		let szSound = g_szSoundDirectory + "/" + val + g_szSoundExtension;
		let audio = new Audio(szSound);
		audio.oncanplay = () => preloadedSounds[val] = audio;
	}
});

