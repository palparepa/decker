"use strict";

// popup_blocker.js


var Anim = {};

{
	let obj = document.createElement("div");
	Popup.create("blocker", obj, true);



	let running = false;
	let queue = [];

	Anim.add = function(func, ...params) {
		if (running) {
			console.warn("ANIM.ADD WHILE RUNNING");
			(func.bind(...params))();
		} else {
			queue.push( func.bind(...params) );
		}
	}

	Anim.wait = function(ms) {
		if (running)
			console.warn("ANIM.WAIT WHILE RUNNING: "+ms+"ms");
		else
			queue.push(ms);
	}

	Anim.clear = function() {
		queue = [];
	}

	Anim.run = function(cb,why) {
		if (why !== undefined) console.info(why);
		if (cb) Anim.add(cb);
		if (running && cb === undefined) {
			console.warn("ANIM.RUN WHILE RUNNING");
			return;
		}
		running = true;

		while (queue.length) {
			let task = queue.shift();
			if (typeof task === "function")
				task();
			else {
				Popup.blocker();
				setTimeout(() => {
					Popup.close();
					Anim.run(null);
				}, task);
				return;
			}
		}

		if (!queue.length)
			running = false;
	};
}

