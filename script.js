const titleInput = document.getElementById("title");
const textInput = document.getElementById("text");
const saveBtn = document.getElementById("save");
const clearBtn = document.getElementById("clear");
const list = document.getElementById("list");
const statusText = document.getElementById("status");

const STORAGE_KEY = "dream_journal_data";

function getDreams() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveDreams(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function renderDreams() {
  const dreams = getDreams();
  list.innerHTML = "";

  if (!dreams.length) {
    list.innerHTML = `
      <p style='color:#555; font-style: italic;'>
        No dreams yet. Start your journey: "Dream big, reflect, and enjoy your imagination."
      </p>
    `;
    return;
  }

  const colors = ["#6b7dfa","#89e0ff","#f8a3ff","#ffd27f","#a0ffb3"];

  dreams.forEach((dream,index)=>{
    const div = document.createElement("div");
    div.className = "dream-card";
    div.innerHTML = `
      <h3>${dream.title}</h3>
      <small>${dream.date}</small>
      <p>${dream.text}</p>
    `;
    div.style.borderLeft = `6px solid ${colors[index % colors.length]}`;
    list.appendChild(div);

    // Delete single dream on click
    div.onclick = () => {
      if(confirm("Delete this dream?")) {
        dreams.splice(index,1);
        saveDreams(dreams);
        renderDreams();
      }
    }
  });
}

// Save button (دعم أحلام متعددة)
saveBtn.onclick = () => {
  const title = titleInput.value.trim();
  const text = textInput.value.trim();

  if(!title || !text){
    statusText.textContent="Please fill all fields.";
    return;
  }

  const lines = text.split("\n").map(l=>l.trim()).filter(l=>l);

  if(!lines.length){
    statusText.textContent="Please write at least one dream.";
    return;
  }

  const dreams = getDreams();
  const now = new Date().toLocaleString();

  lines.forEach(line=>{
    dreams.unshift({title,text:line,date:now});
  });

  saveDreams(dreams);
  titleInput.value="";
  textInput.value="";
  statusText.textContent = `${lines.length} dream(s) saved ✓`;
  setTimeout(()=>{statusText.textContent="Keep dreaming ✨";},2000);

  renderDreams();
}

// Clear all dreams
clearBtn.onclick = () => {
  if(confirm("Are you sure you want to delete ALL dreams?")) {
    localStorage.removeItem(STORAGE_KEY);
    renderDreams();
    statusText.textContent = "All dreams cleared. Start fresh ✨";
    titleInput.value = "";
    textInput.value = "";
  }
}

// Initial render
renderDreams();
