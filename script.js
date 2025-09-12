/* --------------------------
   Floating leaves & flowers
   -------------------------- */
const LEAF_EMOJIS = ["🍃","🌿","🍂","🌸","🌼"];
function spawnLeaf() {
  const leavesContainer = document.getElementById("leaves");
  const node = document.createElement("div");
  node.className = "leaf";
  node.textContent = LEAF_EMOJIS[Math.floor(Math.random()*LEAF_EMOJIS.length)];
  const left = Math.random() * 100;
  node.style.left = `${left}vw`;
  const size = 20 + Math.random()*30;
  node.style.fontSize = `${size}px`;
  const dur = 6 + Math.random()*8;
  node.style.animationDuration = `${dur}s`;
  node.style.animationDelay = `${-Math.random()*dur}s`;
  leavesContainer.appendChild(node);
  setTimeout(()=> { node.remove(); }, (dur+1)*1000);
}
setInterval(spawnLeaf, 600);
for (let i=0;i<6;i++) spawnLeaf();


/* --------------------------
   ECO TIPS (same as before)
   -------------------------- */
const ecoTips = {
  recyclable: [
    "♻️ Rinse containers (bottles, cans, jars) to avoid contamination.",
    "📦 Flatten cardboard and remove tape before recycling.",
    "🔁 Remove lids/labels if your local rules require it.",
    "🚫 Do not place food-soiled items (like oily pizza boxes) in recycling."
  ],
  compostable: [
    "🌱 Compost fruit/veg peels, coffee grounds, and yard waste.",
    "🍂 Chop large items and mix with dry leaves for balance.",
    "🚫 Avoid meat, dairy, or oily waste in home compost (use industrial composting if available).",
    "🗑 Use a kitchen caddy and empty to your outdoor compost regularly."
  ],
  trash: [
    "🗑️ Dispose of non-recyclable items in general waste properly.",
    "⚠️ Take batteries, electronics and hazardous items to special collection points.",
    "♻️ Consider repair, donation, or upcycling before throwing away.",
    "🚮 Wrap sharp/broken items securely before disposal."
  ]
};


/* --------------------------
   Result handling (unchanged)
   -------------------------- */
function showResult(type, elementId, tipsId) {
  const resultBox = document.getElementById(elementId);
  const tipsBox = document.getElementById(tipsId);

  const key = (type || "").toString().toLowerCase();

  resultBox.className = "result " + key;
  resultBox.textContent = key ? key.charAt(0).toUpperCase() + key.slice(1) : "Unknown";

  tipsBox.innerHTML = "";

  const viewBtn = document.createElement("button");
  viewBtn.textContent = "View Tips";
  viewBtn.addEventListener("click", () => showTipsForCategory(key, tipsId));
  tipsBox.appendChild(viewBtn);

  const spacer = document.createElement("span");
  spacer.style.display = "inline-block";
  spacer.style.width = "10px";
  tipsBox.appendChild(spacer);

  const clearBtn = document.createElement("button");
  clearBtn.className = "secondary";
  clearBtn.textContent = "Clear";
  clearBtn.addEventListener("click", clearResults);
  tipsBox.appendChild(clearBtn);
}

function showTipsForCategory(categoryKey, tipsId) {
  const tipsBox = document.getElementById(tipsId);
  const tips = ecoTips[categoryKey] || ["No specific tips available."];
  tipsBox.innerHTML = `<strong>Eco Tips (${categoryKey.charAt(0).toUpperCase()+categoryKey.slice(1)}):</strong>
    <ul>${tips.map(t => `<li>${t}</li>`).join("")}</ul>`;
  const back = document.createElement("button");
  back.textContent = "Back";
  back.style.marginTop = "8px";
  back.addEventListener("click", () => {
    if (document.getElementById("imageResult").textContent) {
      showResult(document.getElementById("imageResult").textContent, "imageResult", "imageTips");
    } else {
      showResult(document.getElementById("textResult").textContent, "textResult", "textTips");
    }
  });
  tipsBox.appendChild(back);
}

function clearResults() {
  const preview = document.getElementById

