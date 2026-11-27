const $ = (id) => document.getElementById(id);
const state = { photos: [], theme: "royal" };
const inputs = ["bride","groom","date","venue","address","message"];
inputs.forEach(id => $(id).addEventListener("input", updatePreview));

function prettyDate(value) {
  if (!value) return "YOUR WEDDING DAY";
  const d = new Date(value + "T12:00:00");
  return d.toLocaleDateString("en-IN", {day:"2-digit", month:"long", year:"numeric"}).toUpperCase();
}
function updatePreview() {
  const bride = $("bride").value.trim() || "Bride";
  const groom = $("groom").value.trim() || "Groom";
  $("heroBride").textContent = bride.split(" ")[0];
  $("heroGroom").textContent = groom.split(" ")[0];
  $("navNames").textContent = `${bride} & ${groom}`.toUpperCase();
  $("coupleNames").textContent = `${bride} & ${groom}`;
  $("footerNames").textContent = `${bride} & ${groom}`;
  $("heroDate").textContent = prettyDate($("date").value);
  $("heroMessage").textContent = $("message").value;
  $("previewVenue").textContent = $("venue").value || "Wedding venue";
  $("previewAddress").textContent = $("address").value || "We look forward to welcoming you";
  $("mapLink").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(($("venue").value + " " + $("address").value).trim() || "wedding venue");
  renderEvents();
}
function getEvents() {
  return [...document.querySelectorAll(".event-row")].map(row => ({
    name: row.querySelector(".event-name").value.trim(),
    date: row.querySelector(".event-date").value.trim()
  })).filter(e => e.name);
}
function renderEvents() {
  $("previewEvents").innerHTML = "";
  getEvents().forEach(e => {
    const card = document.createElement("article");
    card.className = "preview-event";
    const flower = document.createElement("div"); flower.className = "event-flower"; flower.textContent = "✧";
    const title = document.createElement("h4"); title.textContent = e.name;
    const date = document.createElement("p"); date.textContent = e.date || "Details to follow";
    card.append(flower,title,date); $("previewEvents").append(card);
  });
}
$("events").addEventListener("input", renderEvents);
$("events").addEventListener("click", e => {
  if (e.target.classList.contains("remove-event")) { e.target.closest(".event-row").remove(); renderEvents(); }
});
$("addEvent").addEventListener("click", () => {
  const row = document.createElement("div"); row.className = "event-row";
  row.innerHTML = '<input class="event-name" placeholder="Event name" aria-label="Event name"><input class="event-date" placeholder="Date & time" aria-label="Event date and time"><button class="remove-event" title="Remove event">×</button>';
  $("events").append(row); row.querySelector("input").focus();
});
$("photos").addEventListener("change", e => {
  const files = [...e.target.files].filter(f => f.type.startsWith("image/")).slice(0,12);
  state.photos = files.map(file => ({name:file.name, url:URL.createObjectURL(file), file}));
  renderPhotos();
});
function renderPhotos() {
  $("photoList").innerHTML = "";
  $("galleryGrid").innerHTML = "";
  if (!state.photos.length) {
    $("photoList").innerHTML = '<span class="empty-photos">No photos added yet. Add at least one to personalize your invitation.</span>';
    $("galleryGrid").innerHTML = '<div class="gallery-placeholder">Your beautiful photos will appear here</div>';
    $("hero").style.backgroundImage = ""; $("hero").classList.remove("has-photo"); return;
  }
  state.photos.forEach((p,i) => {
    const thumb = document.createElement("img"); thumb.src = p.url; thumb.className = "photo-thumb"; thumb.alt = p.name; $("photoList").append(thumb);
    if (i < 6) { const img = document.createElement("img"); img.src = p.url; img.alt = "Wedding photo"; $("galleryGrid").append(img); }
  });
  $("hero").style.backgroundImage = `linear-gradient(0deg,#1e0e0c9c,#1e0e0c35),url("${state.photos[0].url}")`;
  $("hero").classList.add("has-photo");
}
document.querySelectorAll(".theme").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".theme").forEach(b => b.classList.remove("active"));
  btn.classList.add("active"); state.theme = btn.dataset.theme; $("invitation").dataset.theme = state.theme;
}));
function escapeHtml(s="") { return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function makeStandaloneHtml() {
  const bride = escapeHtml($("bride").value || "Bride"), groom = escapeHtml($("groom").value || "Groom");
  const venue = escapeHtml($("venue").value || "Wedding venue"), address = escapeHtml($("address").value || "");
  const message = escapeHtml($("message").value || "Together with our families, we invite you to celebrate.");
  const date = escapeHtml(prettyDate($("date").value));
  const events = getEvents().map(e => `<article><span>✧</span><h3>${escapeHtml(e.name)}</h3><p>${escapeHtml(e.date || "Details to follow")}</p></article>`).join("");
  const photos = state.photos.map(p => p.data).filter(Boolean);
  const gallery = photos.map(src => `<img src="${src}" alt="Wedding memory">`).join("");
  const heroImage = photos[0] || "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85";
  const theme = {royal:["#471e28","#c7a36c","#fff7e9"],blush:["#75424b","#c68f83","#fff6f0"],sage:["#455746","#b69a65","#f8f5e9"]}[state.theme];
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${bride} & ${groom} — Wedding Invitation</title><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600&family=Great+Vibes&display=swap" rel="stylesheet"><style>
  *{box-sizing:border-box}body{margin:0;background:${theme[2]};color:#3a2723;font-family:'DM Sans',sans-serif}.nav{background:${theme[0]};color:#f8e9d0;text-align:center;padding:17px;letter-spacing:2px;font-size:10px}.hero{min-height:590px;background:linear-gradient(#1e0e0c55,#1e0e0c99),url('${heroImage}') center/cover;display:grid;place-items:center;text-align:center;color:#fff8ed;padding:35px 20px}.script{font:30px 'Great Vibes';color:${theme[1]}}h1{font:500 clamp(50px,10vw,95px)/.95 'Cormorant Garamond';margin:18px 0}h1 span{display:block}h1 i{display:block;font:35px 'Great Vibes';color:${theme[1]};margin:8px}.hero p{max-width:500px;line-height:1.8;font:17px 'Cormorant Garamond'}.date{letter-spacing:3px;color:#f1d9ae;margin:25px}.section{text-align:center;padding:65px 7%}.section h2{font:500 40px 'Cormorant Garamond';margin:10px}.section h2 em{color:${theme[0]}}.section p{max-width:570px;margin:15px auto;line-height:1.8;color:#806f62}.gallery{background:#f6eddf}.photos{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:13px;max-width:850px;margin:28px auto}.photos img{width:100%;height:230px;object-fit:cover;border:6px solid white}.events{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;max-width:850px;margin:28px auto}.events article{padding:25px 12px;border:1px solid #ddc9a8;background:#fffaf2}.events span{color:${theme[1]};font-size:25px}.events h3{font:600 23px 'Cormorant Garamond'}.events p{font-size:13px}.venue{background:${theme[0]};color:#fff4e2}.venue p{color:#e3d3c0}.venue h2 em{color:${theme[1]}}.footer{background:#291518;color:#fff0dc;text-align:center;padding:40px}.footer strong{font:38px 'Great Vibes';color:#e2bd84}.footer small{display:block;letter-spacing:2px;margin-top:15px;font-size:9px}
  </style></head><body><div class="nav">✦ &nbsp; THE WEDDING OF &nbsp; ✦</div><header class="hero"><div><div class="script">Two hearts, one beautiful story</div><h1><span>${bride}</span><i>&</i><span>${groom}</span></h1><p>${message}</p><div class="date">${date}</div></div></header><section class="section"><div class="script">With joyful hearts</div><h2>A celebration of <em>love</em></h2><p>Some moments become memories. Some people become family. We would be delighted to have you with us as we begin our forever.</p></section><section class="section gallery"><div class="script">A few favourite moments</div><h2>Our little <em>gallery</em></h2><div class="photos">${gallery || "<p>We look forward to sharing our photos with you.</p>"}</div></section><section class="section"><div class="script">Save the dates</div><h2>Wedding <em>celebrations</em></h2><div class="events">${events || "<p>Event details coming soon.</p>"}</div></section><section class="section venue"><div class="script">We can't wait to celebrate with you</div><h2>Meet us at <em>the venue</em></h2><h3>${venue}</h3><p>${address}</p><a style="color:${theme[1]}" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue+" "+address)}" target="_blank">VIEW LOCATION ↗</a></section><footer class="footer">With love,<br><strong>${bride} & ${groom}</strong><small>WE LOOK FORWARD TO CELEBRATING WITH YOU</small></footer></body></html>`;
}
async function downloadWebsite() {
  // Convert selected photos to embedded data URLs so the exported invitation is self-contained.
  for (const p of state.photos) {
    if (!p.data) p.data = await new Promise((resolve,reject) => {
      const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(p.file);
    });
  }
  const html = makeStandaloneHtml();
  const blob = new Blob([html], {type:"text/html;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = `${($("bride").value || "wedding").trim().replace(/\s+/g,"-").toLowerCase()}-invitation.html`;
  document.body.append(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  $("toast").classList.add("show"); setTimeout(() => $("toast").classList.remove("show"), 2800);
}
$("downloadBtn").addEventListener("click", downloadWebsite);
$("downloadBtn2").addEventListener("click", downloadWebsite);
updatePreview();