/* --------------------------
   Floating leaves & flowers
   -------------------------- */
const LEAF_EMOJIS = ["🍃","🌿","🍂","🌸","🌼"];
function spawnLeaf() {
  const leavesContainer = document.getElementById("leaves");
  const node = document.createElement("div");
  node.className = "leaf";
  node.textContent = LEAF_EMOJIS[Math.floor(Math.random()*LEAF_EMOJIS.length)];
  // random horizontal position
  const left = Math.random() * 100; // vw
  node.style.left = `${left}vw`;
  // random size
  const size = 20 + Math.random()*30; // px
  node.style.fontSize = `${size}px`;
  // random duration
  const dur = 6 + Math.random()*8; // seconds
  node.style.animationDuration = `${dur}s`;
  // random delay so they do not look synchronized
  node.style.animationDelay = `${-Math.random()*dur}s`;
  leavesContainer.appendChild(node);
  // remove after animation ends (give a buffer)
  setTimeout(()=> { node.remove(); }, (dur+1)*1000);
}
// spawn periodically, but not too many
setInterval(spawnLeaf, 600);
for (let i=0;i<6;i++) spawnLeaf(); // create a few initially


/* --------------------------
   ECO TIPS (category-specific)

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
   UI helpers: showResult, showTips, clearResults
   -------------------------- */
function showResult(type, elementId, tipsId) {
  const resultBox = document.getElementById(elementId);
  const tipsBox = document.getElementById(tipsId);

  // normalize
  const key = (type || "").toString().toLowerCase();

  // set result box
  resultBox.className = "result " + key;
  resultBox.textContent = key ? key.charAt(0).toUpperCase() + key.slice(1) : "Unknown";

  // clear tips area and show action buttons
  tipsBox.innerHTML = "";

  // View Tips button
  const viewBtn = document.createElement("button");
  viewBtn.textContent = "View Tips";
  viewBtn.addEventListener("click", () => showTipsForCategory(key, tipsId));
  tipsBox.appendChild(viewBtn);

  // small spacer
  const spacer = document.createElement("span");
  spacer.style.display = "inline-block";
  spacer.style.width = "10px";
  tipsBox.appendChild(spacer);

  // Clear button
  const clearBtn = document.createElement("button");
  clearBtn.className = "secondary";
  clearBtn.textContent = "Clear";
  clearBtn.addEventListener("click", clearResults);
  tipsBox.appendChild(clearBtn);
}

function showTipsForCategory(categoryKey, tipsId) {
  const tipsBox = document.getElementById(tipsId);
  const tips = ecoTips[categoryKey] || ["No specific tips available."];
  // replace content with formatted tips list
  tipsBox.innerHTML = `<strong>Eco Tips (${categoryKey.charAt(0).toUpperCase()+categoryKey.slice(1)}):</strong>
    <ul>${tips.map(t => `<li>${t}</li>`).join("")}</ul>`;
  // add a 'Back' button so user can go back to "View Tips / Clear"
  const back = document.createElement("button");
  back.textContent = "Back";
  back.style.marginTop = "8px";
  back.addEventListener("click", () => {
    // find which result this belongs to (check visible result elements)
    const which = (document.getElementById("imageResult").textContent ? "image" : "text");
    // rebuild buttons for the current shown category (re-use showResult)
    if (which === "image") {
      showResult(document.getElementById("imageResult").textContent, "imageResult", "imageTips");
    } else {
      showResult(document.getElementById("textResult").textContent, "textResult", "textTips");
    }
  });
  tipsBox.appendChild(back);
}

function clearResults() {
  // clear image area
  const preview = document.getElementById("preview");
  const imageInput = document.getElementById("imageInput");
  imageInput.value = "";
  preview.src = "";
  preview.style.display = "none";
  document.getElementById("imageResult").textContent = "";
  document.getElementById("imageResult").className = "result";
  document.getElementById("imageTips").innerHTML = "";

  // clear text area
  document.getElementById("textInput").value = "";
  document.getElementById("textResult").textContent = "";
  document.getElementById("textResult").className = "result";
  document.getElementById("textTips").innerHTML = "";
}

/* --------------------------
   - Image & Text classification fetch endpoints preserved exactly
   -------------------------- */

/* IMAGE CLASSIFICATION */
document.getElementById("classifyBtn").addEventListener("click", async () => {
  const fileInput = document.getElementById("imageInput");
  if (!fileInput.files[0]) {
    alert("Please upload an image first!");
    return;
  }

  let formData = new FormData();
  formData.append("file", fileInput.files[0]);

  try {
    const res = await fetch("https://huggingface.co/spaces/trishasaraogi/ecosort-backend", { method: "POST", body: formData });
    const data = await res.json();
    if (data.label) {
      // **UNCHANGED**: call showResult with the label
      showResult(data.label.toLowerCase(), "imageResult", "imageTips");
      // show preview 
      const preview = document.getElementById("preview");
      preview.src = URL.createObjectURL(fileInput.files[0]);
      preview.style.display = "block";
    } else {
      document.getElementById("imageResult").textContent = "❌ Could not classify image.";
    }
  } catch (err) {
    document.getElementById("imageResult").textContent = "❌ Error connecting to backend.";
  }
});

/* TEXT CLASSIFICATION */
document.getElementById("classifyTextBtn").addEventListener("click", async () => {
  const textInput = document.getElementById("textInput").value.trim();
  if (!textInput) {
    alert("Please enter text first!");
    return;
  }

  try {
    const res = await fetch("https://huggingface.co/spaces/trishasaraogi/ecosort-backend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: textInput })
    });
    const data = await res.json();
    if (data.label) {
      // : call showResult with the label
      showResult(data.label.toLowerCase(), "textResult", "textTips");
    } else {
      document.getElementById("textResult").textContent = "❌ Could not classify text.";
    }
  } catch (err) {
    document.getElementById("textResult").textContent = "❌ Error connecting to backend.";
  }
});

/* Image preview  */
document.getElementById("imageInput").addEventListener("change", function () {
  const preview = document.getElementById("preview");
  const file = this.files[0];
  if (file) {
    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";
  }
});
