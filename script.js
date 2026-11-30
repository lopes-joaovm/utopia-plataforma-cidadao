const STORAGE_KEY = "utopia_demo_reports";
let reports = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let selectedReport = null;

function save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(reports)); }
function showScreen(id){
  document.querySelectorAll(".screen").forEach(s=>s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
  if(id==="citizen") renderCitizen();
  if(id==="city-hall") renderCityHall();
  window.scrollTo(0,0);
}
function toast(message){
  const el=document.getElementById("toast"); el.textContent=message; el.classList.add("show");
  setTimeout(()=>el.classList.remove("show"),2400);
}
function enterCityHall(){
  const code=document.getElementById("city-code").value.trim();
  if(code==="UTOPIA123"){document.getElementById("code-error").textContent="";showScreen("city-hall");}
  else{document.getElementById("code-error").textContent="Código incorreto. Use UTOPIA123 para a demonstração.";}
}
function renderCitizen(){
  const box=document.getElementById("citizen-reports");
  document.getElementById("citizen-count").textContent=reports.length;
  if(!reports.length){box.innerHTML='<div class="empty-state">Você ainda não registrou nenhuma ocorrência.<br>Use “Nova ocorrência” para começar.</div>';return;}
  box.innerHTML=reports.map((r,i)=>`<article class="report-card" onclick="openTracking(${i})"><div class="report-top"><h3>${escapeHTML(r.title)}</h3>${statusChip(r.status)}</div><p>${escapeHTML(r.category)} · ${escapeHTML(r.neighborhood)}</p><small class="muted">${r.protocol} · ${r.date}</small></article>`).join("");
}
function renderCityHall(){
  document.getElementById("total-count").textContent=reports.length;
  document.getElementById("pending-count").textContent=reports.filter(r=>r.status!=="Concluída").length;
  const box=document.getElementById("city-reports");
  if(!reports.length){box.innerHTML='<div class="empty-state">Nenhuma reclamação recebida ainda.<br>As solicitações registradas pelo cidadão aparecerão aqui.</div>';return;}
  box.innerHTML=reports.map((r,i)=>`<article class="report-card city-report"><div class="report-top"><div><h3>${escapeHTML(r.title)}</h3><p>${escapeHTML(r.category)} · ${escapeHTML(r.neighborhood)}</p><small class="muted">${r.protocol} · ${r.date}</small></div>${statusChip(r.status)}</div><p class="description">${escapeHTML(r.description)}</p><label for="status-${i}">Atualizar status</label><select id="status-${i}" onchange="updateStatus(${i},this.value)"><option ${r.status==="Recebida"?"selected":""}>Recebida</option><option ${r.status==="Em análise"?"selected":""}>Em análise</option><option ${r.status==="Em andamento"?"selected":""}>Em andamento</option><option ${r.status==="Concluída"?"selected":""}>Concluída</option></select></article>`).join("");
}
function statusChip(status){
  const cls=status==="Concluída"?"done":status==="Em andamento"?"progress":"";
  return `<span class="status-chip ${cls}">${escapeHTML(status)}</span>`;
}
function updateStatus(index,status){reports[index].status=status;save();renderCityHall();toast("Status atualizado.");}
function openTracking(index){
  selectedReport=reports[index]; if(!selectedReport)return;
  document.getElementById("tracking-title").textContent=selectedReport.title;
  document.getElementById("tracking-protocol").textContent=selectedReport.protocol;
  document.getElementById("tracking-status").textContent=selectedReport.status;
  document.getElementById("tracking-description").textContent=selectedReport.description;
  document.getElementById("tracking-category").textContent=selectedReport.category;
  document.getElementById("tracking-neighborhood").textContent=selectedReport.neighborhood;
  showScreen("tracking");
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.getElementById("report-form").addEventListener("submit",e=>{
  e.preventDefault();
  const report={
    title:document.getElementById("title").value.trim(),
    category:document.getElementById("category").value,
    neighborhood:document.getElementById("neighborhood").value.trim(),
    description:document.getElementById("description").value.trim(),
    status:"Recebida",
    protocol:"UTP-"+String(Date.now()).slice(-6),
    date:new Date().toLocaleDateString("pt-BR")
  };
  reports.unshift(report);save();e.target.reset();showScreen("citizen");toast("Ocorrência registrada com sucesso!");
});
showScreen("login");
