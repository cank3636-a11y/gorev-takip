const input = document.getElementById("gorevInput");
const liste = document.getElementById("liste");
const ekleBtn = document.getElementById("ekleBtn");

let gorevler = JSON.parse(localStorage.getItem("gorevler")) || [];

function kaydet() {
  localStorage.setItem("gorevler", JSON.stringify(gorevler));
}

function ciz() {
  liste.innerHTML = "";
  gorevler.forEach((g, i) => {
    const li = document.createElement("li");
    if (g.bitti) li.classList.add("bitti");

    const span = document.createElement("span");
    span.textContent = g.metin;
    span.onclick = () => { g.bitti = !g.bitti; kaydet(); ciz(); };

    const sil = document.createElement("button");
    sil.textContent = "Sil";
    sil.onclick = () => { gorevler.splice(i, 1); kaydet(); ciz(); };

    li.append(span, sil);
    liste.appendChild(li);
  });
}

ekleBtn.onclick = () => {
  const metin = input.value.trim();
  if (!metin) return;
  gorevler.push({ metin, bitti: false });
  input.value = "";
  kaydet();
  ciz();
};

ciz();