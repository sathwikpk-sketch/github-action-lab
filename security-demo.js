// Classroom static analysis example (remediated version - Example 13, Step 4).
// The original vulnerable version is kept as text in docs/security-demo.vulnerable.js.txt
function processInput(input) {
  const value = Number(input);
  if (!Number.isFinite(value)) {
    throw new Error("Invalid numeric input");
  }
  return value;
}

module.exports = { processInput };
