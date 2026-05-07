// Simpen data progres sementara
let stateApp = {
    nama: "Siswa",
    password: "",
    waktuLogin: "",
    xp: 40
};

// --- FUNGSI LOGIN ---
function cekAkses() {
    const nama = document.getElementById('userMasuk').value;
    const pass = document.getElementById('passMasuk').value;

    if (nama && pass) {
        stateApp.nama = nama;
        stateApp.password = pass;
        stateApp.waktuLogin = new Date().toLocaleString();
        document.getElementById('namaUser').innerText = nama;
        
        // Animasi nutup pintu login
        document.getElementById('loginGate').classList.add('opacity-0', 'pointer-events-none');
        document.getElementById('appBody').classList.remove('hidden');
        
        tarikMateriAPI(); // Panggil materi
        loadKuis(); // Load kuis
    } else {
        alert("Waduh kamu belum isi dulu dong NISN sama passwordnya!");
    }
}

// --- DARK MODE LOGIC ---
// feat: tambah dark mode - implementasi toggle dark mode
const tombolTema = document.getElementById('saklarTema');
if (tombolTema) {
    tombolTema.onclick = () => {
        document.documentElement.classList.toggle('dark');
        const isDark = document.documentElement.classList.contains('dark');
        tombolTema.innerText = isDark ? "☀️ MODE TERANG" : "🌙 MODE GELAP";
    };
}

// --- LOAD KUIS ---
// feat: tambah halaman materi - menambahkan fungsi untuk halaman materi
let currentQuestion = 0;
let score = 0;
const questions = [
    {
        question: "Apa nama ibu kota Indonesia?",
        options: ["Jakarta", "Surabaya", "Bandung", "Medan"],
        answer: "Jakarta"
    },
    {
        question: "Siapa presiden pertama Indonesia?",
        options: ["Soekarno", "Soeharto", "Joko Widodo", "Megawati"],
        answer: "Soekarno"
    },
    {
        question: "Apa nama gunung tertinggi di Indonesia?",
        options: ["Gunung Semeru", "Gunung Rinjani", "Gunung Kerinci", "Gunung Jayawijaya"],
        answer: "Gunung Jayawijaya"
    },
    {
        question: "Apa mata uang resmi Indonesia?",
        options: ["Rupiah", "Dollar", "Euro", "Yen"],
        answer: "Rupiah"
    },
    {
        question: "Kapan Indonesia merdeka?",
        options: ["1945", "1940", "1950", "1960"],
        answer: "1945"
    }
];

function loadKuis() {
    currentQuestion = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    const container = document.getElementById('kuisContainer');
    if (container && currentQuestion < questions.length) {
        const q = questions[currentQuestion];
        container.innerHTML = `
            <div class="space-y-4">
                <div class="text-lg font-bold">Pertanyaan ${currentQuestion + 1} dari ${questions.length}</div>
                <p class="font-bold text-xl">${q.question}</p>
                <div class="space-y-2">
                    ${q.options.map((option, index) => `
                        <label class="block">
                            <input type="radio" name="answer" value="${option}" class="mr-2">
                            ${option}
                        </label>
                    `).join('')}
                </div>
                <button onclick="checkAnswer()" class="mt-4 px-6 py-2 bg-[#C8A383] text-black font-black rounded-2xl">JAWAB</button>
            </div>
        `;
    } else if (container) {
        showResult();
    }
}

function checkAnswer() {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (selected) {
        if (selected.value === questions[currentQuestion].answer) {
            score++;
        }
        currentQuestion++;
        showQuestion();
    } else {
        alert("Pilih jawaban dulu!");
    }
}

function showResult() {
    const container = document.getElementById('kuisContainer');
    if (container) {
        const percentage = (score / questions.length) * 100;
        let message = "";
        if (score === questions.length) {
            message = "Selamat! Kamu benar semua! 🎉";
        } else if (score === 0) {
            message = "Semangat! Belajar terus ya, kamu pasti bisa! 💪";
        } else {
            message = "Bagus! Terus belajar untuk hasil yang lebih baik!";
        }
        container.innerHTML = `
            <div class="text-center space-y-4">
                <h3 class="text-2xl font-black">Hasil Kuis</h3>
                <p class="text-4xl font-bold">Skor: ${score}/${questions.length} (${percentage.toFixed(0)}%)</p>
                <p class="text-lg">${message}</p>
                <button onclick="loadKuis()" class="px-6 py-2 bg-[#C8A383] text-black font-black rounded-2xl">ULANGI KUIS</button>
            </div>
        `;
        nambahXP(score * 5); // XP berdasarkan skor
    }
}

