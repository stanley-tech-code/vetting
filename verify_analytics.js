
const BASE_URL = 'https://betting-i8vggr2s5-stanley-maina-mbuguas-projects.vercel.app';

async function test() {
  console.log("1. Simulate Visit...");
  try {
    const resVisit = await fetch(`${BASE_URL}/api/track`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'visit' })
    });
    console.log("Visit Status:", resVisit.status);
  } catch (e) {
    console.error("Visit Failed:", e.message);
  }

  console.log("2. Simulate Click...");
  try {
    const resClick = await fetch(`${BASE_URL}/api/track`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'click' })
    });
    console.log("Click Status:", resClick.status);
  } catch (e) {
    console.error("Click Failed:", e.message);
  }

  console.log("3. Fetch Stats...");
  try {
    const resStats = await fetch(`${BASE_URL}/api/stats`);
    const data = await resStats.json();
    console.log("Current Stats on Dashboard:", JSON.stringify(data, null, 2));
  } catch (e) {
    console.error("Stats Fetch Failed:", e.message);
  }
}

test();
