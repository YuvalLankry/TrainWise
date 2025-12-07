import { createUser, getUser } from "./users.js";
import { addActivity, getActivities } from "./activityLogs.js";
import { calcDaily } from "./dailyLoad.js";
import { addInjury, getInjuries } from "./injuryReports.js";
import { addRec, getRecs } from "./recommendations.js";

// --- חיבור הפונקציות לכפתורים ---
document.getElementById("btnCreateUser")?.addEventListener("click", createUser);
document.getElementById("btnGetUser")?.addEventListener("click", getUser);

document.getElementById("btnAddActivity")?.addEventListener("click", addActivity);
document.getElementById("btnGetActivities")?.addEventListener("click", getActivities);

document.getElementById("btnCalcDaily")?.addEventListener("click", calcDaily);

document.getElementById("btnAddInjury")?.addEventListener("click", addInjury);
document.getElementById("btnGetInjuries")?.addEventListener("click", getInjuries);

document.getElementById("btnAddRec")?.addEventListener("click", addRec);
document.getElementById("btnGetRecs")?.addEventListener("click", getRecs);
