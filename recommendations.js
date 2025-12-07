const base = "https://localhost:7249/api";

export async function addRec() {
    const userID = document.getElementById("rUser").value;
    const date = document.getElementById("rDate").value;

    if (!userID || !date) {
        alert("Please fill required recommendation fields");
        return;
    }

    const body = {
        userID: Number(userID),
        date,
        loadLevel: document.getElementById("rLevel").value || "",
        type: document.getElementById("rType").value || "",
        recommendationText: document.getElementById("rText").value || ""
    };

    try {
        const res = await fetch(`${base}/recommendations`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        });

        alert(await res.text());
    } catch (err) {
        alert(err);
    }
}

export async function getRecs() {
    const id = document.getElementById("recUser").value.trim();
    if (!id) { alert("Please enter User ID"); return; }

    try {
        const res = await fetch(`${base}/recommendations/user/${id}`);
        const data = await res.json();
        document.getElementById("recResult").textContent = JSON.stringify(data, null, 2);
    } catch (err) {
        alert(err);
    }
}
