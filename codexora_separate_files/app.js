const codeEl = document.getElementById("code");
const outputEl = document.getElementById("output");
const debugEl = document.getElementById("debugResult");
const statusEl = document.getElementById("runStatus");
const runBtn = document.getElementById("runBtn");
let pyodidePromise;

async function getPython() {
  if (!pyodidePromise) {
    statusEl.textContent = "Loading Python…";
    pyodidePromise = loadPyodide();
  }
  return pyodidePromise;
}

runBtn.addEventListener("click", async () => {
  runBtn.disabled = true;
  outputEl.textContent = "";
  statusEl.textContent = "Running…";
  try {
    const py = await getPython();
    let printed = [];
    py.setStdout({ batched: (text) => printed.push(text) });
    py.setStderr({ batched: (text) => printed.push(text) });
    await py.runPythonAsync(codeEl.value);
    outputEl.textContent = printed.join("") || "(Program finished with no printed output.)";
    statusEl.textContent = "Finished";
  } catch (err) {
    outputEl.textContent = String(err);
    statusEl.textContent = "Error";
  } finally {
    runBtn.disabled = false;
  }
});

document.getElementById("debugBtn").addEventListener("click", () => {
  const source = codeEl.value;
  const hints = [];
  if (!source.trim()) hints.push("Add some Python code before running the debugger.");
  if (/\bprint\s+[^ (]/.test(source)) hints.push("Use parentheses with print: print('Hello').");
  if (/\bif\b.*[^:]$|\b(for|while|def|class|elif|else|try|except)\b[^\n]*[^:]\s*(?:#.*)?$/m.test(source))
    hints.push("Check that statements such as if, for, while, and def end with a colon (:).");
  if (/=\s*==|\bif\s+\w+\s*=\s*/.test(source)) hints.push("Inside a condition, use == to compare values; = assigns a value.");
  if (/\binput\s*\([^)]*\)\s*[+*-]\s*\d/.test(source)) hints.push("input() returns text. Convert numeric input with int() or float() before arithmetic.");
  if (/\b(?:machine|Pin|PWM)\b/.test(source)) hints.push("This browser runner uses standard Python via Pyodide; MicroPython hardware features are not available.");
  if (/\b(open|exec|eval)\s*\(/.test(source)) hints.push("Be careful with file access and dynamic execution. Only run code you understand.");
  if (!hints.length) {
    debugEl.innerHTML = '<p class="good"><b>No obvious beginner-level issues detected.</b></p><p>This is a basic hint checker, not a full AI code review. Try running your program to see any actual errors.</p>';
  } else {
    debugEl.innerHTML = "<b>Suggestions to check:</b><ul>" + hints.map(h => "<li>" + escapeHTML(h) + "</li>").join("") + "</ul><p class='muted'>These are suggestions, not guaranteed fixes. Run your code to inspect the actual result.</p>";
  }
});

document.getElementById("clearBtn").addEventListener("click", () => {
  codeEl.value = "";
  outputEl.textContent = "Your program output will appear here…";
  debugEl.textContent = "Editor cleared. Add code and try again.";
  statusEl.textContent = "Ready";
});

function escapeHTML(value) {
  return value.replace(/[&<>"]/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
}
