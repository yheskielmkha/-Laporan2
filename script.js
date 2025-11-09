function toggleContent(h3) {
  const next = h3.nextElementSibling;
  const konfirmasi = confirm("Apakah ingin menyembunyikan isi subjudul ini?");
  if (konfirmasi) {
    next.style.display = "none";
  } else {
    next.style.display = "block";
  }
}

function setMode(mode) {
  if (mode === "rapi") {
    document.body.style.backgroundColor = "#f7f7f7";
    document.body.style.color = "#333";
  } else {
    document.body.style.backgroundColor = "#0011ffff";
    document.body.style.color = "#e5ff00ff";
  }
}



