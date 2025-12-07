const base = "https://localhost:7249/api";

export async function createUser(event) {
    event.preventDefault();

    const fullName = document.getElementById("uFullName").value.trim();
    const birthYear = document.getElementById("uBirthYear").value;
    const gender = document.getElementById("uGender").value.trim();
    const height = document.getElementById("uHeight").value;
    const weight = document.getElementById("uWeight").value;
    const activityLevel = document.getElementById("uActivity").value;
    const deviceType = document.getElementById("uDeviceType").value.trim();

    if (!fullName || !birthYear || !gender || !height || !weight || !activityLevel || !deviceType) {
        alert("Please fill all required fields");
        return;
    }

    const userObj = {
        fullName,
        birthYear: Number(birthYear),
        gender,
        height: Number(height),
        weight: Number(weight),
        activityLevel: Number(activityLevel),
        deviceType
    };

    try {
              // שלב 1: יצירת משתמש
        const res = await fetch(`${base}/users`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userObj)
        });

        if (!res.ok) throw new Error("Error creating user");

        const newUserId = await res.text();

                // שלב 2: העלאת תמונה אם נבחרה
        const fileInput = document.getElementById("uImageFile");
        if (fileInput.files.length > 0) {
            const formData = new FormData();
            formData.append("file", fileInput.files[0]);

            const imgRes = await fetch(`${base}/users/${newUserId}/upload`, {
                method: "POST",
                body: formData
            });

            if (!imgRes.ok) throw new Error("Error uploading image");
        }

        alert("User created successfully");
    } catch (err) {
        alert(err);
    }
}

export async function getUser() {
    const id = document.getElementById("getUserId").value.trim();
    if (!id) { alert("Please enter User ID"); return; }

    try {
        const res = await fetch(`${base}/users/${id}`);
        if (!res.ok) {
            if (res.status === 404) {
                document.getElementById("userResult").textContent = "User not found";
                document.getElementById("userImage").style.display = "none";
                return;
            }
            throw new Error("Error fetching user");
        }

        const data = await res.json();
        document.getElementById("userResult").textContent = JSON.stringify(data, null, 2);

        const img = document.getElementById("userImage");
        if (data.profileImagePath) {
            img.src = `${base}/${data.profileImagePath}`;
            img.style.display = "block";
        } else img.style.display = "none";
    } catch (err) {
        alert(err);
    }
}
