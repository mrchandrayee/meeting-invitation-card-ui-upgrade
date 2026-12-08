document.querySelectorAll(".icon-btn").forEach(button=>{
 button.addEventListener("click",()=>{
  button.classList.toggle("active");
  const label=button.getAttribute("aria-label");
  button.setAttribute("aria-pressed",String(button.classList.contains("active")));
  button.title=button.classList.contains("active")?label+" selected":label;
 });
});
document.querySelectorAll(".join").forEach(button=>{
 button.addEventListener("click",()=>{
  const card=button.closest(".meeting-card");
  const original=button.textContent;
  button.textContent="✓";
  button.setAttribute("aria-label","Meeting link selected");
  const note=card.querySelector(".meeting-time");
  const before=note.textContent;
  note.textContent="Meeting link ready (demo)";
  window.setTimeout(()=>{button.textContent=original;button.setAttribute("aria-label","Join meeting (demo)");note.textContent=before;},1800);
 });
});
document.querySelectorAll(".attendee").forEach(pill=>{
 pill.setAttribute("role","button");pill.setAttribute("tabindex","0");
 const toggle=()=>{pill.classList.toggle("selected");pill.style.background=pill.classList.contains("selected")?"rgba(255,255,255,.9)":"";};
 pill.addEventListener("click",toggle);
 pill.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();toggle();}});
});
