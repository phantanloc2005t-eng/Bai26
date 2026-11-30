
// ==========================================
// 1. LẤY CÁC PHẦN TỬ HTML
// ==========================================

const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");
const levelElement = document.getElementById("level");
const levelInfo = document.getElementById("levelInfo");

const arena = document.getElementById("arena");
const target = document.getElementById("target");

const startBtn = document.getElementById("startBtn");
const colorBtn = document.getElementById("colorBtn");
const playerBtn = document.getElementById("playerBtn");

const playerName = document.getElementById("playerName");
const playerInfo = document.getElementById("playerInfo");

const timeInput = document.getElementById("timeInput");
const message = document.getElementById("message");
const result = document.getElementById("result");

const leaderboardBody =
    document.getElementById("leaderboardBody");


// ==========================================
// 2. KHAI BÁO BIẾN
// ==========================================

let score = 0;
let timeLeft = 30;

let currentLevel = 1;
let levelScore = 0;

let gameRunning = false;

let countdown;
let moveInterval;

// Mã sinh viên
const studentID = "MSSV: 231A010497";

// Điểm cần đạt để chuyển Level
const LEVEL_THRESHOLD = 11;

// Cấu hình tốc độ từng Level
const levelSettings = {
    1: {
        speed: 1800,
        name: "Chậm"
    },

    2: {
        speed: 1100,
        name: "Trung bình"
    },

    3: {
        speed: 550,
        name: "Nhanh"
    }
};


// ==========================================
// 3. DI CHUYỂN MỤC TIÊU NGẪU NHIÊN
// ==========================================

function moveTarget() {

    const maxX = arena.clientWidth - target.offsetWidth;
    const maxY = arena.clientHeight - target.offsetHeight;

    const randomX =
        Math.floor(Math.random() * (maxX + 1));

    const randomY =
        Math.floor(Math.random() * (maxY + 1));

    target.style.left = randomX + "px";
    target.style.top = randomY + "px";
}


// ==========================================
// 4. HIỂN THỊ THÔNG TIN LEVEL
// ==========================================

function updateLevelInfo() {

    levelElement.textContent = currentLevel;

    if (currentLevel < 3) {

        levelInfo.textContent =
            "Level " + currentLevel +
            " - Tốc độ " +
            levelSettings[currentLevel].name +
            " (" + levelScore + "/11)";

    } else {

        levelInfo.textContent =
            "Level 3 - Tốc độ nhanh (" +
            levelScore + "/11)";

    }
}


// ==========================================
// 5. THAY ĐỔI TỐC ĐỘ THEO LEVEL
// ==========================================

function changeLevelSpeed() {

    // Xóa bộ đếm di chuyển cũ
    clearInterval(moveInterval);

    // Lấy tốc độ của Level hiện tại
    const speed = levelSettings[currentLevel].speed;

    // Tự động di chuyển mục tiêu
    moveInterval = setInterval(function() {

        if (gameRunning) {
            moveTarget();
        }

    }, speed);

}


// ==========================================
// 6. CHUYỂN LEVEL
// ==========================================

function checkLevel() {

    if (
        levelScore >= LEVEL_THRESHOLD &&
        currentLevel < 3
    ) {

        currentLevel++;

        levelScore = 0;

        updateLevelInfo();

        // Thay đổi tốc độ
        changeLevelSpeed();

        // Hiển thị thông báo
        message.textContent =
            "🎉 CHÚC MỪNG! LEVEL " +
            currentLevel;

        message.style.display = "block";

        // Ẩn thông báo sau 1 giây
        setTimeout(function() {

            if (gameRunning) {
                message.style.display = "none";
            }

        }, 1000);

    } else {

        updateLevelInfo();

    }

}


// ==========================================
// 7. BẮT ĐẦU TRÒ CHƠI
// ==========================================

function startGame() {

    const selectedTime = Number(timeInput.value);

    // Kiểm tra thời gian
    if (
        !Number.isInteger(selectedTime) ||
        selectedTime < 1 ||
        selectedTime > 300
    ) {

        alert(
            "Vui lòng nhập thời gian từ 1 đến 300 giây!"
        );

        timeInput.focus();
        return;

    }

    // Reset dữ liệu
    score = 0;
    timeLeft = selectedTime;

    currentLevel = 1;
    levelScore = 0;

    gameRunning = true;

    // Hiển thị dữ liệu
    scoreElement.textContent = score;
    timerElement.textContent = timeLeft;

    result.textContent = "";

    updateLevelInfo();

    // Hiển thị mục tiêu
    target.style.display = "block";

    message.style.display = "none";

    moveTarget();

    // Khóa cài đặt khi chơi
    startBtn.disabled = true;
    colorBtn.disabled = true;
    timeInput.disabled = true;
    playerName.disabled = true;
    playerBtn.disabled = true;

    startBtn.textContent = "Đang chơi...";

    // Bắt đầu tốc độ Level 1
    changeLevelSpeed();

    // Đếm ngược thời gian
    countdown = setInterval(function() {

        timeLeft--;

        timerElement.textContent = timeLeft;

        if (timeLeft <= 0) {

            endGame();

        }

    }, 1000);

}


