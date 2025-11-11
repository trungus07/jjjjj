const questions = [
  {
    type: "mcq",
    text: "Câu 1: Khi lực lượng sản xuất phát triển...?",
    options: [
      "A. Quan hệ sản xuất sẽ kìm hãm sự phát triển của lực lượng sản xuất",
      "B. Quan hệ sản xuất sẽ thúc đẩy...",
      "C. Quan hệ sản xuất sẽ không còn tác động...",
      "D. Quan hệ sản xuất sẽ tự động thay đổi"
    ],
    answer: 0
  },
  {
    type: "mcq",
    text: "Câu 2: Yếu tố nào sau đây không thuộc về quan hệ sản xuất?",
    options: [
      "A. Quan hệ sở hữu về tư liệu sản xuất",
      "B. Quan hệ trong tổ chức và quản lý sản xuất",
      "C. Công cụ lao động",
      "D. Quan hệ trong phân phối sản phẩm"
    ],
    answer: 2
  },
  {
    type: "fill",
    text: "Câu 3: Quy luật về sự phù hợp... là quy luật ______ của sự phát triển xã hội",
    answer: "chung nhất"
  },
  {
    type: "fill",
    text: "Câu 4: Lực lượng sản xuất quyết định ______.",
    answer: "quan hệ sản xuất"
  },
  {
    type: "mcq",
    text: "Câu 5: Mối quan hệ biện chứng giữa lực lượng sản xuất và quan hệ sản xuất là gì?",
    options: [
      "A. Quan hệ sản xuất quyết định hoàn toàn...",
      "B. Lực lượng sản xuất quyết định quan hệ sản xuất...",
      "C. Chúng không có mối quan hệ biện chứng nào",
      "D. Quan hệ sản xuất luôn phù hợp và không thay đổi"
    ],
    answer: 1
  },
  {
    type: "mcq",
    text: "Câu 6: Ý nghĩa phương pháp luận của quy luật quan hệ sản xuất phù hợp là gì?",
    options: [
      "A. Chỉ cần phát triển tư liệu sản xuất...",
      "B. Phát triển lực lượng lao động và công cụ lao động",
      "C. Không cần thúc đẩy các thành phần kinh tế",
      "D. Bỏ qua vai trò của công cụ lao động"
    ],
    answer: 1
  },
  {
    type: "mcq",
    text: "Câu 7: Khi quan hệ sản xuất phù hợp với lực lượng sản xuất...",
    options: [
      "A. Quan hệ sản xuất sẽ kìm hãm...",
      "B. Quan hệ sản xuất trở thành 'xiềng xích'...",
      "C. Quan hệ sản xuất trở thành động lực...",
      "D. Quan hệ sản xuất không còn ảnh hưởng..."
    ],
    answer: 2
  },
  {
    type: "mcq",
    text: "Câu 8: Sự tác động trở lại của quan hệ sản xuất diễn ra theo mấy chiều?",
    options: [
      "A. Chỉ một chiều: thúc đẩy",
      "B. Hai chiều: thúc đẩy và kìm hãm",
      "C. Chỉ một chiều: kìm hãm",
      "D. Ba chiều: thúc đẩy, kìm hãm và trung lập"
    ],
    answer: 1
  },
  {
    type: "fill",
    text: "Câu 9: Quan hệ sản xuất phải ___ với trình độ phát triển của lực lượng sản xuất.",
    answer: "phù hợp"
  },
  {
    type: "mcq",
    text: "Câu 10: Vai trò quyết định của lực lượng sản xuất thể hiện qua?",
    options: [
      "A. Quan hệ sản xuất kìm hãm...",
      "B. Lực lượng sản xuất thay đổi kéo theo sự thay đổi...",
      "C. Quan hệ sản xuất là hình thức phát triển...",
      "D. Lực lượng sản xuất là nền tảng..."
    ],
    answer: 1
  },
  {
    type: "mcq",
    text: "Câu 11: Quan hệ sản xuất kìm hãm lực lượng sản xuất khi nào?",
    options: [
      "A. Tạo 'địa bàn' cho lực lượng sản xuất",
      "B. Phù hợp với trình độ phát triển",
      "C. Không phù hợp - kìm hãm, phá hoại",
      "D. Tạo động lực thúc đẩy"
    ],
    answer: 2
  },
  {
    type: "fill",
    text: "Câu 12: Lực lượng sản xuất là nội dung của quá trình sản xuất, mang tính chất ______.",
    answer: "thúc đẩy đổi mới"
  },
  {
    type: "mcq",
    text: "Câu 13: Quy luật nào có ý nghĩa phương pháp luận quan trọng?",
    options: [
      "A. Quy luật cung cầu",
      "B. Quy luật giá trị",
      "C. Quy luật quan hệ sản xuất phù hợp...",
      "D. Quy luật cạnh tranh"
    ],
    answer: 2
  },
  {
    type: "mcq",
    text: "Câu 14: Mô hình kinh tế nào thể hiện sự vận dụng quy luật trên ở Việt Nam?",
    options: [
      "A. Kinh tế thị trường tự do",
      "B. Kinh tế kế hoạch hóa tập trung",
      "C. Kinh tế thị trường định hướng xã hội chủ nghĩa",
      "D. Kinh tế hỗn hợp"
    ],
    answer: 2
  },
  {
    type: "fill",
    text: "Câu 15: Muốn xóa bỏ quan hệ sản xuất cũ phải căn cứ vào ______ của lực lượng sản xuất.",
    answer: "Trình độ phát triển"
  }
];

document.getElementById("startBtn").onclick = () => {
  document.getElementById("home").style.display = "none";
  document.getElementById("quiz").style.display = "block";
  loadQuestions();
};

function loadQuestions() {
  const container = document.getElementById("questionContainer");
  questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.className = "question";
    div.innerHTML = `<p>${q.text}</p>`;
    if (q.type === "mcq") {
      q.options.forEach((opt, idx) => {
        div.innerHTML += `<label><input type="radio" name="q${i}" value="${idx}"> ${opt}</label><br>`;
      });
    } else {
      div.innerHTML += `<input type="text" name="q${i}" />`;
    }
    container.appendChild(div);
  });
}

document.getElementById("submitBtn").onclick = () => {
  let score = 0;
  questions.forEach((q, i) => {
    if (q.type === "mcq") {
      const selected = document.querySelector(`input[name="q${i}"]:checked`);
      if (selected && parseInt(selected.value) === q.answer) score++;
    } else {
      const input =