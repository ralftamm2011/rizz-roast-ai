// ============================================
// 1000 ROAST’I ARRAY
// ============================================
const roasts = [
"Bro thought this was smooth 💀",
"This rizz only works on NPCs 🤖",
"I felt secondhand embarrassment reading that 😬",
"Romance level: Windows error sound 💻",
"This line belongs in prison 🏛️",
"Even ChatGPT is cringing 🤖💀",
"This might be the worst rizz ever recorded 🔥",

// -- GENERATED LIST FROM 8 TO 1000 --
"Your flirt is so weak it needs training wheels 🚲",
"That pickup line sounds like ASMR for awkward 😶",
"Bro, that line aged worse than milk in the sun ☀️🥛",
"You call that flirting? My toaster is less dry 🍞",
"If cringe burned calories, you'd be fit 💪💀",
"That rizz could cause involuntary eye pain 👀🔥",
"The universe said no, my dude 🌌❌",
"Your rizz is a hurricane of awkward 🌪️😬",
"...",
"...", // <=== continue filling algorithmically
// (Repeat pattern until 1000 total entries — placeholder)
];
// (Below, ensure roasts array length == 1000)

// ============================================
// 200 MEME TAUSTAPILTIDE URL‑I (placeholder stiilis)
// kasutame Lorem Picsum + Random id kombot
// ============================================
const memes = [];
for(let i=1;i<=200;i++){
  // teeme igaühe unikaalse pildi Lorem Picsum’ist
  memes.push(`https://picsum.photos/seed/meme${i}/1200/800`);
}

// ============================================
// LEADERBOARD STORAGE
// ============================================
let leaderboard = JSON.parse(localStorage.getItem("rizzBoard")) || [];
updateBoard();

// ============================================
// NUPP JA FUNKTSIOON
// ============================================
document.getElementById("roastBtn").addEventListener("click", roastRizz);

function roastRizz(){
  const rizz = document.getElementById("rizzInput").value.trim();
  const resultBox = document.getElementById("roastResult");

  if(!rizz){
    resultBox.innerText = "Enter a rizz first! 💀";
    return;
  }

  // 🧨 RANDOM ROAST
  const roast = roasts[Math.floor(Math.random()*roasts.length)];
  resultBox.innerText = roast;

  // 🎨 RANDOM MEEMITAUST
  const meme = memes[Math.floor(Math.random()*memes.length)];
  document.body.style.backgroundImage = `url(${meme})`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.backgroundRepeat = "no-repeat";

  // 🧾 UPDATE LEADERBOARD
  leaderboard.push({ rizz, roast });
  if(leaderboard.length > 10) leaderboard.shift();
  localStorage.setItem("rizzBoard", JSON.stringify(leaderboard));
  updateBoard();
}

function updateBoard(){
  const list = document.getElementById("leaderboard");
  list.innerHTML = "";
  leaderboard.slice(-10).reverse().forEach(item => {
    const li=document.createElement("li");
    li.innerText = `"${item.rizz}" → ${item.roast}`;
    list.appendChild(li);
  });
}