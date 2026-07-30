const API = "https://logsentinel-backend-zesq.onrender.com/api/logs";

export async function sendLog(level, source, message) {
  try {
    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        level,
        source,
        message,
      }),
    });
  } catch (error) {
    console.error("Failed to send log:", error);
  }
}