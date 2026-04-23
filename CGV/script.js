const correctPasswords = ["cortis", "maianh", "242008"]; 
const googleAppsScriptURL = "https://script.google.com/macros/s/AKfycbxcOfDHZ7dgxM1S2FjsvYRSN8niHQfCmpuRiMMCLLkdpshD9-Jts1Ofao8tzkUKm9SkRQ/exec"; 

const cgvMovies = [
    { title: "Phí Phông"},
    { title: "Anh Hùng"},
    { title: "Mèo Siêu Quậy"},
    { title: "Cá con cau có"}
];
let selectedMovie = "";

function acceptWarning() {
    // 1. Ẩn màn hình cảnh báo
    document.getElementById('step0-warning').classList.remove('active');
    document.getElementById('step0-warning').classList.add('hidden');
    
    // 2. Bật màn hình Loading
    const loadingScreen = document.getElementById('loading-screen');
    loadingScreen.style.display = 'flex'; 
    
    // Đợi 10 mili-giây để trình duyệt nhận diện display:flex rồi mới tăng opacity (tạo hiệu ứng mờ dần)
    setTimeout(() => {
        loadingScreen.style.opacity = '1';
    }, 10);

    // 3. Giữ màn hình Loading trong 2.5 giây, sau đó chuyển sang nhập mật khẩu
    setTimeout(() => {
        loadingScreen.style.opacity = '0'; // Làm mờ màn hình loading
        
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            // Hiện màn hình nhập mật khẩu
            document.getElementById('step1-security').classList.remove('hidden');
            document.getElementById('step1-security').classList.add('active');
        }, 800); 
        
    }, 2500); 
}

function switchScreen(hideId, showId) {
    document.getElementById(hideId).classList.remove('active');
    document.getElementById(showId).classList.add('active');
}

function checkAnswer() {
    const input = document.getElementById('answer-input').value.toLowerCase().trim();
    const errorMsg = document.getElementById('error-msg');
    
    if (correctPasswords.includes(input)) {
        errorMsg.classList.add('hidden');
        switchScreen('step1-security', 'step2-message');
        startMessageAnimation();
    } else {
        errorMsg.classList.remove('hidden');
    }
}

// 2. Chữ Xin chào (ngoài) hiện trước, Khung nội dung hiện sau
function startMessageAnimation() {
    const greeting = document.getElementById('greeting-text');
    const card = document.getElementById('message-card');
    const buttons = document.getElementById('action-buttons');

    // Mới đầu chỉ cho chữ Xin chào sẵn sàng hiện
    greeting.classList.remove('hidden');

    // 1. Chữ "Xin chào" từ từ bay lên và hiện rõ (Giây thứ 0.5)
    setTimeout(() => { 
        greeting.classList.add('show'); 
    }, 500);

    // 2. Chữ "Xin chào" mờ dần và trôi đi mất (Giây thứ 3.0)
    setTimeout(() => { 
        greeting.classList.add('fade-out-up'); 
    }, 3000);

    // 3. Khung thư chính bắt đầu nổi lên nhè nhẹ (Giây thứ 4.5 - khi Xin chào đã biến mất)
    setTimeout(() => { 
        card.classList.remove('hidden');
        // Phải đợi 10ms để trình duyệt kịp gỡ bỏ display:none rồi mới kích hoạt hiệu ứng
        setTimeout(() => { 
            card.classList.add('show'); 
        }, 10);
    }, 4500);

    // 4. Các nút bấm Đồng ý / Từ chối hiện ra (Giây thứ 8.0 - để họ kịp đọc chữ)
    setTimeout(() => { 
        buttons.classList.remove('hidden');
        // Có thể thêm hiệu ứng mờ ảo cho nút nếu muốn, hoặc chỉ để hiện bình thường
    }, 8000); 
}

function chooseDecline() {
    switchScreen('step2-message', 'step-decline');
    sendDataToGoogle("Từ chối", "-", "-");
}

function chooseAgree() {
    switchScreen('step2-message', 'step3-movies');
    renderMovies();
}

function renderMovies() {
    const container = document.getElementById('movie-list');
    container.innerHTML = "";
    cgvMovies.forEach(movie => {
        const div = document.createElement('div');
        div.className = 'movie-card';
        div.innerHTML = `<h3>${movie.title}</h3><p> ${movie.time}</p>`;
        div.onclick = () => {
            selectedMovie = `${movie.title} (${movie.time})`;
            switchScreen('step3-movies', 'step4-form');
        };
        container.appendChild(div);
    });
}

document.getElementById('pickup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const location = document.getElementById('location').value;
    const time = document.getElementById('time').value;
    const btn = document.getElementById('submit-btn');
    btn.innerText = "Đang gửi...";
    btn.disabled = true;
    sendDataToGoogle(selectedMovie, location, time);
});

function sendDataToGoogle(movie, location, time) {
    if (googleAppsScriptURL === "THAY_URL_CỦA_BẠN") {
        if(movie !== "Từ chối") switchScreen('step4-form', 'step-final');
        return;
    }
    // Logic fetch API...
}

flatpickr("#time", {
    enableTime: true,           // Bật chọn giờ
    dateFormat: "d/m/Y - H:i",  // Định dạng: Ngày/Tháng/Năm - Giờ:Phút
    time_24hr: true,            // Dùng 24h cho đúng chuẩn Việt Nam
    locale: "vn",               // Chuyển ngôn ngữ sang tiếng Việt
    minDate: "today",           // Không cho chọn ngày đã qua
    disableMobile: "true",      // Ép dùng giao diện này trên cả điện thoại (đẹp hơn mặc định)
    placeholder: "Nhấn để chọn ngày giờ",
    // Hiệu ứng khi mở lịch
    onOpen: function() {
        console.log("Đang chọn thời gian đón...");
    }
});

function sendDataToGoogle(movie, location, time) {
    const finalScreen = 'step-final';
    const currentScreen = 'step4-form';

    // TRƯỜNG HỢP 1: Nếu bạn chưa dán link Google Apps Script (Chế độ chạy thử)
    if (googleAppsScriptURL === "THAY_URL_CỦA_BẠN" || googleAppsScriptURL === "") {
        console.log("Dữ liệu thử nghiệm:", { movie, location, time });
        
        // Tạo hiệu ứng chờ giả lập 1.5 giây cho giống thật rồi chuyển màn hình
        setTimeout(() => {
            if(movie !== "Từ chối") {
                switchScreen(currentScreen, finalScreen);
            }
        }, 1500);
        return;
    }

    // TRƯỜNG HỢP 2: Gửi dữ liệu thật sự lên Google Sheets
    const formData = new FormData();
    formData.append("movie", movie);
    formData.append("location", location);
    formData.append("time", time);

    // Sử dụng cơ chế fetch với thời gian chờ (timeout) để tránh bị kẹt
    fetch(googleAppsScriptURL, {
        method: "POST",
        mode: "no-cors", // Thêm dòng này để tránh lỗi chặn CORS trên một số trình duyệt
        body: formData
    })
    .then(() => {
        // Sau khi gửi xong (hoặc kể cả khi không lấy được phản hồi do no-cors)
        // Chúng ta vẫn chuyển màn hình để người dùng không bị đợi
        if(movie !== "Từ chối") {
            switchScreen(currentScreen, finalScreen);
        }
    })
    .catch(error => {
        console.error('Lỗi gửi dữ liệu:', error);
        // Nếu lỗi, vẫn cho họ qua màn hình cuối nhưng báo nhẹ vào console
        if(movie !== "Từ chối") {
            switchScreen(currentScreen, finalScreen);
        }
    });
}