// ==========================================
// 8. CLICK TRÚNG MỤC TIÊU
// ==========================================

target.addEventListener("click", function(event) {

    if (!gameRunning) {
        return;
    }

    event.stopPropagation();

    // Tăng tổng điểm
    score++;

    // Tăng điểm Level hiện tại
    levelScore++;

    scoreElement.textContent = score;

    // Di chuyển mục tiêu
    moveTarget();

    // Kiểm tra điều kiện chuyển Level
    checkLevel();

});


// ==========================================
// 9. ĐỔI MÀU NỀN NGẪU NHIÊN
// ==========================================

colorBtn.addEventListener("click", function() {

    const colors = [
        "#d4e7f9",
        "#ffcdd2",
        "#c8e6c9",
        "#fff9c4",
        "#e1bee7",
        "#b2dfdb",
        "#ffe0b2",
        "#bbdefb",
        "#f8bbd0"
    ];

    const randomIndex =
        Math.floor(Math.random() * colors.length);

    arena.style.backgroundColor =
        colors[randomIndex];

});


// ==========================================
// 10. HIỂN THỊ / ẨN MÃ SINH VIÊN
// ==========================================

playerBtn.addEventListener("click", function() {

    if (playerInfo.textContent === "") {

        playerInfo.textContent = studentID;

        playerBtn.textContent = "Ẩn thông tin";

    } else {

        playerInfo.textContent = "";

        playerBtn.textContent = "👤 Người chơi";

    }

});


// ==========================================
// 11. LƯU TOP 5 NGƯỜI CHƠI
// ==========================================

function saveLeaderboard() {

    const name =
        playerName.value.trim() || "Người chơi";

    // Tạo thông tin người chơi
    const newPlayer = {
        name: name,
        studentID: studentID,
        score: score,
        date: new Date().toLocaleDateString("vi-VN")
    };

    let leaderboard = [];

    // Đọc dữ liệu đã lưu
    try {

        leaderboard = JSON.parse(
            localStorage.getItem("clickSpeedTop5")
        ) || [];

        if (!Array.isArray(leaderboard)) {
            leaderboard = [];
        }

    } catch (error) {

        leaderboard = [];

    }

    // Thêm người chơi mới
    leaderboard.push(newPlayer);

    // Sắp xếp điểm từ cao xuống thấp
    leaderboard.sort(function(a, b) {

        return b.score - a.score;

    });

    // Chỉ giữ lại 5 người chơi tốt nhất
    leaderboard = leaderboard.slice(0, 5);

    // Lưu vào Local Storage
    localStorage.setItem(
        "clickSpeedTop5",
        JSON.stringify(leaderboard)
    );

    // Cập nhật bảng
    displayLeaderboard();

}


// ==========================================
// 12. HIỂN THỊ BẢNG XẾP HẠNG
// ==========================================

function displayLeaderboard() {

    let leaderboard = [];

    try {

        leaderboard = JSON.parse(
            localStorage.getItem("clickSpeedTop5")
        ) || [];

        if (!Array.isArray(leaderboard)) {
            leaderboard = [];
        }

    } catch (error) {

        leaderboard = [];

    }

    leaderboardBody.innerHTML = "";

    if (leaderboard.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 3;
        cell.textContent = "Chưa có dữ liệu người chơi";

        row.appendChild(cell);
        leaderboardBody.appendChild(row);

        return;

    }

    leaderboard.forEach(function(player, index) {

        const row = document.createElement("tr");

        const rankCell = document.createElement("td");
        const nameCell = document.createElement("td");
        const scoreCell = document.createElement("td");

        rankCell.textContent = index + 1;
        nameCell.textContent = player.name;
        scoreCell.textContent = player.score;

        row.appendChild(rankCell);
        row.appendChild(nameCell);
        row.appendChild(scoreCell);

        leaderboardBody.appendChild(row);

    });

}


// ==========================================
// 13. KẾT THÚC TRÒ CHƠI
// ==========================================

function endGame() {

    gameRunning = false;

    // Dừng tất cả bộ đếm
    clearInterval(countdown);
    clearInterval(moveInterval);

    // Ẩn mục tiêu
    target.style.display = "none";

    // Hiện thông báo
    message.textContent = "⏰ ĐÃ HẾT THỜI GIAN!";
    message.style.display = "block";

    // Khóa các thao tác trò chơi
    colorBtn.disabled = true;
    timeInput.disabled = true;
    playerName.disabled = true;
    playerBtn.disabled = true;

    // Cho phép chơi lại
    startBtn.disabled = false;
    startBtn.textContent = "Chơi lại";

    // Lưu kết quả
    saveLeaderboard();

    // Hiển thị tổng điểm
    result.textContent =
        "🎉 Trò chơi kết thúc! " +
        "Bạn đạt được tổng cộng " +
        score + " điểm!";

}


// ==========================================
// 14. SỰ KIỆN NÚT BẮT ĐẦU
// ==========================================

startBtn.addEventListener("click", function() {

    if (!gameRunning) {

        startGame();

    }

});


// ==========================================
// 15. HIỂN THỊ TOP 5 KHI MỞ TRANG
// ==========================================

displayLeaderboard();
