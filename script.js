const chatArea = document.getElementById("chatArea");
const input = document.getElementById("msgInput");

function addMsg(text, type){
  const div = document.createElement("div");
  div.style.padding = "12px";
  div.style.borderRadius = "12px";
  div.style.maxWidth = "80%";

  if(type === "user"){
    div.style.background = "#1a6b4a";
    div.style.alignSelf = "flex-end";
  } else {
    div.style.background = "#1a1a2e";
    div.style.alignSelf = "flex-start";
  }

  div.textContent = text;
  chatArea.appendChild(div);
  chatArea.scrollTop = chatArea.scrollHeight;
}

function getAnswer(msg){
  if(msg.includes("مرحبا")) return "أهلاً بيك 👋";
  if(msg.includes("من انت")) return "أنا Yaso AI 🤖";
  if(msg.includes("مصر")) return "مصر دولة عربية عاصمتها القاهرة.";
  return "لسه بتعلم 🤖";
}

function send(){
  const text = input.value.trim();
  if(!text) return;

  addMsg(text, "user");
  input.value = "";

  setTimeout(()=>{
    addMsg(getAnswer(text), "ai");
  }, 800);
}

document.getElementById("sendBtn").onclick = send;

input.addEventListener("keydown",(e)=>{
  if(e.key==="Enter") send();
});