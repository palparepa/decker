"use strict";

// popup_matrix.js

{
	let [obj,base] = HTMLbuilder(
		["div", true, {id:"popup_matrix"}, [
			["h2", {textContent:"The Matrix"}],
			["div", {style:{position:"relative",width:"636px",height:"476px",background:"#339",padding:"0"}}, [
				["div", true],
			]],
		]],
	);

	// construct the matrix screen
	{
		let lastElem = null;
		function addTo(parent, type, coords, className, styles) {
			let elem = document.createElement(type);
			if (className) elem.className = className;
			function val2dim(v) {
				return (v === ""+v) ? v : (+v + "px");
			}
			elem.style.position = "absolute";
			if (coords.t !== undefined) elem.style.top = val2dim(coords.t);
			if (coords.l !== undefined) elem.style.left = val2dim(coords.l);
			if (coords.r !== undefined) elem.style.right = val2dim(coords.r);
			if (coords.b !== undefined) elem.style.bottom = val2dim(coords.b);
			if (coords.w !== undefined) elem.style.width = val2dim(coords.w);
			if (coords.h !== undefined) elem.style.height = val2dim(coords.h);
			for (let key in styles) {
				if (styles.hasOwnProperty(key))
					elem.style[key] = val2dim(styles[key]);
			}
			parent.appendChild(elem);
			lastElem = elem;
			return elem;
		}


		// Clock
		{
			let block = addTo(base, "div", {l:3,t:3,w:179,h:27}, "block", {textAlign:"right"});
			addTo(block, "div", {l:106,t:3,w:16,h:16}, null, {background:"url(img/matrixHour.png)"});
			addTo(block, "div", {t:3,r:3,w:44,h:11}, "inset", {padding:1,background:"black"});
			tooltip.set(lastElem, "Mission Clock");
			MV.l_cvClock = new ClockView(lastElem);
		}

		// Title
		{
			let block = addTo(base, "div", {l:185,t:3,w:236,h:34}, "block", {background:"url(img/matrixTitle.png)"});
		}

		// Map
		{
			let block = addTo(base, "div", {l:442,t:3,w:191,h:180}, "block");
			addTo(block, "div", {t:3,l:3,b:3,r:3}, "inset", {background:"black"});
			tooltip.set(lastElem, "Area Map");
			MV.l_MapView = new MapView(lastElem);
		}
		// Map Zoom
		{
			let block = addTo(base, "div", {l:424,t:3,w:20,h:34}, "block", {borderRight:0});
			addTo(block, "button", {t:3,l:3,w:15,h:24}, null, {backgroundImage:"url(img/matrixZoom.png)"});
			tooltip.set(lastElem, "Zoom");
			Popup.onclick( lastElem, OnMapZoom );
		}

		// Software
		{
			let block = addTo(base, "div", {l:3,t:33,w:179,h:440}, "block");
			addTo(block, "div", {l:3,t:3,r:3,b:30}, "inset tableList");
			tooltip.set(lastElem, "Programs currently loaded");
			MV.l_tProgramList = new tableList( lastElem, null, "matrixlist" );
			addTo(block, "button", {b:3,l:3}, "mvButton");
			tooltip.set(lastElem, "Run the selected program");
			MV.l_bmbSoftButton.push(new MatrixButton(lastElem));
			addTo(block, "button", {b:3,l:30}, "mvButton");
			tooltip.set(lastElem, "Set the default attack program");
			MV.l_bmbSoftButton.push(new MatrixButton(lastElem));
			addTo(block, "button", {b:3,l:57}, "mvButton");
			tooltip.set(lastElem, "Load a program");
			MV.l_bmbSoftButton.push(new MatrixButton(lastElem));
			addTo(block, "button", {b:3,l:84}, "mvButton");
			tooltip.set(lastElem, "Stop the selected program");
			MV.l_bmbSoftButton.push(new MatrixButton(lastElem));
			addTo(block, "button", {b:3,l:111}, "mvButton");
			tooltip.set(lastElem, "Unload the selected program");
			MV.l_bmbSoftButton.push(new MatrixButton(lastElem));
			addTo(block, "button", {b:3,l:138}, "cover").disabled = true;
		}

		// Main
		{
			let block = addTo(base, "div", {l:185,t:40,w:254,h:315}, "block");
			// screen
			addTo(block, "div", {l:3,t:3,w:240,h:240}, "inset", {background:"black"});
			tooltip.set(lastElem, "The current node");
			MV.l_NodeView = new NodeView(lastElem);
			// left
			addTo(block, "div", {l:3,t:250,w:96,h:16}, "inset selectable", {background:"white",fontWeight:"bold",overflow:"hidden"}); // node name
			tooltip.set(lastElem, "Name of the node you are in");
			MV.l_nbNodeName = new NameBar(lastElem);
			addTo(block, "div", {l:3,t:273,w:96,h:16}, "activebar inset", {background:"white"}); // node status
			tooltip.set(lastElem, "Programs affecting node");
			MV.l_abActiveNode = new ActiveBar(lastElem, "img/software.png");
			addTo(block, "div", {l:3,t:296,w:12,h:12}, null, {background:"url(img/matrixAlarm.png)"}); // alarm icon
			addTo(block, "div", {l:15,t:296,w:84,h:8}, "inset"); // alarm status
			tooltip.set(lastElem, "System alert");
			MV.l_abAlert = new AlarmBar(lastElem);
			// center
			addTo(block, "div", {l:116,t:250,w:24,h:24}, "inset"); // ice icon
			tooltip.set(lastElem, "Targetted ICE");
			MV.l_idIcePic = new IcePic(lastElem);
			// right
			addTo(block, "div", {l:147,t:250,w:96,h:16}, "inset selectable", {background:"white",fontWeight:"bold",overflow:"hidden",letterSpacing:"-.5px"}); // ice name
			tooltip.set(lastElem, "Name of targetted ICE");
			MV.l_nbIceName = new NameBar(lastElem);
			addTo(block, "div", {l:147,t:273,w:96,h:16}, "activebar inset", {background:"white"}); // ice status
			tooltip.set(lastElem, "Programs affecting ICE");
			MV.l_abActiveIce = new ActiveBar(lastElem, "img/software.png");
			addTo(block, "div", {l:149,t:296,w:12,h:12}, null, {background:"url(img/matrixHeart.png)"}); // health icon
			addTo(block, "div", {l:163,t:296,w:80,h:8}, "inset"); // ice health
			tooltip.set(lastElem, "Target ICE health");
			MV.l_hbHealthBar[BAR_ICE] = new HealthBar(lastElem, 20);
		}

		// Buttons
		{
			let block = addTo(base, "div", {l:437,t:186,w:83,h:169}, "block", {borderLeft:0});

			addTo(block, "button", {l:0,t:3}, "mvButton");
			tooltip.set(lastElem, "Attack using the default attack program");
			MV.l_bmbButton.push(new MatrixButton(lastElem));
			addTo(block, "button", {l:27,t:3}, "mvButton");
			tooltip.set(lastElem, "Move north");
			MV.l_bmbButton.push(new MatrixButton(lastElem));
			tooltip.set(lastElem, "Move North");
			addTo(block, "button", {l:54,t:3}, "mvButton");
			tooltip.set(lastElem, "Run the highest rated Deceive program");
			MV.l_bmbButton.push(new MatrixButton(lastElem));
			tooltip.set(lastElem, "Deceive");

			addTo(block, "button", {l:0,t:30}, "mvButton");
			tooltip.set(lastElem, "Move west");
			MV.l_bmbButton.push(new MatrixButton(lastElem));
			addTo(block, "button", {l:27,t:30}, "mvButton");
			tooltip.set(lastElem, "Wait one second");
			MV.l_bmbButton.push(new MatrixButton(lastElem));
			addTo(block, "button", {l:54,t:30}, "mvButton");
			tooltip.set(lastElem, "Move east");
			MV.l_bmbButton.push(new MatrixButton(lastElem));

			addTo(block, "button", {l:0,t:57}, "mvButton");
			tooltip.set(lastElem, "View the targetted ICE");
			MV.l_bmbButton.push(new MatrixButton(lastElem));
			addTo(block, "button", {l:27,t:57}, "mvButton");
			tooltip.set(lastElem, "Move south");
			MV.l_bmbButton.push(new MatrixButton(lastElem));
			addTo(block, "button", {l:54,t:57}, "mvButton");
			tooltip.set(lastElem, "Scan Node");
			MV.l_bmbButton.push(new MatrixButton(lastElem));

			addTo(block, "button", {l:0,t:84}, "mvButton");
			tooltip.set(lastElem, "View character statistics");
			MV.l_bmbButton.push(new MatrixButton(lastElem));
			addTo(block, "button", {l:27,t:84}, "mvButton");
			tooltip.set(lastElem, "View deck statistics");
			MV.l_bmbButton.push(new MatrixButton(lastElem));
			addTo(block, "button", {l:54,t:84}, "mvButton");
			tooltip.set(lastElem, "View the current contract");
			MV.l_bmbButton.push(new MatrixButton(lastElem));

			addTo(block, "button", {l:0,t:111}, "mvButton");
			tooltip.set(lastElem, ()=>{
				switch (g_pChar.m_pCurrentNode.m_nType) {
					case NT_CPU:
					case NT_SPU:
						return "Get an area map";
					case NT_DS:
						return "Get a file";
					case NT_IO:
						return "Activate I/O";
					case NT_PORTAL_IN:
					case NT_PORTAL_OUT:
						return "Enter portal";
					case NT_COP:
						if (g_pChar.m_pCurrentNode.m_nSubType === NST_COP_SECURITY) {
							// only show controls if node's subtype is known
							if ( g_pChar.m_pCurrentNode.m_nSpecialImage === NSI_COP_SECURITY )
								return "Cancel an alert";
						}
				}
				return "";
			});
			MV.l_bmbButton.push(new MatrixButton(lastElem));
			addTo(block, "button", {l:27,t:111}, "mvButton");
			tooltip.set(lastElem, ()=>{
				switch (g_pChar.m_pCurrentNode.m_nType) {
					case NT_CPU:
						return "Crash the system";
					case NT_DS:
						return "Edit a file";
					case NT_COP:
						if (g_pChar.m_pCurrentNode.m_nSubType === NST_COP_SECURITY) {
							// only show controls if node's subtype is known
							if ( g_pChar.m_pCurrentNode.m_nSpecialImage === NSI_COP_SECURITY )
								return "Remove a completed trace";
						}
				}
				return "";
			});
			MV.l_bmbButton.push(new MatrixButton(lastElem));
			addTo(block, "button", {l:54,t:111}, "mvButton");
			tooltip.set(lastElem, ()=>{
				switch (g_pChar.m_pCurrentNode.m_nType) {
					case NT_CPU:
					case NT_SPU:
						return "Cancel a system shutdown";
					case NT_DS:
						return "Erase a file";
				}
				return "";
			});
			MV.l_bmbButton.push(new MatrixButton(lastElem));

			addTo(block, "button", {l:0,t:138}, "mvButton");
			tooltip.set(lastElem, ()=>{
				switch (g_pChar.m_pCurrentNode.m_nType) {
					case NT_CPU:
						return "Create a backdoor";
				}
				return "";
			});
			MV.l_bmbButton.push(new MatrixButton(lastElem));
			addTo(block, "button", {l:27,t:138}, "mvButton");
			tooltip.set(lastElem, "Disconnect from the matrix");
			MV.l_bmbButton.push(new MatrixButton(lastElem));
			addTo(block, "button", {l:54,t:138}, "mvButton");
			tooltip.set(lastElem, "Game options");
			MV.l_bmbButton.push(new MatrixButton(lastElem));
		}

		// Message Box
		{
			let block = addTo(base, "div", {l:185,t:358,w:448,h:115}, "block");
			addTo(block, "div", {t:3,l:3,r:3,b:3}, "inset selectable", {background:"white", fontWeight:"bold", overflowX:"auto", overflowY:"scroll"});
			tooltip.set(lastElem, "Messages");
			MV.l_MessageView = new MessageView(lastElem);
		}

		// Health Bars
		{ // healthbar: deck
			let block = addTo(base, "div", {l:523,t:186,w:110,h:22}, "block");
			addTo(block, "div", {t:2,l:1,w:17,h:14}, null, {background:"url(img/matrixStatus.png)", backgroundPositionY:0});
			addTo(block, "div", {t:3,l:19,r:3,h:8}, "inset");
			tooltip.set(lastElem, "Cyberdeck health");
			MV.l_hbHealthBar[BAR_DECK] = new HealthBar(lastElem, 20);
		}
		{ // healthbar: mental & lethal
			let block = addTo(base, "div", {l:523,t:211,w:110,h:36}, "block");
			addTo(block, "div", {t:9,l:1,w:17,h:14}, null, {background:"url(img/matrixStatus.png)", backgroundPositionY:-14});
			addTo(block, "div", {t:3,l:19,r:3,h:8}, "inset");
			tooltip.set(lastElem, "Mental Health");
			MV.l_hbHealthBar[BAR_MENTAL] = new HealthBar(lastElem, 20);
			addTo(block, "div", {t:17,l:19,r:3,h:8}, "inset");
			tooltip.set(lastElem, "Physical Health");
			MV.l_hbHealthBar[BAR_LETHAL] = new HealthBar(lastElem, 20);
			MV.l_coverBio = addTo(base, "div", {l:523,t:211,w:110,h:36}, "block cover");
		}
		{ // healthbar: shield
			let block = addTo(base, "div", {l:523,t:250,w:110,h:22}, "block");
			addTo(block, "div", {t:2,l:1,w:17,h:14}, null, {background:"url(img/matrixStatus.png)", backgroundPositionY:-28});
			addTo(block, "div", {t:3,l:19,r:3,h:8}, "inset");
			tooltip.set(lastElem, "Shield Status");
			MV.l_hbHealthBar[BAR_SHIELD]   = new HealthBar(lastElem, 20);
		}
		{ // healthbar: transfer
			let block = addTo(base, "div", {l:523,t:275,w:110,h:22}, "block");
			addTo(block, "div", {t:2,l:1,w:17,h:14}, null, {background:"url(img/matrixStatus.png)", backgroundPositionY:-42});
			addTo(block, "div", {t:3,l:19,r:3,h:8}, "inset");
			tooltip.set(lastElem, "Transfer Status");
			MV.l_hbHealthBar[BAR_TRANSFER] = new HealthBar(lastElem, 20);
		}
		{ // healthbar: trace
			let block = addTo(base, "div", {l:523,t:300,w:110,h:22}, "block");
			addTo(block, "div", {t:2,l:1,w:17,h:14}, null, {background:"url(img/matrixStatus.png)", backgroundPositionY:-56});
			addTo(block, "div", {t:3,l:19,r:3,h:8}, "inset");
			tooltip.set(lastElem, "Trace Status");
			MV.l_hbHealthBar[BAR_TRACE]    = new HealthBar(lastElem, 20);
			MV.l_coverTrace = addTo(base, "div", {l:523,t:300,w:110,h:22}, "block cover");
		}
		{ // activebar: player's buffs/debuffs
			let block = addTo(base, "div", {l:523,t:325,w:110,h:30}, "block");
			addTo(block, "div", {t:3,b:3,l:3,r:3}, "activebar inset", {background:"white"});
			tooltip.set(lastElem, "Programs affecting character");
			MV.l_abActiveChar = new ActiveBar(lastElem, "img/software.png");
		}

	}
	// END of construction



	// software list setup
	MV.l_tProgramList.onClick = OnClick;
	MV.l_tProgramList.onDblClick = OnDblClick;
	MV.l_tProgramList.setColumns([
		[ null,      pProgram => {
			if (pProgram === g_pChar.m_pDefAttackProgram)
				return [pProgram.m_nClass, RED];
			else if (pProgram === g_pChar.m_pActiveArmor || pProgram === g_pChar.m_pActiveHide || pProgram === g_pChar.m_pActiveShield || pProgram === g_pChar.m_pActiveReflect)
				return [pProgram.m_nClass, BLUE];
			else if (pProgram === g_pChar.m_pActiveScan)
				return [pProgram.m_nClass, DK_GREEN];
			else if (pProgram === g_pChar.m_pActiveBoost)
				return [pProgram.m_nClass, GREEN];
			else if (pProgram.m_nClass === PROGRAM_CLIENT && g_pChar.m_nClientProgramStatus > 0)
				return [pProgram.m_nClass, YELLOW];
			else
				return pProgram.m_nClass;
		}],
		[ "Program", pProgram => pProgram.m_szName ],
		[ "Rating",  pProgram => {
			if (pProgram.m_nLoadedRating === pProgram.m_nRating)
				return pProgram.m_nRating;
			else
				return pProgram.m_nLoadedRating+" ("+pProgram.m_nRating+")";
		}],
	]);

	function OnClick(c, true_click) {
		MV.UpdateControls();
		if (true_click)
			Anim.run();
	}
	function OnDblClick(c) {
		OnRunProgram();
	}



	// Configure the active programs bars
	MV.l_abActiveChar.setup(PROGRAM_ARMOR,          1);
	MV.l_abActiveChar.setup(PROGRAM_SHIELD,         2);
	MV.l_abActiveChar.setup(PROGRAM_HIDE,           3);
	MV.l_abActiveChar.setup(PROGRAM_REFLECT,        4);
	MV.l_abActiveChar.setup(PROGRAM_ATTACK_BOOST,   5);
	MV.l_abActiveChar.setup(PROGRAM_DEFENSE_BOOST,  5);
	MV.l_abActiveChar.setup(PROGRAM_STEALTH_BOOST,  5);
	MV.l_abActiveChar.setup(PROGRAM_ANALYSIS_BOOST, 5);
	MV.l_abActiveNode.setup(PROGRAM_SILENCE,  1);
	MV.l_abActiveNode.setup(PROGRAM_SMOKE,    2);
	MV.l_abActiveNode.setup(PROGRAM_SCAN,     3);
	MV.l_abActiveNode.setup(PROGRAM_EVALUATE, 3);
	MV.l_abActiveNode.setup(PROGRAM_CLIENT,   4);
	MV.l_abActiveIce.setup(PROGRAM_SLOW,    1);
	MV.l_abActiveIce.setup(PROGRAM_VIRUS,   2);
	MV.l_abActiveIce.setup(PROGRAM_CONFUSE, 3);
	MV.l_abActiveIce.setup(PROGRAM_WEAKEN,  4);
	MV.l_abActiveIce.setup(PROGRAM_ANALYZE, 5);

	// Configure the software buttons
	MV.l_bmbSoftButton[0].setup(null,1,OnRunProgram);
	MV.l_bmbSoftButton[1].setup(null,2,OnSetDefProgram);
	MV.l_bmbSoftButton[2].setup(null,3,OnLoadProgram);
	MV.l_bmbSoftButton[3].setup(null,4,OnStopProgram);
	MV.l_bmbSoftButton[4].setup(null,5,OnUnloadProgram);

	// Configure the matrix buttons
	MV.l_bmbButton[ 0].setup(null, 11, OnAttack);
	MV.l_bmbButton[ 1].setup(null,  6, OnMoveN);
	MV.l_bmbButton[ 2].setup(null, 12, OnDeceive);
	MV.l_bmbButton[ 3].setup(null,  9, OnMoveW);
	MV.l_bmbButton[ 4].setup(null, 10, OnWait);
	MV.l_bmbButton[ 5].setup(null,  7, OnMoveE);
	MV.l_bmbButton[ 6].setup(null, 13, OnViewIce);
	MV.l_bmbButton[ 7].setup(null,  8, OnMoveS);
	MV.l_bmbButton[ 8].setup(null, 14, OnScan);
	MV.l_bmbButton[ 9].setup(null, 15, OnViewChar);
	MV.l_bmbButton[10].setup(null, 16, OnViewDeck);
	MV.l_bmbButton[11].setup(null, 17, OnViewContract);
	MV.l_bmbButton[12].setup("cpu",25, OnGetMap);
	MV.l_bmbButton[12].setup("spu",25, OnGetMap);
	MV.l_bmbButton[12].setup("sec",23, OnKillAlarm);
	MV.l_bmbButton[12].setup("ds", 20, OnGetFile);
	MV.l_bmbButton[12].setup("io", 19, OnUseIO);
	MV.l_bmbButton[12].setup("prt",18, OnEnterPortal);
	MV.l_bmbButton[13].setup("cpu",26, OnCrashSystem);
	MV.l_bmbButton[13].setup("sec",24, OnKillTrace);
	MV.l_bmbButton[13].setup("ds", 21, OnEditFile);
	MV.l_bmbButton[14].setup("cpu",27, OnKillShutDown);
	MV.l_bmbButton[14].setup("spu",27, OnKillShutDown);
	MV.l_bmbButton[14].setup("ds", 22, OnEraseFile);
	MV.l_bmbButton[15].setup("cpu",28, OnBackdoor);
	MV.l_bmbButton[16].setup(null, 29, OnDisconnect);
	MV.l_bmbButton[17].setup(null, 30, OnOptions);




	Popup.create("matrix", obj).onInit(Initialize).onKey({null:OnKeyPress});

	function Initialize(pEntryNode) {
		// Clean stuff
		Anim.clear();
		MV.l_tProgramList.clear();
		MatrixButton.setMode(null, true);

		// Set covers, if necessary
		MV.SetCovers();

		// show the software
		MV.SoftwareListUpdate();

		// show the node name
		MV.l_nbNodeName.set( g_pChar.m_pCurrentNode.m_szName );

		// Update node buttons
		MV.UpdateNodeAccessButtons();

		// Initialize buttons
		MV.UpdateControls();

		// Update all bars
		MV.UpdateBar(BAR_ALL);

		// Update miscellaneous
		MV.UpdateTargetInfo();
		MV.UpdateNodeIcons();
		MV.UpdateActiveBar();
		MV.l_cvClock.update();
		MV.l_abAlert.RedrawWindow();

		if (pEntryNode !== null) {
			// first enter
			DoEnterNode(pEntryNode, DIR_CENTER);
		} else {
			// loaded game
			MV.l_NodeView.RedrawWindow(); // Redraw the node
			MV.l_MapView.DoMove(); // Redraw the map
		}
		MV.l_MessageView.AddSeparator();
		Anim.run();
	}

}

