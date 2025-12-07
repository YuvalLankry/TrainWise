const base = "https://localhost:7249/api";

export async function calcDaily() {
    const userId = document.getElementById("dlUserId").value.trim();
    const date = document.getElementById("dlDate").value;

    if (!userId || !date) { alert("Please enter User ID and Date"); return; }

    try {
        const res = await fetch(`${base}/dailyload/${userId}/${date}`);
        const data = await res.json();
        document.getElementById("dlResult").textContent = JSON.stringify(data, null, 2);
    } catch (err) {
        alert(err);
    }
}
