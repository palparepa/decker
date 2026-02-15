"use strict";

// popup_saveslots.js

{
	let [obj,h2,slots,btnClose] = HTMLbuilder(
		["div", true, [
			["h2", true, {textContent:"Save Slots"}],
			["div", [
				["div", true, {className:"flexH",style:{width:"850px",justifyContent:"space-between",marginBottom:".5em"}}, [
					["button", {style:{width:"200px",height:"200px"}}],
					["button", {style:{width:"200px",height:"200px"}}],
					["button", {style:{width:"200px",height:"200px"}}],
					["button", {style:{width:"200px",height:"200px"}}],
				]],
				["div", {className:"btnGroup"}, [
					["button", true, {textContent:"Cancel"}],
				]],
			]],
		]],
	);

	Popup.onclick( slots.children[0], clickedOn.bind(null,1) );
	Popup.onclick( slots.children[1], clickedOn.bind(null,2) );
	Popup.onclick( slots.children[2], clickedOn.bind(null,3) );
	Popup.onclick( slots.children[3], clickedOn.bind(null,4) );
	Popup.onclick( btnClose, close );

	Popup.create("saveslots", obj).onInit(initFunc).onKey({"Escape":close});


	let saving;
	let empties = [];

	function initFunc(save=false) {
		saving = !!save;
		if (saving)
			h2.textContent = "Save Game";
		else
			h2.textContent = "Load Game";

		for (let i=1; i<=4; i++) {
			let slot = slots.children[i-1];
			let data = GameFile.slotData(i);

			if (data === null) {
				slot.innerHTML = "<span style='color:#666'>&mdash; Empty &mdash;</span>";
				slot.disabled = saving ? false : true;
				empties[i] = true;
			} else if (data === false) {
				slot.innerHTML = "<span style='color:red'>&mdash; Bad Data &mdash;</span>";
				slot.disabled = saving ? false : true;
				empties[i] = true;
			} else {
				let html = "";
				html += "<div style='display:inline-block;width:24px;height:24px;background-image:url(img/avatars.png);background-position-x:"+(-24*data.avatar)+"px'></div>";
				html += "<br><b>"+escapeHTML(data.name)+"</b>";
				html += "<br>"+(data.ironman ? "(Ironman)" : "");
				html += "<br>";
				html += "<br>"+escapeHTML(data.reputation);
				html += "<br>"+data.money+" credits";
				html += "<br>"+data.date;
				slot.innerHTML = "<div>" + html + "</div>";

				slot.disabled = false;
				empties[i] = false;
			}
		}
	}

	function clickedOn(nSlot) {
		if (saving) {
			if (empties[nSlot]) {
				GameFile.Save(nSlot);
				Popup.close();
				Popup.alert("The game has been saved.");
			} else {
				Popup.confirm("Overwrite save, are you sure?").onYes(() => {
					GameFile.Save(nSlot);
					Popup.close();
					Popup.alert("The game has been saved.");
				});
			}
		} else {
			if (empties[nSlot]) return;
			GameFile.Load(nSlot);
		}
	}

	function close() {
		Popup.close();
	}

}

