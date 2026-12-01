const password = process.env.LAB_PASSWORD;

if (!password) {
  console.error("Secret is missing");
  process.exit(1);
}

console.log("Secret is available");
