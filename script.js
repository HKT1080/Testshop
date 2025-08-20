// Xử lý mua túi mù
let buyState = 0;
document.getElementById("buyBtn").addEventListener("click", () => {
  const resultEl = document.getElementById("buyResult");
  if (buyState === 0) {
    resultEl.textContent = "Bạn có chắc chắn muốn mua không? Nhấn Mua lần nữa để xác nhận.";
    buyState = 1;
  } else {
    // Random tỷ lệ
    let rand = Math.random() * 100;
    let result = "Acc lỏ (chỉ có skin thường)";
    if (rand <= 0.5) {
      result = "Acc VIP trên 5 triệu, nhiều skin xịn!";
    } else if (rand <= 0.5 + 3) {
      result = "Acc có skin 3S";
    } else if (rand <= 0.5 + 3 + 10) {
      result = "Acc có skin 2S";
    }
    resultEl.innerHTML = `Mua thành công!<br>TK: <b>xinchao321</b><br>Mật khẩu: <b>hgeysb1</b><br>Kết quả: ${result}`;
    buyState = 0;
  }
});

// Vòng quay KC
document.getElementById("spinBtn").addEventListener("click", () => {
  const prizes = [16, 40, 90, 120, 240, 560, 700, 1200, 2800, 5000];
  let prize = prizes[Math.floor(Math.random() * prizes.length)];
  document.getElementById("spinResult").textContent = "Bạn nhận được: " + prize + " KC!";
});
