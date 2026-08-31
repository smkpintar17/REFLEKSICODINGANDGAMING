const levels = [
  {t:"HTML", q:"Tag HTML mana yang digunakan untuk membuat judul utama?", code:"<TAG>Refleksi Coding</TAG>", o:["<h1>","<p>","<title>","<header>"], a:0, e:"<h1> digunakan untuk heading utama pada isi halaman."},
  {t:"HTML", q:"Tag apa yang tepat untuk membuat paragraf?", o:["<paragraph>","<p>","<text>","<para>"], a:1, e:"<p> adalah elemen HTML untuk paragraf."},
  {t:"HTML", q:"Atribut HTML yang digunakan untuk memberi alamat tujuan pada link adalah...", o:["src","href","link","url"], a:1, e:"href menentukan URL tujuan pada elemen <a>."},
  {t:"HTML", q:"Mana yang termasuk input untuk mengisi nama?", code:'<input type="_____">', o:["name","text","string","write"], a:1, e:'type="text" membuat input teks.'},
  {t:"HTML", q:"Tag HTML untuk menampilkan gambar adalah...", o:["<picture>","<image>","<img>","<src>"], a:2, e:"<img> digunakan untuk menampilkan gambar."},
  {t:"CSS", q:"Properti CSS untuk mengubah warna teks adalah...", o:["font-color","text-color","color","foreground"], a:2, e:"Gunakan color: ... untuk warna teks."},
  {t:"CSS", q:"Kode CSS manakah yang membuat teks menjadi tebal?", code:"p { ______: bold; }", o:["font-style","font-weight","text-weight","bold"], a:1, e:"font-weight mengatur ketebalan teks."},
  {t:"CSS", q:"Properti untuk memberi jarak DI DALAM elemen adalah...", o:["margin","padding","gap","space"], a:1, e:"padding adalah jarak antara konten dan border."},
  {t:"CSS", q:"Properti untuk membuat sudut kotak menjadi melengkung adalah...", o:["corner-radius","radius","border-radius","round"], a:2, e:"border-radius membuat sudut elemen melengkung."},
  {t:"CSS", q:"CSS mana yang membuat layout menjadi Flexbox?", code:".container { display: _____; }", o:["flex","box","flexbox","layout"], a:0, e:"display:flex mengaktifkan Flexbox."},
  {t:"JS", q:"Kata kunci untuk membuat variabel yang nilainya dapat diubah adalah...", o:["const","let","fixed","varonly"], a:1, e:"let dapat digunakan untuk variabel yang nilainya berubah."},
  {t:"JS", q:"Apa hasil dari kode berikut?", code:"let x = 5 + 3;", o:["53","8","5 + 3","Error"], a:1, e:"Operator + pada angka melakukan penjumlahan, jadi hasilnya 8."},
  {t:"JS", q:"Method untuk menampilkan pesan di console adalah...", o:["print()","console.log()","show()","display()"], a:1, e:"console.log() digunakan untuk menampilkan data di Console."},
  {t:"JS", q:"Event yang terjadi ketika tombol diklik adalah...", o:["onhover","onclick","onchangeonly","onpress"], a:1, e:"click/onclick digunakan untuk aksi klik."},
  {t:"JS", q:"Method DOM yang tepat untuk memilih elemen berdasarkan ID adalah...", code:"document.__________('judul')", o:["getElementById","queryById","selectId","findId"], a:0, e:"document.getElementById('judul') memilih elemen dengan id judul."},
  {t:"LOGIKA", q:"🧠 LEVEL LOGIKA: Jika skor awal 10 lalu mendapat bonus 5, berapa skor sekarang?", o:["5","10","15","20"], a:2, e:"10 + 5 = 15."},
  {t:"LOGIKA", q:"🧩 LEVEL LOGIKA: Jika kondisi 'nilai >= 75' bernilai true, artinya...", o:["Nilai kurang dari 75","Nilai tepat/lebih dari 75","Nilai selalu 100","Program berhenti"], a:1, e:"Operator >= berarti lebih besar atau sama dengan."},
  {t:"ICE BREAKING", q:"⚡ PILIH CEPAT: Manakah urutan teknologi web yang paling tepat untuk struktur → tampilan → interaksi?", o:["JS → HTML → CSS","CSS → JS → HTML","HTML → CSS → JS","HTML → JS → CSS"], a:2, e:"HTML membangun struktur, CSS mengatur tampilan, JavaScript menambahkan interaksi."},
  {t:"REFLEKSI", q:"💭 Apa yang paling kamu butuhkan untuk menjadi programmer yang lebih baik?", o:["Latihan dan mencoba","Takut error","Menghafal semua kode","Tidak pernah bertanya"], a:0, e:"Latihan, eksperimen, membaca error, dan bertanya membantu meningkatkan kemampuan coding."},
  {t:"FINAL", q:"🏆 FINAL LEVEL: Seorang programmer menemukan bug. Sikap terbaik adalah...", o:["Menyerah","Menghapus semua proyek","Mencari penyebab, menguji, lalu memperbaiki","Menyalahkan komputer"], a:2, e:"Debugging adalah proses mencari penyebab masalah, menguji, dan memperbaikinya."}
];

