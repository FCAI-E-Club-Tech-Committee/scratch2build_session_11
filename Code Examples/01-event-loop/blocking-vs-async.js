const logEl = document.getElementById("log-output");

// 1. SYNCHRONOUS BLOCKING: Hogs the Call Stack so UI clicks cannot process
document.getElementById("btn-block").addEventListener("click", () => {
    logEl.textContent = "Blocking main thread for 3 seconds...";
    const end = Date.now() + 3000;
    while (Date.now() < end) {
        // Busy-wait freezes the entire browser tab
    }
    logEl.textContent = "Finished blocking loop (notice clicks were frozen!).";
});

// 2. ASYNCHRONOUS NON-BLOCKING: Offloads I/O to Browser Web API
document.getElementById("btn-async").addEventListener("click", async () => {
    console.log("1. Start async function (Call Stack)");
    logEl.textContent = "Fetching data asynchronously... UI stays responsive!";

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/1",
    );
    const user = await response.json();

    console.log("3. Microtask resumed after network response:", user.name);
    logEl.textContent = `Loaded user: ${user.name} (${user.email})`;
});

// 3. UI RESPONSIVENESS PROBE
document.getElementById("btn-ping").addEventListener("click", () => {
    console.log("2. UI Click processed immediately!");
    logEl.textContent = `UI responded at ${new Date().toLocaleTimeString()}`;
});
