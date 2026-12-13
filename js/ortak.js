import { temaOku, temaKaydet, sepetOku } from "./depolama.js";

export function kimlikYazdir() {
  console.log("BPR103 Ödev 1 | Serhat Mazak | 260053019");
}

export function sepetSayaciniGuncelle() {
  const sayacElemani = document.getElementById("sepet-sayac");
  if (!sayacElemani) {
    return;
  }
  const sepet = sepetOku();
  const toplamAdet = sepet.reduce((toplam, oge) => toplam + oge.adet, 0);
  sayacElemani.textContent = String(toplamAdet);
}

export function temaBaslat() {
  const temaButonu = document.getElementById("tema-buton");
  const kayitliTema = temaOku();

  if (kayitliTema === "koyu") {
    document.body.classList.add("koyu");
    if (temaButonu) {
      temaButonu.textContent = "Açık tema";
    }
  } else {
    document.body.classList.remove("koyu");
    if (temaButonu) {
      temaButonu.textContent = "Koyu tema";
    }
  }

  if (!temaButonu) {
    return;
  }

  temaButonu.addEventListener("click", () => {
    const koyuAktif = document.body.classList.toggle("koyu");
    const yeniTema = koyuAktif ? "koyu" : "acik";
    temaKaydet(yeniTema);
    temaButonu.textContent = koyuAktif ? "Açık tema" : "Koyu tema";
  });
}

export function mobilMenuBaslat() {
  const menuButon = document.getElementById("menu-ac-buton");
  const gezinme = document.getElementById("ana-gezinme");

  if (!menuButon || !gezinme) {
    return;
  }

  menuButon.addEventListener("click", () => {
    const acikMi = gezinme.classList.toggle("acik");
    menuButon.setAttribute("aria-expanded", String(acikMi));
  });
}

export function yukariCikBaslat() {
  const yukariButon = document.getElementById("yukari-cik-buton");
  if (!yukariButon) {
    return;
  }

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      yukariButon.classList.remove("gizli");
    } else {
      yukariButon.classList.add("gizli");
    }
  });

  yukariButon.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

export function ortakAyarlariBaslat() {
  kimlikYazdir();
  temaBaslat();
  mobilMenuBaslat();
  sepetSayaciniGuncelle();
  yukariCikBaslat();
}