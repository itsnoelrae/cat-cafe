export async function getTestAuth(role: "viewer" | "broadcaster" = "viewer") {
  const res = await fetch(`https://localhost:8080/dev/test-token?role=${role}`);
  return res.json();
}
