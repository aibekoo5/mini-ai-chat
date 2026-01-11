const API_BASE = "http://localhost:8000";

export interface RequestData {
  id: number;
  ip_address: string;
  prompt: string;
  response: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export async function fetchRequests(): Promise<RequestData[]> {
  const response = await fetch(`${API_BASE}/requests`);
  if (!response.ok) {
    throw new Error("Failed to fetch requests");
  }
  return response.json();
}

export async function sendPrompt(prompt: string): Promise<string> {
  const response = await fetch(`${API_BASE}/requests`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt }),
  });
  
  if (!response.ok) {
    throw new Error("Failed to send prompt");
  }
  
  const data = await response.json();
  return data.answer;
}
