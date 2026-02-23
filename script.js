const chatBox = document.getElementById("chat-box");
const input = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

window.onload = function () {
    loadChat();
    if (!localStorage.getItem("quava_top")) {
        addMessage("مرحباً 👋 أنا Quava AI Ultra X 😈 اكتب سؤالك فوق!", "ai");
    }
};

sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keypress", function(e){
    if(e.key === "Enter") sendMessage();
});

function sendMessage(){
    const text = input.value.trim();
    if(text === "") return;

    addMessage(text,"user");
    input.value = "";

    setTimeout(()=>{
        const reply = smartResponse(text.toLowerCase());
        addMessage(reply,"ai");
    },500);
}

function addMessage(text,type){
    const msg = document.createElement("div");
    msg.className = "message " + type;
    msg.innerHTML = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
    saveChat();
}

function smartResponse(text){

    if(text.includes("اسمك"))
        return "أنا Quava AI Ultra X 🤖.";

    if(text.includes("ذكاء"))
        return "الذكاء الاصطناعي هو قدرة الأنظمة على التعلم واتخاذ قرارات.";

    if(text.includes("برمجة"))
        return "البرمجة هي كتابة تعليمات لتنفيذ مهام باستخدام الكمبيوتر.";

    return "🔥 حالياً نسخة خفيفة بدون إنترنت.";
}

function saveChat(){
    localStorage.setItem("quava_top",chatBox.innerHTML);
}

function loadChat(){
    const saved = localStorage.getItem("quava_top");
    if(saved) chatBox.innerHTML = saved;
}

function clearChat(){
    localStorage.removeItem("quava_top");
    chatBox.innerHTML="";
}