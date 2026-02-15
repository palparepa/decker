"use strict";

// popup_newgame.js

{
	let [obj,avatarImg,ironHelp] = HTMLbuilder(
		["div", true, [
			["h2", {textContent:"New Character"}],
			["div", [
				["fieldset", [
					["legend", {textContent:"Character Information"}],
					["div", {textContent:"Character Name:"}],
					["input", {maxLength:CHARNAME_MAXSIZE,style:{width:"100%",marginBottom:"1em"}}],
					["div", {className:"flexH"}, [
						["span", {style:{textAlign:"center"}}, [
							["div", {textContent:"Character Image:"}],
							["div", true, {style:{width:"24px",height:"24px",margin:"1em auto",backgroundImage:"url(img/avatars.png)"}}],
							["button", {style:{width:"24px",height:"24px",margin:"2px"},textContent:"◀"}],
							["button", {style:{width:"24px",height:"24px",margin:"2px"},textContent:"▶"}],
						]],
						["span", {style:{width:"50px"}}],
						["div", {className:"flexV"}, [
							["div", {textContent:"Starting Bonus:"}],
							["label", [
								["input", {name:"initial_bonus",type:"radio"}],
								["span", {textContent:"None (Tough Guy)"}],
							]],
							["label", [
								["input", {name:"initial_bonus",type:"radio"}],
								["span", {textContent:"Skills"}],
							]],
							["label", [
								["input", {name:"initial_bonus",type:"radio"}],
								["span", {textContent:"Hardware"}],
							]],
							["label", [
								["input", {name:"initial_bonus",type:"radio"}],
								["span", {textContent:"Software"}],
							]],
							["label", [
								["input", {name:"initial_bonus",type:"radio"}],
								["span", {textContent:"Money"}],
							]],
						]],
					]],
				]],
				["fieldset", {style:{textAlign:"left"}}, [
					["legend", {textContent:"Game Options"}],
					["div", [
						["label", [
							["input", {type:"checkbox"}],
							["span", {textContent:"Ironman Mode "}],
						]],
						["span", true, {textContent:"(?)",style:{color:"blue",cursor:"help"}}],
					]],
					["div", [
						["label", [
							["input", {type:"checkbox"}],
							["span", {textContent:"Tooltips"}],
						]],
					]],
				]],
				["div", {className:"btnGroup"}, [
					["button", {textContent:"OK"}],
					["button", {textContent:"Cancel"}],
				]],
			]],
		]],
	);


	ironHelp.onclick = () => {
		Popup.alert("Ironmen don't need to save in the matrix.");
	}

	let inputs = [...obj.getElementsByTagName("input")];
	let buttons = [...obj.getElementsByTagName("button")];

	Popup.onclick( buttons[0], avatar_prev );
	Popup.onclick( buttons[1], avatar_next );
	Popup.onclick( buttons[2], ok );
	Popup.onclick( buttons[3], close );

	Popup.create("newgame", obj).onInit(initFunc).onKey({"Escape":close});

	let avatar_number = 0;

	function initFunc() {
		inputs[0].value = "Hacker X";
		inputs[0].focus();
		inputs[0].select();
		inputs[1].checked = true;
		inputs[2].checked = false;
		inputs[3].checked = false;
		inputs[4].checked = false;
		inputs[5].checked = false;
		inputs[6].checked = false;
		inputs[7].checked = false;
		avatar_number = 1;
		avatar_prev();
	}

	function avatar_prev() {
		avatar_number--;
		if (avatar_number < 0) avatar_number += MAX_AVATAR;
		avatarImg.style.backgroundPositionX = (-avatar_number*24)+"px";
	}
	function avatar_next() {
		avatar_number++;
		if (avatar_number >= MAX_AVATAR) avatar_number -= MAX_AVATAR;
		avatarImg.style.backgroundPositionX = (-avatar_number*24)+"px";
	}

	function close() { Popup.close(); }
	function ok() {
		let charname = inputs[0].value.trim();
		if (charname === "") {
			Popup.alert("Please enter a name.").then( () => inputs[0].focus() );
			return;
		}

		let bonus = 0;
		if (inputs[1].checked) bonus = BONUS_NONE;
		if (inputs[2].checked) bonus = BONUS_SKILLS;
		if (inputs[3].checked) bonus = BONUS_HARDWARE;
		if (inputs[4].checked) bonus = BONUS_SOFTWARE;
		if (inputs[5].checked) bonus = BONUS_MONEY;
		var R = {
			name : charname,
			avatar : avatar_number,
			bonus : bonus,
			ironman : inputs[6].checked,
			tooltips : inputs[7].checked,
		};
		Popup.close(R);
	}

}

