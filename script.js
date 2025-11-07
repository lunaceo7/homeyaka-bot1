const messages = [
  "今日も生きててえらい 🌱",
  "がんばったね、知ってるよ。",
  "何もできなかった日も、大切な日だよ。",
  "水飲もうね 💧",
  "その気持ち、ちゃんとわかるよ。",
  "やわらかい光みたいな人だね。",
  "休むのも才能だよ 😌",
  "呼んでくれてありがとう。",
  "深呼吸ひとつ、どうぞ〜 🍃",
  "それを言葉にできたの、すごいね。"
];

document.getElementById("btn").addEventListener("click", () => {
  const msg = messages[Math.floor(Math.random() * messages.length)];
  document.getElementById("message").textContent = msg;
});
