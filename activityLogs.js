const base = "https://localhost:7249/api";

export async function addActivity() {
    const userID = document.getElementById("alUserID").value;
    const typeID = document.getElementById("alTypeID").value;
    const start = document.getElementById("alStart").value;
    const end = document.getElementById("alEnd").value;

    if (!userID || !typeID || !start || !end) {
        alert("Please fill all required fields for activity");
        return;
    }

    const body = {
        userID: Number(userID),
        activityTypeID: Number(typeID),
        startTime: start,
        endTime: end,
        distanceKM: Number(document.getElementById("alDist").value || 0),
        avgHeartRate: Number(document.getElementById("alAvg").value || 0),
        maxHeartRate: Number(document.getElementById("alMax").value || 0),
        caloriesBurned: Number(document.getElementById("alCal").value || 0),
        sourceDevice: document.getElementById("alDevice").value || ""
    };

    try {
        const res = await fetch(`${base}/activitylogs`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        });

        if (!res.ok) throw new Error("Error adding activity");
        alert(await res.text());
    } catch (err) {
        alert(err);
    }
}

export async function getActivities() {
    const id = document.getElementById("actUserId").value.trim();
    if (!id) { alert("Please enter User ID"); return; }

    try {
        const res = await fetch(`${base}/activitylogs/user/${id}`);
        const data = await res.json();
        document.getElementById("actResult").textContent = JSON.stringify(data, null, 2);
    } catch (err) {
        alert(err);
    }
}
