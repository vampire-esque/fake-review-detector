const reviewText = document.getElementById("reviewText");
const checkBtn = document.getElementById("checkBtn");
const clearBtn = document.getElementById("clearBtn");

const resultBox = document.getElementById("resultBox");
const resultBadge = document.getElementById("resultBadge");
const resultText = document.getElementById("resultText");

// NOTE: abhi dummy logic (frontend only) hai.
// Baad me hum isko backend API (Flask/Streamlit) se connect kar denge.
function detectFake(text) {
  const t = text.toLowerCase();

  // suspicious keywords
  const spamWords = ["buy now", "limited offer", "must buy", "five stars", "best product ever", "hurry", "discount"];
  let score = 0;
  spamWords.forEach(w => {
    if (t.includes(w)) score += 1;
  });

  // too many exclamation marks
  const exCount = (text.match(/!/g) || []).length;
  if (exCount >= 3) score += 2;

  if (text.trim().length < 10) return { label: "warn", msg: "Text too short. Add more details for better detection." };

  if (score >= 3) return { label: "bad", msg: "This review looks suspicious / promotional → likely FAKE." };
  return { label: "ok", msg: "This review looks natural → likely GENUINE." };
}

function showResult(type, title, msg){
  resultBox.classList.remove("hidden");

  resultBadge.className = "badge " + type;
  resultBadge.textContent = title;

  resultText.textContent = msg;
}

checkBtn.addEventListener("click", () => {
  const text = reviewText.value;

  if (!text.trim()) {
    showResult("warn", "⚠️ EMPTY", "Please enter some review text first.");
    return;
  }

  const r = detectFake(text);

  if (r.label === "bad") showResult("bad", "🚨 FAKE REVIEW", r.msg);
  else if (r.label === "ok") showResult("ok", "✅ GENUINE", r.msg);
  else showResult("warn", "⚠️ CHECK", r.msg);
});

clearBtn.addEventListener("click", () => {
  reviewText.value = "";
  resultBox.classList.add("hidden");
});
