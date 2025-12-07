const base = "https://localhost:7249/api";

export async function addInjury() {
    const userID = document.getElementById("irUser").value;
    const typeID = document.getElementById("irType").value;
    const date = document.getElementById("irDate").value;

    if (!userID || !typeID || !date) {
        alert("Please fill required injury fields");
        return;
    }

    const body = {
        userID: Number(userID),
        injuryTypeID: Number(typeID),
        date,
        severity: Number(document.getElementById("irSev").value || 0),
        notes: document.getElementById("irNotes").value || ""
    };

    try {
        const res = await fetch(`${base}/injuryreports`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        });

        alert(await res.text());
    } catch (err) {
        alert(err);
    }
}

export async function getInjuries() {
    const id = document.getElementById("injUser").value.trim();
    if (!id) { alert("Please enter User ID"); return; }

    try {
        const res = await fetch(`${base}/injuryreports/user/${id}`);
        const data = await res.json();
        document.getElementById("injResult").textContent = JSON.stringify(data, null, 2);
    } catch (err) {
        alert(err);
    }
}