let state = {
  current: 0, score: 0, correct: 0, answered: false,
  name: "", absen: "", answers: [], startedAt: null, finishedAt: null
};

const $ = id => document.getElementById(id);
const screens = {start:$("startScreen"), game:$("gameScreen"), result:$("resultScreen")};

function show(screen){
  Object.values(screens).forEach(s=>s.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({top:0,behavior:"smooth"});
}

function sanitizeName(v){ return v.trim().replace(/\s+/g," ").slice(0,60); }

$("startBtn").addEventListener("click", ()=>{
  const name = sanitizeName($("studentName").value);
  const absen = $("studentAbsen").value.trim();
  if(!name){ alert("Masukkan nama siswa terlebih dahulu."); $("studentName").focus(); return; }
  if(!absen || +absen < 1 || +absen > 99){ alert("Masukkan nomor absen 1–99."); $("studentAbsen").focus(); return; }

  state = {current:0,score:0,correct:0,answered:false,name,absen,answers:[],startedAt:new Date().toISOString(),finishedAt:null};
  saveProgress();
  startGame();
});

function startGame(){
  $("studentDisplay").textContent = `${state.name} • Absen ${state.absen}`;
  show(screens.game);
  renderLevel();
}

function renderLevel(){
  const l = levels[state.current];
  state.answered = false;
  $("levelTitle").textContent = `Level ${state.current+1}`;
  $("progressText").textContent = `Level ${state.current+1} / ${levels.length}`;
  $("scoreText").textContent = `Skor: ${state.score}`;
  $("progressBar").style.width = `${((state.current+1)/levels.length)*100}%`;
  $("feedback").className = "feedback";
  $("feedback").textContent = "";
  $("nextBtn").disabled = true;
  $("nextBtn").textContent = state.current === levels.length-1 ? "SELESAI 🏆" : "LANJUT ➜";

  let html = `<div class="level-label">${l.t} • MISSION ${state.current+1}</div>
    <div class="question">${l.q}</div>`;
  if(l.code) html += `<pre class="code-box">${escapeHtml(l.code)}</pre>`;
  html += `<div class="option-grid">` + l.o.map((x,i)=>
    `<button class="option" data-index="${i}">${String.fromCharCode(65+i)}. ${escapeHtml(x)}</button>`
  ).join("") + `</div>`;
  $("gameCard").innerHTML = html;

  document.querySelectorAll(".option").forEach(btn=>{
    btn.addEventListener("click",()=>answer(+btn.dataset.index));
  });
}

function answer(index){
  if(state.answered) return;
  state.answered = true;
  const l = levels[state.current];
  const buttons = [...document.querySelectorAll(".option")];
  buttons.forEach((b,i)=>{
    b.disabled = true;
    if(i===l.a) b.classList.add("correct");
    if(i===index && index!==l.a) b.classList.add("wrong");
  });

  const ok = index === l.a;
  if(ok){ state.score += 5; state.correct++; }
  state.answers.push({level:state.current+1, topic:l.t, question:l.q, selected:l.o[index], correct:l.o[l.a], isCorrect:ok});
  $("scoreText").textContent = `Skor: ${state.score}`;
  $("feedback").className = `feedback ${ok?"ok":"no"}`;
  $("feedback").textContent = ok ? `✅ BENAR! +5 poin — ${l.e}` : `❌ BELUM TEPAT — ${l.e}`;
  $("nextBtn").disabled = false;
  saveProgress();
}

$("nextBtn").addEventListener("click", ()=>{
  if(!state.answered) return;
  if(state.current < levels.length-1){
    state.current++;
    saveProgress();
    renderLevel();
  }else finishGame();
});

function finishGame(){
  state.finishedAt = new Date().toISOString();
  localStorage.setItem("codingQuestResult", JSON.stringify(state));
  localStorage.removeItem("codingQuestProgress");
  $("resultName").textContent = state.name;
  $("finalScore").textContent = state.score;
  $("correctCount").textContent = `${state.correct}/20`;
  $("reflectionText").textContent = reflectionMessage(state.score, state.correct);
  $("reflectionInput").value = "";
  show(screens.result);
}

function reflectionMessage(score, correct){
  if(correct >= 18) return "Luar biasa! Dasar HTML, CSS, JavaScript, dan logikamu sudah sangat kuat. Tantangan berikutnya: buat proyek webmu sendiri.";
  if(correct >= 14) return "Bagus! Kamu sudah memahami banyak konsep dasar. Terus latihan dengan proyek kecil dan jangan takut mencoba.";
  if(correct >= 10) return "Cukup baik! Beberapa konsep masih perlu diperkuat. Ulangi materi dan praktikkan dengan kode sederhana.";
  return "Tidak masalah! Game ini adalah awal. Pelajari satu konsep setiap hari, praktikkan, dan gunakan error sebagai teman belajar.";
}

function getResult(){
  return {
    nama:state.name,
    nomor_absen:state.absen,
    skor:state.score,
    jawaban_benar:state.correct,
    total_level:20,
    refleksi:$("reflectionInput")?.value.trim() || "",
    mulai:state.startedAt,
    selesai:state.finishedAt,
    detail_jawaban:state.answers
  };
}

$("saveJsonBtn").addEventListener("click", ()=>{
  downloadFile(JSON.stringify(getResult(),null,2), `hasil-coding-${safeFile(state.name)}-absen-${state.absen}.json`, "application/json");
});

$("saveCsvBtn").addEventListener("click", ()=>{
  const r=getResult();
  const rows=[["Nama","Nomor Absen","Skor","Benar","Total Level","Refleksi"],[
    r.nama,r.nomor_absen,r.skor,r.jawaban_benar,r.total_level,r.refleksi
  ]];
  r.detail_jawaban.forEach(x=>rows.push([x.level,x.topic,x.question,x.selected,x.correct,x.isCorrect?"BENAR":"SALAH"]));
  const csv=rows.map(row=>row.map(csvCell).join(",")).join("\n");
  downloadFile("\ufeff"+csv,`hasil-coding-${safeFile(state.name)}-absen-${state.absen}.csv`,"text/csv;charset=utf-8");
});

$("restartBtn").addEventListener("click",()=>{
  state.current=0; state.score=0; state.correct=0; state.answers=[]; state.startedAt=new Date().toISOString(); state.finishedAt=null;
  saveProgress(); startGame();
});
$("homeBtn").addEventListener("click",()=>{
  $("studentName").value=state.name; $("studentAbsen").value=state.absen; show(screens.start);
});
$("quitBtn").addEventListener("click",()=>{
  if(confirm("Keluar dari game? Progress saat ini tetap tersimpan.")) show(screens.start);
});

$("reflectionInput").addEventListener("input",()=>{
  const result=localStorage.getItem("codingQuestResult");
  if(result){
    const r=JSON.parse(result); r.refleksi=$("reflectionInput").value;
    localStorage.setItem("codingQuestResult",JSON.stringify(r));
  }
});

function saveProgress(){ localStorage.setItem("codingQuestProgress",JSON.stringify(state)); }
function escapeHtml(s){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]));}
function safeFile(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"") || "siswa";}
function csvCell(v){return `"${String(v??"").replace(/"/g,'""')}"`;}
function downloadFile(content,name,type){
  const blob=new Blob([content],{type}), url=URL.createObjectURL(blob), a=document.createElement("a");
  a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),500);
}

window.addEventListener("load",()=>{
  const saved=localStorage.getItem("codingQuestProgress");
  if(saved){
    try{
      const p=JSON.parse(saved);
      if(p.name && confirm(`Ditemukan progress ${p.name} (Level ${p.current+1}). Lanjutkan?`)){
        state=p; startGame(); return;
      }
    }catch(e){}
  }
  const last=localStorage.getItem("codingQuestResult");
  if(last){
    try{const r=JSON.parse(last); $("studentName").value=r.name||r.nama||""; $("studentAbsen").value=r.absen||r.nomor_absen||"";}catch(e){}
  }
});
