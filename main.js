// เล่นเสียง
function playAudio(file) {
  const audio = new Audio(file);
  audio.play();
}

// เล่นเสียงเมื่อคลิกตัวพยัญชนะ
const consonantCells = document.querySelectorAll('.consonant');
consonantCells.forEach(cell => {
  cell.style.cursor = 'pointer';
  cell.title = 'คลิกเพื่อฟังเสียง';
  cell.addEventListener('click', () => {
    const letter = cell.querySelector('.letter')?.textContent.trim();
    if (letter) {
      playAudio(`audio/${letter}.mp3`);
    }
  });
});

// วาดตัวอักษร
const canvas = document.getElementById("drawArea");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let drawing = false;

  canvas.addEventListener("mousedown", () => drawing = true);
  canvas.addEventListener("mouseup", () => drawing = false);
  canvas.addEventListener("mousemove", draw);

  function draw(e) {
    if (!drawing) return;
    ctx.fillStyle = "black";
    ctx.fillRect(e.offsetX, e.offsetY, 2, 2);
  }
}

function clearCanvas() {
  if (canvas) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

// ระบบอัดเสียง
let mediaRecorder;
let audioChunks = [];

async function startRecording() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  mediaRecorder = new MediaRecorder(stream);
  mediaRecorder.ondataavailable = e => audioChunks.push(e.data);
  mediaRecorder.onstop = () => {
    const audioBlob = new Blob(audioChunks, { type: 'audio/mp3' });
    const audioUrl = URL.createObjectURL(audioBlob);
    document.getElementById("playback").src = audioUrl;
    audioChunks = [];
  };
  mediaRecorder.start();
}

function stopRecording() {
  if (mediaRecorder) mediaRecorder.stop();
}