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

    // BUG 1: Missing `await` keyword on fetch()
    try {
        const response = await fetch(url);
        // BUG 2: No check for `response.ok` (HTTP status 200-299).
        // When clicking Button 2 (HTTP 404), fetch() does NOT reject automatically!
        if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
        }

        httpStatusEl.textContent = response.status;

       // BUG 3: Missing `await` on response.json() and no `try / catch / finally` block
       const data = await response.json();
       uiStateEl.textContent = "SUCCESS";
       outputPanel.innerHTML = `
         <div class="success-box">
           <h3>${data.title}</h3>
           <p>${data.body}</p>
         </div>
        `;
    }
    catch(error) {
        uiStateEl.textContent = "ERROR";
        outputPanel.innerHTML = `
          <div class="error-box">
            <h3>Failed to load post</h3>
            <p>${error.message}</p>
          </div>
        `;
    }
    finally {
        if (uiStateEl.textContent === "LOADING...") {
            uiStateEl.textContent = "IDLE";
        }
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
