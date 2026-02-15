"use strict";

// popup_icedata.js

{
	let [obj,img,txt1,txt2,txt3,txt4,txt5,txt6,btnClose] = HTMLbuilder(
		["div", true, {id:"popup_icedata"}, [
			["h2", {textContent:"ICE Data"}],
			["div", [
				["div", {style:{display:"grid",gridTemplateColumns:"auto 1fr",gridGap:"10px 2em",alignItems:"top",marginBottom:"4em",width:"400px"}}, [
					["div", true, {style:{width:"24px",height:"24px",backgroundImage:"url(img/ice.png)"}}],
					["div"],
					["div", {textContent:"Name:"}],
					["div", true],
					["div", {textContent:"Type:"}],
					["div", true],
					["div", {textContent:"Rating:"}],
					["div", true],
					["div", {textContent:"Status:"}],
					["div", true],
					["div", {textContent:"Analysis:"}],
					["div", true],
					["div", {textContent:"Notes:"}],
					["div", true, {style:{whiteSpace:"pre-wrap"}}],
				]],
				["div", {className:"btnGroup"}, [
					["button", true, {textContent:"OK"}],
				]],
			]],
		]],
	);

	Popup.onclick( btnClose, close );

	Popup.create("icedata", obj).onInit(initFunc).onKey({"Escape":close});


	function initFunc() {
		let pIce = g_pChar.m_pTargettedIce;

		let damage = (MAX_HEALTH - pIce.m_nHealth) * HEALTH_INCREMENT;

		let name = pIce.m_szName;
		let type = pIce.GetTypeString();
		let rating = pIce.m_nAnalyzed ? pIce.m_nRating : "?";
		let status = damage+"% damaged";
		if (pIce.m_nSlowLevel) status += "\nSlowed";
		if (pIce.m_nConfusionLevel) status += "\nConfused";
		if (pIce.m_nWeakenLevel) status += "\nWeakened";
		if (pIce.m_nVirusLevel) status += "\nInfected";
		let analysis = pIce.m_nAnalyzed ? (pIce.m_nAnalyzed*20 + "% complete") : "None";
		let notes = pIce.GetNotes();

		let image = g_pChar.m_pTargettedIce.m_nImage;

		let x = (image % ICE_PER_ROW);
		let y = (image-x) / ICE_PER_ROW;
		img.style.backgroundPositionX = -x*24+"px";
		img.style.backgroundPositionY = -y*24+"px";

		txt1.textContent = name;
		txt2.textContent = type;
		txt3.textContent = rating;
		txt4.textContent = status;
		txt5.textContent = analysis;
		txt6.textContent = notes;

		btnClose.focus();
	}

	function close() {
		Popup.close();
	}

}

