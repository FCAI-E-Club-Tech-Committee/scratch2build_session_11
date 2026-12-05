const uiStateEl = document.getElementById("ui-state");
const httpStatusEl = document.getElementById("http-status");
const outputPanel = document.getElementById("output-panel");
async function loadPost(url) {
    uiStateEl.textContent = "LOADING...";
    httpStatusEl.textContent = "Pending";
    outputPanel.innerHTML = "<p>Fetching payload from remote API...</p>";
    try {
        // FIX 1: Await the Promise returned by fetch()
        const response = await fetch(url);
        httpStatusEl.textContent = `${response.status} ${response.statusText}`;

        // FIX 2: Explicitly reject non-2xx HTTP status codes (e.g., 404, 500)
        if (!response.ok) {
            throw new Error(
                `HTTP Error ${response.status}: Resource could not be retrieved.`,
            );
        }

        // FIX 3: Await JSON stream parsing inside the try boundary
        const data = await response.json();
        uiStateEl.textContent = "SUCCESS";
        outputPanel.innerHTML = `
            <div class="success-box">
                <h3>${data.title}</h3>
                <p>${data.body}</p>
            </div>
        `;
    } catch (error) {
        uiStateEl.textContent = "ERROR";
        if (httpStatusEl.textContent === "Pending") {
            httpStatusEl.textContent = "Network Error";
        }
        outputPanel.innerHTML = `
            <div class="error-box">
                <strong>Request Failed:</strong> ${error.message}
            </div>
        `;
    }
}

document.getElementById("btn-valid").addEventListener("click", () => {
    loadPost("https://jsonplaceholder.typicode.com/posts/1");
});

document.getElementById("btn-not-found").addEventListener("click", () => {
    loadPost("https://jsonplaceholder.typicode.com/posts/999999");
});

document.getElementById("btn-network-fail").addEventListener("click", () => {
    loadPost("https://invalid-domain.scratch2build.local/posts/1");
});
