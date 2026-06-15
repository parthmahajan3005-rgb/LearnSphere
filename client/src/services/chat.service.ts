import API from "./api";

export const sendMessage = async (message: string) => {
  let sessionId = localStorage.getItem("sessionId");

  if (!sessionId) {
    sessionId = crypto.randomUUID();
    localStorage.setItem("sessionId", sessionId);
  }

  const res = await API.post("/chat/message", {
    sessionId,
    message,
  });

  return res.data.data;
};