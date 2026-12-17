import { ortakAyarlariBaslat } from "./ortak.js";
import { talepleriOku, talepleriKaydet, sepetOku } from "./depolama.js";
import { menu } from "./menuVerisi.js";

let talepler = talepleriOku();

const form = document.getElementById("rezervasyon-formu");
const adSoyadInput = document.getElementById("ad-soyad");
const epostaInput = document.getElementById("eposta");
const tarihInput = document.getElementById("tarih");
const kisiSayisiInput = document.getElementById("kisi-sayisi");
const notInput = document.getElementById("not-alani");
const onayKutusu = document.getElementById("kvkk-onay");
const karakterSayaci = document.getElementById("karakter-sayaci");
const hataKutusu = document.getElementById("form-hata-kutusu");
const hataListesi = document.getElementById("form-hata-listesi");
const onayMesaji = document.getElementById("form-onay-mesaji");
const sonTaleplerListesi = document.getElementById("son-talepler-listesi");

function onSiparisiNotaAktar() {
  const parametreler = new URLSearchParams(window.location.search);
  if (parametreler.get("onSiparis") !== "1") {
    return;
  }

  const sepet = sepetOku();
  if (sepet.length === 0) {
    return;
  }

  const parcalar = [];
  for (const oge of sepet) {
    const urun = menu.find((m) => m.id === oge.id);
    if (urun) {
      parcalar.push(`${oge.adet}x ${urun.ad}`);
    }
  }

  if (parcalar.length > 0) {
    const metin = `Ön Sipariş: ${parcalar.join(", ")}`;
    notInput.value = metin.slice(0, 200);
  }
}

function karakterSayaciniGuncelle() {
  const uzunluk = notInput.value.length;
  karakterSayaci.textContent = `${uzunluk} / 200`;

  if (uzunluk > 200) {
    karakterSayaci.classList.add("hatali");
  } else {
    karakterSayaci.classList.remove("hatali");
  }
}

function sonTalepleriCiz() {
  sonTaleplerListesi.replaceChildren();

  if (talepler.length === 0) {
    const bosMesaj = document.createElement("p");
    bosMesaj.classList.add("bos-talep-mesaji");
    bosMesaj.textContent = "Henüz oluşturulmuş bir masa talebiniz bulunmuyor.";
    sonTaleplerListesi.append(bosMesaj);
    return;
  }

  const gosterilecekAdet = Math.min(talepler.length, 5);

  for (let i = 0; i < gosterilecekAdet; i++) {
    const talep = talepler[i];

    const kart = document.createElement("article");
    kart.classList.add("talep-karti");

    const ustSatir = document.createElement("div");
    ustSatir.classList.add("talep-ust");

    const baslik = document.createElement("span");
    baslik.classList.add("talep-baslik");
    baslik.textContent = `${talep.tarih} — ${talep.kisiSayisi} Kişi (${talep.adSoyad})`;

    const iptalButon = document.createElement("button");
    iptalButon.type = "button";
    iptalButon.classList.add("talep-iptal-buton");
    iptalButon.textContent = "İptal et";
    iptalButon.dataset.id = String(talep.id);

    ustSatir.append(baslik, iptalButon);
    kart.append(ustSatir);

    if (talep.not) {
      const notMetni = document.createElement("p");
      notMetni.classList.add("talep-not");
      notMetni.textContent = `Not: ${talep.not}`;
      kart.append(notMetni);
    }

    sonTaleplerListesi.append(kart);
  }
}

function hatalariTemizle() {
  const alanlar = [adSoyadInput, epostaInput, tarihInput, kisiSayisiInput, notInput, onayKutusu];
  for (const alan of alanlar) {
    alan.classList.remove("hatali");
  }
  hataListesi.replaceChildren();
  hataKutusu.classList.add("gizli");
}

function formuDenetle() {
  hatalariTemizle();
  const hatalar = [];

  const adSoyad = adSoyadInput.value.trim();
  if (adSoyad.length < 5 || !adSoyad.includes(" ")) {
    hatalar.push("Ad Soyad en az 5 karakter olmalı ve ad ile soyad arasında boşluk bulunmalıdır.");
    adSoyadInput.classList.add("hatali");
  }

  const eposta = epostaInput.value.trim();
  const etIndeksi = eposta.indexOf("@");
  const noktaIndeksi = eposta.lastIndexOf(".");
  if (etIndeksi < 1 || noktaIndeksi <= etIndeksi + 1 || noktaIndeksi === eposta.length - 1) {
    hatalar.push("Geçerli bir e-posta adresi giriniz (@ ve alan adı uzantısı içermelidir).");
    epostaInput.classList.add("hatali");
  }

  const tarih = tarihInput.value.trim();
  const bugun = new Date().toLocaleDateString("en-CA");
  if (!tarih || tarih < bugun) {
    hatalar.push("Rezervasyon tarihi boş bırakılamaz ve bugünden önceki bir tarih seçilemez.");
    tarihInput.classList.add("hatali");
  }

  const kisiMetin = kisiSayisiInput.value.trim();
  const kisiSayisi = Number(kisiMetin);
  if (kisiMetin === "" || !Number.isInteger(kisiSayisi) || kisiSayisi < 1 || kisiSayisi > 12) {
    hatalar.push("Kişi sayısı 1 ile 12 arasında bir tam sayı olmalıdır.");
    kisiSayisiInput.classList.add("hatali");
  }

  const notDegeri = notInput.value.trim();
  if (notInput.value.length > 200) {
    hatalar.push("Özel not alanı en fazla 200 karakter olabilir.");
    notInput.classList.add("hatali");
  }

  if (!onayKutusu.checked) {
    hatalar.push("Kişisel verilerin rezervasyon için kullanılmasına ilişkin onay kutusunu işaretlemelisiniz.");
    onayKutusu.classList.add("hatali");
  }

  if (hatalar.length > 0) {
    onayMesaji.classList.add("gizli");
    for (const hata of hatalar) {
      const li = document.createElement("li");
      li.textContent = hata;
      hataListesi.append(li);
    }
    hataKutusu.classList.remove("gizli");
    return null;
  }

  return {
    id: Date.now(),
    adSoyad,
    eposta,
    tarih,
    kisiSayisi,
    not: notDegeri
  };
}

document.addEventListener("DOMContentLoaded", () => {
  ortakAyarlariBaslat();
  onSiparisiNotaAktar();
  karakterSayaciniGuncelle();
  sonTalepleriCiz();

  notInput.addEventListener("input", karakterSayaciniGuncelle);

  form.addEventListener("submit", (olay) => {
    olay.preventDefault();

    const yeniTalep = formuDenetle();
    if (!yeniTalep) {
      return;
    }

    talepler = [yeniTalep, ...talepler];
    talepleriKaydet(talepler);
    sonTalepleriCiz();

    onayMesaji.textContent = `Sayın ${yeniTalep.adSoyad}, ${yeniTalep.tarih} tarihi için ${yeniTalep.kisiSayisi} kişilik masa talebiniz alındı.`;
    onayMesaji.classList.remove("gizli");

    form.reset();
    onayKutusu.checked = false;
    karakterSayaciniGuncelle();
  });

  sonTaleplerListesi.addEventListener("click", (olay) => {
    const buton = olay.target.closest(".talep-iptal-buton");
    if (!buton) {
      return;
    }

    const silinecekId = Number(buton.dataset.id);
    talepler = talepler.filter((t) => t.id !== silinecekId);
    talepleriKaydet(talepler);
    sonTalepleriCiz();
  });
});