// --- KELUAR ---
function keluar() {
    document.getElementById('loginGate').classList.remove('opacity-0', 'pointer-events-none');
    document.getElementById('appBody').classList.add('hidden');
    // Reset form
    document.getElementById('userMasuk').value = '';
    document.getElementById('passMasuk').value = '';
}

// --- PROFILE ---
function pindah(tab) {
    document.querySelectorAll('.page-item').forEach(p => p.classList.add('hidden'));
    document.getElementById(`view-${tab}`).classList.remove('hidden');
    if (tab === 'profile') {
        document.getElementById('profileUsername').innerText = stateApp.nama;
        document.getElementById('profilePassword').innerText = stateApp.password;
        document.getElementById('profileWaktu').innerText = stateApp.waktuLogin;
        document.getElementById('profileXP').innerText = stateApp.xp;
        document.getElementById('profileNama').innerText = stateApp.nama;
    }
}

// --- XP SISTEM ---
function nambahXP(poin) {
    stateApp.xp += poin;
    if (stateApp.xp > 100) stateApp.xp = 100;

    const teksXP = document.getElementById('teksXP');
    const barVisual = document.getElementById('barVisual');
    if (teksXP) teksXP.innerText = stateApp.xp;
    if (barVisual) barVisual.style.width = `${stateApp.xp}%`;
}

async function tarikMateriAPI() {
    const list = document.getElementById('listMateri');
    if (!list) return;
    
    const dummyMateri = [
        { id: 1, title: "Sejarah Indonesia", description: "Pelajari perjalanan bangsa Indonesia dari masa prasejarah hingga kemerdekaan." },
        { id: 2, title: "Geografi Indonesia", description: "Kenali bentang alam, iklim, dan sumber daya alam Indonesia." },
        { id: 3, title: "Ekonomi Indonesia", description: "Pahami sistem ekonomi, perdagangan, dan pembangunan di Indonesia." },
        { id: 4, title: "Sosiologi Masyarakat", description: "Pelajari interaksi sosial, norma, dan budaya masyarakat." },
        { id: 5, title: "Politik dan Pemerintahan", description: "Kenali sistem politik, konstitusi, dan pemerintahan di Indonesia." },
        { id: 6, title: "Antropologi Budaya", description: "Pelajari keanekaragaman budaya dan tradisi masyarakat Indonesia." }
    ];

    list.innerHTML = ""; 

    dummyMateri.forEach(item => {
        const card = document.createElement('div');
        card.className = "bg-white dark:bg-zinc-900 border-4 border-hitam-asli dark:border-white p-6 rounded-[30px] hover:shadow-[8px_8px_0px_0px_#000] transition-all cursor-pointer group";
        
        card.innerHTML = `
            <div class="text-[10px] font-black text-blue-500 uppercase mb-2">Modul #0${item.id}</div>
            <h4 class="text-lg font-black leading-tight group-hover:text-[#8C6650] transition">${item.title}</h4>
            <p class="text-xs font-bold opacity-50 mt-2 line-clamp-2">${item.description}</p>
            <div class="mt-6 flex justify-between items-center">
                <span class="text-[10px] font-black bg-slate-100 dark:bg-hitam-asli px-3 py-1 rounded-full border border-hitam-asli dark:border-white">KLIK UNTUK BACA</span>
                <span class="text-xl">🚀</span>
            </div>
        `;

        card.onclick = () => {
            alert(`Materi ${item.title} dibuka! +15 XP buat lo.`);
            nambahXP(15);
        };

        list.appendChild(card);
    });
}

// Inisialisasi untuk halaman tertentu
if (document.getElementById('listMateri')) {
    tarikMateriAPI();
}
if (document.getElementById('kuisContainer')) {
    loadKuis();
}