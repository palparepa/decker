"use strict";

// popup_fileaccess.js

{
	let [obj,h2,tList,btnOk,btnClose] = HTMLbuilder(
		["div", true, [
			["h2", true],
			["div", [
				["div", true, {className:"tableList"}],
				["div", {className:"btnGroup"}, [
					["button", true, {textContent:"OK"}],
					["button", true, {textContent:"Cancel"}],
				]],
			]],
		]],
	);

	tList = new tableList( tList, 300, "fileaccesslist" );
	tList.onClick = onClick;
	tList.onDblClick = onOk;
	tList.setColumns([
		[ "Name",     pFile => pFile.m_szName ],
		[ "Contents", pFile => {
			// only if scanned
			if (pFile.m_nState & STATE_SCAN) {
				let szTmp = pFile.GetContentString();
				if (pFile.m_nState & STATE_EDITED_N) szTmp += " (Edited)";
				return szTmp;
			} else {
				return "?";
			}
		} ],
		[ "Value",    pFile => {
			// quest+worthless visible on scan, other on eval
			if (pFile.m_nState & STATE_SCAN) {
				if (pFile.m_nType === FT_QUEST)
					return "*Contract*";
				else if (pFile.m_nType === FT_USELESS)
					return "-";
				else if (pFile.m_nState & STATE_EVAL) {
					if (pFile.m_nType === FT_VALUABLE) {
						// If it has been edited, mark it as 0
						if (pFile.m_nState & STATE_EDITED_N)
							return "0";
						// If has been downloaded, or is worthless, mark as none
						else if (pFile.m_nState & STATE_IN_DECK)
							return "-";
						else
							return pFile.m_nValue;
					} else if (pFile.m_nType === FT_PROGRAM || pFile.m_nType === FT_P_SOURCE)
						return GetSoftwareText(pFile.m_nContents, pFile.m_nValue);
					else if (pFile.m_nType === FT_C_SOURCE)
						return GetChipName(pFile.m_nContents) + " " + pFile.m_nValue;
					else //if (pFile.m_nType === FT_CLUE || pFile.m_nType === FT_PASSCODE)
						return "-";
				} else
					return "?";
			} else {
				return "?";
			}
		} ],
		[ "Size",     pFile => pFile.m_nSize ],
		[ "Time",     pFile => {
			// always visible
			if (pFile.m_nState & STATE_IN_DECK)
				return "-";
			else
				return pFile.GetLoadTime();
		} ],
		[ "Guard",    pFile => pFile.m_pTapeworm !== null ? pFile.m_pTapeworm.m_szName : "" ],
	]);



	Popup.onclick( btnOk, onOk );
	Popup.onclick( btnClose, close );

	Popup.create("fileaccess", obj).onInit(initFunc).onKey({"Escape":close, "Enter":onOk_Enter}).onKey(tList.keyBindings());

	let l_nOperationType;

	function initFunc(type) {
		l_nOperationType = type;

		// set title
		let title;
		switch (l_nOperationType) {
			case FO_GET:
				title = "Select a file to download from "+g_pChar.m_pCurrentNode.m_szName;
				break;
			case FO_EDIT:
				title = "Select a file to edit on "+g_pChar.m_pCurrentNode.m_szName;
				break;
			case FO_ERASE:
				title = "Select a file to erase from "+g_pChar.m_pCurrentNode.m_szName;
				break;
			default: //case FO_VIEW:
				title = "Files on "+g_pChar.m_pCurrentNode.m_szName;
				break;
		}
		h2.textContent = title;

		// Insert the files - Only ones that are in the node
		let data = [];
		g_pChar.m_pCurrentNode.m_olFileList.forEach(pFile => {
			// if not in node, ignore
			if (pFile.m_nState & STATE_IN_NODE)
				data.push(pFile);
		});

		tList.clear();
		tList.setContents(data);
		btnOk.disabled = true;
	}

	function onClick(pFile) {
		if (!pFile) {
			btnOk.disabled = true;
			return;
		}

		// If tapeworm, no access possible
		if (pFile.m_pTapeworm) {
			btnOk.disabled = true;
			return;
		}

		// Activate ok based on type
		let enable = false;
		switch (l_nOperationType) {
			case FO_GET:
				// Activate if not downloaded
				enable = (pFile.m_nState & STATE_IN_DECK) === 0;
				break;
			case FO_EDIT:
				// Activate if not edited
				enable = (pFile.m_nState & STATE_EDITED_N) === 0;
				break;
			case FO_ERASE:
				// Can always erase
				enable = true;
				break;
			//case FO_VIEW:
				// Leave inactive
		}

		btnOk.disabled = !enable;
	}

	function onOk_Enter() { // FIXME: ugly hack. Apply everywhere, but in a nicer way
		if (document.activeElement !== btnClose)
			onOk();
	}
	function onOk() {
		// check again if file can be accessed
		if ( btnOk.disabled ) return;

		// Get a pointer to the file
		let pFile = tList.getSelected();

		// Process based on type
		if (l_nOperationType === FO_ERASE) {
			// Erasing is instant
			pFile.m_nState &= (~STATE_IN_NODE);
			Popup.close(true);
		} else {
			// See if something else is being loaded
			if ( g_pChar.m_pTransferProgram !== null || g_pChar.m_pTransferFile !== null ) {
				Popup.confirm("There is currently a transfer in progress. Do you wish to cancel it?").onYes(doTransfer);
			} else {
				doTransfer();
			}
		}
	}

	function doTransfer() {
		// Get a pointer to the file
		let pFile = tList.getSelected();

		g_pChar.m_pTransferProgram = null;
		g_pChar.m_nFileTransferType = l_nOperationType;
		g_pChar.m_pTransferFile = pFile;
		g_pChar.m_nTransferInitialTime = pFile.GetLoadTime();

		// If this is an edit, it goes at double speed
		if (l_nOperationType === FO_EDIT)
			g_pChar.m_nTransferInitialTime = Math.ceil(g_pChar.m_nTransferInitialTime / 2);

		if (g_pChar.m_nTransferInitialTime < 1)
			g_pChar.m_nTransferInitialTime = 1;

		g_pChar.m_nTransferTurnsLeft = 1 + g_pChar.m_nTransferInitialTime; // NOTE: We use +1 because it will decrement immediately

		Popup.close(true);
	}

	function close() {
		Popup.close();
	}

}

