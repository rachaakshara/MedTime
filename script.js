const reminderList = document.getElementById("reminderList");
let activeInterval = null;

document.getElementById("addBtn").addEventListener("click", () => {
    const medName = document.getElementById("medName").value.trim();
    const medTime = document.getElementById("medTime").value;

    if (!medName || !medTime) return;

    const li = document.createElement("li");
    li.innerText = `${medName} • ${medTime}`;
    reminderList.appendChild(li);

    if (activeInterval) clearInterval(activeInterval);

    activeInterval = setInterval(() => {
        let now = new Date();
        let current =
            now.getHours().toString().padStart(2, "0") +
            ":" +
            now.getMinutes().toString().padStart(2, "0");

        if (current === medTime) {
            clearInterval(activeInterval);
            alert("MedTime Reminder: " + medName);
        }
    }, 1000);
});
