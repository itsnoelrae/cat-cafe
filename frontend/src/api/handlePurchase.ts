import type { MenuItem } from "../../types";

export async function handlePurchase(item: MenuItem) {
  const TEST_TOKEN = "test_token"; // replace with real test token
  try {
    const res = await fetch("http://localhost:8080/api/bits-transaction", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${TEST_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ sku: item.name, amount: item.base_price }),
    });
    const data = await res.json();
    console.log("Purchase response:", data);
  } catch (err) {
    console.error("Failed to trigger purchase:", err);
  }
}
