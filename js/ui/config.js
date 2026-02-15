"use strict";

// config.js


var Config = {};


{
	//            property     savename  range  default
	addConfigBool("mute",       "Mute",          true);
	addConfigInt( "volume",     "Vol",  [0,100], 20);
	addConfigInt( "difficulty", "Diff", [0,1],    0);
	addConfigBool("viewice",    "VIce",          true); // show popup when analyzing an ICE
	addConfigBool("warnclose",  "WCl",           true); // show warning when closing the game

	////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

	let Callbacks = {};

	Config.onchange = function(propName, cb) {
		Callbacks[propName] = cb;
	}

	function addConfigBool(propName, cfgName, def) {
		cfgName = "DeckerCfg" + cfgName;
		let value = localStorage.getItem(cfgName);
		if (value === null) value = def;
		else value = (value !== "");

		Object.defineProperty(Config, propName, {
			get: function() {
				return value;
			},
			set: function(val) {
				value = !!val;
				localStorage.setItem(cfgName, value ? "1" : "");
				if (Callbacks[propName]) Callbacks[propName](value);
			},
		});
	}

	function addConfigInt(propName, cfgName, [min,max], def) {
		cfgName = "DeckerCfg" + cfgName;
		let value = localStorage.getItem(cfgName);
		if (value === null) value = def;
		else {
			value = +value;
			if ( Number.isNaN(value) ) value = def;
			if (value < min) value = min;
			if (value > max) value = max;
		}

		Object.defineProperty(Config, propName, {
			get: function() {
				return value;
			},
			set: function(val) {
				value = +val;
				if ( Number.isNaN(value) ) value = def;
				if (value < min) value = min;
				if (value > max) value = max;
				localStorage.setItem(cfgName, value);
				if (Callbacks[propName]) Callbacks[propName](value);
			},
		});
	}
}

