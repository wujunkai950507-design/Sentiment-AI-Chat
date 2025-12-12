const chatWindow = document.getElementById("chatWindow");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

// 送出訊息
sendBtn.addEventListener("click", handleSend);
messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSend();
});

function handleSend() {
  const text = messageInput.value.trim();
  if (!text) return;

  addMessage("user", text);
  messageInput.value = "";

  // 模擬呼叫 AI（可改成實際 API）
  simulateSentimentAPI(text);
}

// 新增訊息到視窗
function addMessage(from, text, sentimentInfo) {
  // 移除 placeholder
  if (
    chatWindow.children.length === 1 &&
    chatWindow.children[0].classList.contains("placeholder")
  ) {
    chatWindow.innerHTML = "";
  }

  const row = document.createElement("div");
  row.className = "message-row " + (from === "user" ? "from-user" : "from-ai");

  const meta = document.createElement("div");
  meta.className = "msg-meta";
  meta.textContent =
    (from === "user" ? "你：" : "AI 情緒分析：") +
    " " +
    new Date().toLocaleTimeString("zh-TW", { hour12: false });

  const bubble = document.createElement("div");
  bubble.className = "msg-bubble";
  bubble.textContent = text;

  // 如果是 AI 訊息，附上情緒標籤與分數
  if (from === "ai" && sentimentInfo) {
    const tag = document.createElement("span");
    tag.className = "tag";

    if (sentimentInfo.label === "positive") {
      tag.textContent = "正向";
      tag.classList.add("tag-positive");
    } else if (sentimentInfo.label === "negative") {
      tag.textContent = "負向";
      tag.classList.add("tag-negative");
    } else {
      tag.textContent = "中性";
      tag.classList.add("tag-neutral");
    }

    const score = document.createElement("span");
    score.className = "score";
    score.textContent = `信心分數：${(sentimentInfo.score * 100).toFixed(1)}%`;

    bubble.appendChild(document.createElement("br"));
    bubble.appendChild(tag);
    bubble.appendChild(score);
  }

  row.appendChild(meta);
  row.appendChild(bubble);
  chatWindow.appendChild(row);

  // 捲到最底
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

// ===== 模擬 AI 情緒分析 =====
// 這裡目前是「假 AI」，根據文字關鍵字決定情緒。
// 之後可以改成真正呼叫 API。
function simulateSentimentAPI(text) {
  // 小小延遲，模擬網路請求
  setTimeout(() => {
    const lower = text.toLowerCase();

    let label = "neutral";
    let score = 0.6;

    const positiveWords = ["開心", "期待", "喜歡", "棒", "讚", "good", "great"];
    const negativeWords = ["難過", "壓力", "討厭", "生氣", "糟", "不好", "bad"];

    if (positiveWords.some((w) => text.includes(w))) {
      label = "positive";
      score = 0.9;
    } else if (negativeWords.some((w) => text.includes(w))) {
      label = "negative";
      score = 0.9;
    }

    // 顯示 AI 分析結果
    const infoText =
      label === "positive"
        ? "這句話整體偏正向。"
        : label === "negative"
        ? "這句話整體偏負向。"
        : "這句話情緒較中性。";

    addMessage("ai", infoText, { label, score });
  }, 600);
}

/*
  ===== 如果未來要接真正 AI API，可以在這裡改 =====

  範例流程（偽碼）：

  async function callRealAPI(text) {
    const res = await fetch("你的後端 API 或 HuggingFace 端點", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer 你的KEY" },
      body: JSON.stringify({ inputs: text })
    });

    const data = await res.json();
    const { label, score } = 解析回傳結果;

    addMessage("ai", "AI 分析完成：……", { label, score });
  }

  因為 API key 不能放在前端公開，所以正式版會建議多一個簡單後端來轉發。
*/
