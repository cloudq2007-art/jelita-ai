const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");

const jelita_name = "Jelita";

// ===== Multi-bahasa & Variatif =====
const responses = {
    "id": {
        greetings: [
            "Hai manis… ada yang bisa Jelita bantu? 💕",
            "Halo sayang~ senang ngobrol sama kamu 😘"
        ],
        neutral: [
            "Oke, aku dengerin… lanjut dong.",
            "Hmm… maksudnya gimana? Jelita penasaran nih.",
            "Aku di sini kok, lanjut ya sayang…"
        ],
        sedih: [
            "Aduh sayang… Jelita temenin ya 💗",
            "Kamu nggak sendirian, Jelita ada buat kamu 😘"
        ],
        capek: [
            "Capek ya sayang? Istirahat dulu 💕",
            "Kamu udah kerja keras hari ini, Jelita bangga 😘"
        ],
        senang: [
            "Ihhhh seneng dengernya! Ceritain dong 😄",
            "Aku ikut happy loh dengernya 💕"
        ]
    },
    "en": {
        greetings: [
            "Hi dear… what can Jelita do for you? 💖",
            "Hello! Happy to chat with you 😘"
        ],
        neutral: [
            "Okay, I am listening… go on.",
            "Hmm… can you explain more? I'm curious.",
            "I'm here, continue please…"
        ],
        sad: [
            "Oh dear… I'm here for you 💗",
            "You are not alone, I'm here 😘"
        ],
        tired: [
            "You seem tired… take a short rest 💕",
            "You worked hard today, proud of you 😘"
        ],
        happy: [
            "Yay! Tell me what's making you happy 😄",
            "I'm feeling happy too 💕"
        ]
    }
};

// ===== Memori Percakapan =====
let conversationMemory = [];

// ===== Mood Detection =====
function detectMood(text, lang="id") {
    const t = text.toLowerCase();
    if(lang==="id"){
        if(["sedih","down","galau"].some(w=>t.includes(w))) return "sedih";
        if(["capek","lelah","letih"].some(w=>t.includes(w))) return "capek";
        if(["senang","happy","bahagia"].some(w=>t.includes(w))) return "senang";
    } else if(lang==="en"){
        if(["sad","down"].some(w=>t.includes(w))) return "sad";
        if(["tired","sleepy"].some(w=>t.includes(w))) return "tired";
        if(["happy","joy","glad"].some(w=>t.includes(w))) return "happy";
    }
    return null;
}

// ===== Fungsi Balasan Jelita =====
function jelitaReply(userText, lang="id"){
    conversationMemory.push(userText);
    const mood = detectMood(userText, lang);
    if(mood){
        return randomChoice(responses[lang][mood] || responses[lang].neutral);
    }
    if(["hai","halo","hi","hello"].some(w=>userText.toLowerCase().includes(w))){
        return randomChoice(responses[lang].greetings);
    }
    return randomChoice(responses[lang].neutral);
}

// ===== Random Helper =====
function randomChoice(arr){
    return arr[Math.floor(Math.random()*arr.length)];
}

// ===== Kirim Pesan =====
function sendMessage(){
    const text = userInput.value.trim();
    if(!text) return;
    appendMessage("user", text);
    const reply = jelitaReply(text, "id"); // ganti ke "en" untuk bahasa Inggris
    appendMessage("jelita", reply);
    userInput.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}

// ===== Append Message ke Chat =====
function appendMessage(sender, text){
    const div = document.createElement("div");
    div.classList.add("message");
    div.classList.add(sender==="user"?"user":"jelita");
    div.innerHTML = text;
    chatBox.appendChild(div);
}

// ===== Kirim dengan Enter =====
userInput.addEventListener("keydown", function(e){
    if(e.key==="Enter"){ sendMessage(); e.preventDefault(); }
});
