/**
 * Scratch2Build Week 6 — Session 11 Diagnostic Mini-Task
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
      throw new Error(`HTTP ${response.status}: Failed to load post.`);
    }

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
        <p>${error.message}</p>
      </div>
    `;
    console.error(error);
  } finally {
    console.log(uiStateEl.textContent === "SUCCESS" ? "success" : "error");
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