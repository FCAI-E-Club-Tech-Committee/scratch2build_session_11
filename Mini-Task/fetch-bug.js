/**
 * Scratch2Build Week 6 — Session 11 Diagnostic Mini-Task
 *
 * INTENTIONAL BUGS IN THIS FILE:
 * 1. Missing `await` before `fetch()` and `response.json()`, causing `[objectPromise]` bugs.
 * 2. Missing `if (!response.ok)` guard — `fetch()` resolves on HTTP 404/500 instead of throwing!
 * 3. Missing `try / catch / finally` error boundary so network failures crash unhandled
 * and leave `UI State` stuck on "LOADING...".
 */

const uiStateEl = document.getElementById("ui-state");
const httpStatusEl = document.getElementById("http-status");
const outputPanel = document.getElementById("output-panel");

async function loadPost(url) {
    uiStateEl.textContent = "LOADING...";
    httpStatusEl.textContent = "Pending";
    outputPanel.innerHTML = "<p>Fetching payload from remote API...</p>";

    try {
        const response = await fetch(url);
        httpStatusEl.textContent = response.status;

        if (!response.ok) {
            throw new Error(`Request failed with HTTP ${response.status}`);
        }

        const data = await response.json();
        const successBox = document.createElement("div");
        const title = document.createElement("h3");
        const body = document.createElement("p");

        successBox.className = "success-box";
        title.textContent = data.title;
        body.textContent = data.body;
        successBox.append(title, body);
        outputPanel.replaceChildren(successBox);
        uiStateEl.textContent = "SUCCESS";
    } catch (error) {
        if (httpStatusEl.textContent === "Pending") {
            httpStatusEl.textContent = "Unavailable";
        }

        uiStateEl.textContent = "ERROR";

        const errorBox = document.createElement("div");
        errorBox.className = "error-box";
        errorBox.textContent =
            error && typeof error === "object" && "message" in error
                ? error.message
                : String(error);
        outputPanel.replaceChildren(errorBox);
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
