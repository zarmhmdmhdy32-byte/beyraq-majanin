const weeklyImages = [
  // مثال:
  // {src:"images/jalase-1.jpg", title:"جلسه هفتگی", date:"پنجشنبه ۱۴ آذر"},
];

const $ = id => document.getElementById(id);

window.addEventListener("load", () => {
  setTimeout(() => {
    $("splash").classList.add("hidden");
    $("app").classList.remove("hidden");
  }, 900);
  renderGallery();
  loadMessages();
  $("count").textContent = localStorage.getItem("salawatCount") || "0";
});

function enterApp(){
  const name = $("userName").value.trim();
  if(!/^[A-Za-z0-9_]{2,24}$/.test(name)){
    alert("نام باید ۲ تا ۲۴ کاراکتر و فقط شامل حروف انگلیسی، عدد یا _ باشد.");
    return;
  }
  localStorage.setItem("heyatName", name);
  $("nameScreen").classList.add("hidden");
  $("homeScreen").classList.remove("hidden");
}
function showPage(id){
  document.querySelectorAll(".screen,.page").forEach(x=>x.classList.add("hidden"));
  $(id).classList.remove("hidden");
  window.scrollTo({top:0,behavior:"smooth"});
}
function goHome(){
  document.querySelectorAll(".page,.screen").forEach(x=>x.classList.add("hidden"));
  $("homeScreen").classList.remove("hidden");
  window.scrollTo({top:0});
}
function addSalawat(){
  let n = Number(localStorage.getItem("salawatCount") || 0) + 1;
  localStorage.setItem("salawatCount", n);
  $("count").textContent = n;
}
function resetSalawat(){
  if(confirm("شمارنده صفر شود؟")){
    localStorage.setItem("salawatCount", 0);
    $("count").textContent = 0;
  }
}
async function shareCount(){
  const text = `من در هیئت ${localStorage.getItem("salawatCount")||0} صلوات فرستادم.`;
  if(navigator.share){ await navigator.share({text}); }
  else { await navigator.clipboard.writeText(text); alert("متن کپی شد."); }
}
function renderGallery(){
  const g = $("gallery");
  if(!weeklyImages.length){
    g.innerHTML = `<div class="card empty">هنوز عکسی برای جلسات هفتگی اضافه نشده است.<br>عکس‌ها را داخل پوشه <b>images</b> بگذار.</div>`;
    return;
  }
  g.innerHTML = weeklyImages.map(x=>`
    <figure class="photo">
      <img src="${x.src}" alt="${x.title||"جلسه هفتگی"}" loading="lazy">
      <figcaption><b>${x.title||""}</b><br><small>${x.date||""}</small></figcaption>
    </figure>`).join("");
}
function sendFeedback(){
  const v = $("feedbackText").value.trim();
  if(!v){ alert("متن پیشنهاد را بنویسید."); return; }
  $("feedbackStatus").textContent = "پیشنهاد شما در این نسخه ثبت محلی شد. برای ارسال واقعی به مدیر باید بک‌اند اضافه شود.";
  localStorage.setItem("lastFeedback", v);
  $("feedbackText").value="";
}
function loadMessages(){
  const arr = JSON.parse(localStorage.getItem("heyatMessages")||"[]");
  $("messages").innerHTML = arr.map(m=>`<div class="msg"><b>${escapeHtml(m.name)}</b><p>${escapeHtml(m.text)}</p></div>`).join("");
}
function sendMessage(){
  const input=$("chatInput"), text=input.value.trim();
  if(!text)return;
  const arr=JSON.parse(localStorage.getItem("heyatMessages")||"[]");
  arr.push({name:localStorage.getItem("heyatName")||"کاربر",text});
  localStorage.setItem("heyatMessages",JSON.stringify(arr));
  input.value="";
  loadMessages();
}
function escapeHtml(s){
  return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
}
