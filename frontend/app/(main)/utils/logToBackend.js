const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const logToBackend = async (level, message, stack) => {
  try {
    await fetch(`${API_URL}/api/log`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        level,
        message,
        stack,
        source: "frontend", 
      }),
    });
  } catch (err) {
    console.error("Failed to send log to backend:", err);
  }
};
