"use strict";

// popup_transfer.js

{
	let [obj,tList,curLoad,aftLoad,btnOk,btnClose,loadLgt,loadAvg,loadHvy] = HTMLbuilder(
		["div", true, [
			["h2", {textContent:"Select program to load"}],
			["div", [
				["div", true, {className:"tableList"}],
				["div", {className:"flexH",style:{justifyContent:"space-between"}}, [
					["div", {style:{display:"grid",gridTemplateRows:"auto auto auto",gridTemplateColumns:"auto auto .5fr .5fr auto auto",gridGap:"5px .5em",alignItems:"end",gridAutoFlow:"column",width:"100%",marginTop:".5em"}}, [
						["div", {textContent:"Current Load:"}],
						["div", {textContent:"After Transfer:"}],
						["div"],
						["div", true],
						["div", true],
						["div"],

						["button", true, {textContent:"OK",style:{justifySelf:"end",gridRow:"span 3"}}],
						["button", true, {textContent:"Cancel",style:{justifySelf:"start",gridRow:"span 3"}}],

						["div", {textContent:"Light:"}],
						["div", {textContent:"Average:"}],
						["div", {textContent:"Heavy:"}],

						["div", true, {style:{textAlign:"right"}}],
						["div", true, {style:{textAlign:"right"}}],
						["div", true, {style:{textAlign:"right"}}],
					]],
				]],
			]],
		]],
	);


	tList = new tableList( tList, 250, "transferlist" );
	tList.onClick = onClick;
	tList.onDblClick = download;
	tList.setColumns([
		[ "Name",   pProgram => pProgram.m_szName ],
		[ "Class",  pProgram => GetProgramClassName(pProgram.m_nClass) ],
		[ "Rating", pProgram => pProgram.m_nRating ],
		[ "Size",   pProgram => pProgram.GetSize() + " MP" ],
		[ "Time",   pProgram => pProgram.GetLoadTime() ],
	]);

	Popup.onclick( btnOk, download );
	Popup.onclick( btnClose, close );

	Popup.create("transfer", obj).onInit(initFunc).onKey({"Escape":close, "Enter":download_Enter}).onKey(tList.keyBindings());

	let l_nLightLoad, l_nHeavyLoad, l_nMaxLoad;


	function onClick(p) {
		if (p) {
			btnOk.disabled = false;
			btnOk.focus();
			aftLoad.textContent = GetLoadText(g_pChar.m_nCurrentLoad + p.GetSize());
		} else {
			btnOk.disabled = true;
			aftLoad.textContent = "";
		}
	}
	function initFunc() {
		// Get the load ratings
		[l_nLightLoad, l_nHeavyLoad, l_nMaxLoad] = g_pChar.GetLoadRatings();
		loadLgt.textContent = "0 - "+(l_nLightLoad-1)+" MP";
		loadAvg.textContent = l_nLightLoad+" - "+l_nHeavyLoad+" MP";
		loadHvy.textContent = (l_nHeavyLoad+1)+" - "+l_nMaxLoad+" MP";

		curLoad.textContent = GetLoadText(g_pChar.m_nCurrentLoad);


		// set up the program list. Only those not fully loaded
		tList.clear();
		tList.setContents( g_pChar.m_olSoftware.filter(p => p.m_nLoadedRating !== p.m_nRating) );

		btnOk.disabled = true;
		aftLoad.textContent = "";
	}

	function GetLoadText(nLoad) {
		let szStr = nLoad;
		if (nLoad < l_nLightLoad)
			szStr += " (Light)";
		else if (nLoad > l_nHeavyLoad)
			szStr += " (Heavy)";
		else if (nLoad > l_nMaxLoad)
			szStr += " (Overloaded)";
		else
			szStr += " (Average)";
		return szStr;
	}

	function download_Enter() {
		if (document.activeElement !== btnClose)
			download();
	}
	function download() {
		// See what is selected
		let pProgram = tList.getSelected();
		if (!pProgram) return;

		// Make sure this will not overload the deck
		if ( g_pChar.m_nCurrentLoad + pProgram.GetSize() > l_nMaxLoad ) {
			Popup.alert("This would overload the deck.");
			return;
		}

		// See if something else is being loaded
		if ( g_pChar.m_pTransferProgram !== null || g_pChar.m_pTransferFile !== null )
			Popup.confirm("There is currently a transfer in progress. Do you wish to cancel it?").onYes(doDownload);
		else
			doDownload();
	}
	function doDownload() {
		let pProgram = tList.getSelected();

		g_pChar.m_pTransferFile = null;
		g_pChar.m_pTransferProgram = pProgram;
		g_pChar.m_nTransferInitialTime = pProgram.GetLoadTime();
		g_pChar.m_nTransferTurnsLeft = g_pChar.m_nTransferInitialTime + 1; // NOTE: We use +1 because it will decrement immediately
		Popup.close(true);
	}

	function close() {
		Popup.close();
	}

}

