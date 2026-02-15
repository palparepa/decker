"use strict";

// matrix_alarm.js

var AlarmBar = function(div) {
	this.obj = document.createElement("div");
	this.obj.style.width = "100%";
	this.obj.style.height = "100%";
	div.appendChild(this.obj);
}
AlarmBar.prototype.RedrawWindow = function() {
	const g_crAlarmColor = [ DK_GREEN, YELLOW, RED ];
	let color;
	if (g_pChar.m_pSystem.m_nTurnsUntilCrash === 0)
		color = g_crAlarmColor[g_pChar.m_pSystem.m_nAlert];
	else
		color = PURPLE;

	Anim.add(() => {
		this.obj.style.background = color;
	});
}

