const periods = [
    { p: "1", t: "7.50-8.30" }, { p: "2", t: "8.30-9.10" },
    { p: "3", t: "9.10-9.50" }, { p: "4", t: "9.50-10.30" },
    { p: "Int", t: "10.30-10.50", inv: true },
    { p: "5", t: "10.50-11.30" }, { p: "6", t: "11.30-12.10" },
    { p: "7", t: "12.10-12.50" }, { p: "8", t: "12.50-1.30" }
];

document.addEventListener('DOMContentLoaded', () => {
    updateSystemDate();
    loadProfile();
    loadDayTable();
    loadLessons();
});

// 1. தன்னிச்சையாக திகதி மற்றும் கிழமையை மாற்றுதல்
function updateSystemDate() {
    const now = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    const dateString = now.toLocaleDateString('ta-LK', options);
    document.getElementById('fullDateDisp').innerText = dateString;

    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const todayName = dayNames[now.getDay()];

    if (todayName !== "Saturday" && todayName !== "Sunday") {
        document.getElementById('daySelect').value = todayName;
    }
}

// 2. Profile தகவல்களைச் சேமித்தல்
function saveProfile() {
    localStorage.setItem('sl_sch', document.getElementById('schInput').value);
    localStorage.setItem('sl_tit', document.getElementById('titleSelect').value);
    localStorage.setItem('sl_teach', document.getElementById('teachInput').value);
    loadProfile();
    alert("Profile வெற்றிகரமாகச் சேமிக்கப்பட்டது!");
}

function loadProfile() {
    const s = localStorage.getItem('sl_sch') || "பாடசாலை பெயர்";
    const t = (localStorage.getItem('sl_tit') || "") + " " + (localStorage.getItem('sl_teach') || "பெயர்");
    document.getElementById('schoolDisp').innerText = s;
    document.getElementById('teacherDisp').innerText = "ஆசிரியர்: " + t;
}

// 3. அந்தந்த நாளுக்கான அட்டவணையைத் திரையில் காட்டுதல்
function loadDayTable() {
    const day = document.getElementById('daySelect').value;
    const tbody = document.getElementById('ttBody');
    tbody.innerHTML = '';
    const savedData = JSON.parse(localStorage.getItem('tt_v2_' + day));

    periods.forEach((item, i) => {
        const row = document.createElement('tr');
        if(item.inv) row.className = 'interval-row';
        const content = savedData ? savedData[i] : (item.inv ? "இடைவேளை" : "பாடம்/தரம்/பிரிவு");
        row.innerHTML = `
            <td>${item.p}</td>
            <td>${item.t}</td>
            <td contenteditable="${!item.inv}" class="edit-cell">${content}</td>
        `;
        tbody.appendChild(row);
    });
}

// 4. அட்டவணையைச் சேமித்தல்
function saveDayTable() {
    const day = document.getElementById('daySelect').value;
    const data = Array.from(document.querySelectorAll('.edit-cell')).map(c => c.innerText);
    localStorage.setItem('tt_v2_' + day, JSON.stringify(data));
    alert(day + " அட்டவணை சேமிக்கப்பட்டது!");
}

// 5. அன்றைய முக்கிய பாடத் தலைப்புகள்
function saveDailyLessons() {
    const l1 = document.getElementById('lesson1').value;
    const l2 = document.getElementById('lesson2').value;
    const l3 = document.getElementById('lesson3').value;
    localStorage.setItem('daily_lessons', JSON.stringify([l1, l2, l3]));
    alert("இன்றைய பாடங்கள் சேமிக்கப்பட்டன!");
}

function loadLessons() {
    const data = JSON.parse(localStorage.getItem('daily_lessons'));
    if(data) {
        document.getElementById('lesson1').value = data[0];
        document.getElementById('lesson2').value = data[1];
        document.getElementById('lesson3').value = data[2];
    }
}