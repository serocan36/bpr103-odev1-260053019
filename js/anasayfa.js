import { ortakAyarlariBaslat, sepetSayaciniGuncelle } from "./ortak.js";
import { menu } from "./menuVerisi.js";
import { sepetOku, sepetKaydet } from "./depolama.js";
import { sepeteEkle } from "./sepet.js";

const ACILIS_SAATI = 8;
const KAPANIS_SAATI = 23;

let aktifOneriUrun = null;

function acikKapaliRozetiniGuncelle() {
  const rozet = document.getElementById("acik-kapali-rozet");
  if (!rozet) {
    return;
  }

  const suAnkiSaat = new Date().getHours();
  const acikMi = suAnkiSaat >= ACILIS_SAATI && suAnkiSaat < KAPANIS_SAATI;

  rozet.classList.remove("rozet-acik", "rozet-kapali");

  if (acikMi) {
    rozet.textContent = "Şu an açığız";
    rozet.classList.add("rozet-acik");
  } else {
    const acilisMetni = String(ACILIS_SAATI).padStart(2, "0");
    rozet.textContent = `Şu an kapalıyız. ${acilisMetni}.00'de açılıyoruz`;
    rozet.classList.add("rozet-kapali");
  }
}

function rastgeleOneriGoster() {
  const gorselEleman = document.getElementById("oneri-gorsel");
  const adEleman = document.getElementById("oneri-ad");
  const aciklamaEleman = document.getElementById("oneri-aciklama");
  const fiyatEleman = document.getElementById("oneri-fiyat");
  const bildirimEleman = document.getElementById("oneri-bildirim");

  if (!gorselEleman || !adEleman || !aciklamaEleman || !fiyatEleman) {
    return;
  }

  let adaylar = menu;
  if (menu.length > 1 && aktifOneriUrun !== null) {
    adaylar = menu.filter((urun) => urun.id !== aktifOneriUrun.id);
  }

  const rastgeleIndeks = Math.floor(Math.random() * adaylar.length);
  const secilenUrun = adaylar[rastgeleIndeks];
  aktifOneriUrun = secilenUrun;

  gorselEleman.src = secilenUrun.gorsel;
  gorselEleman.alt = secilenUrun.ad;
  adEleman.textContent = secilenUrun.ad;
  aciklamaEleman.textContent = secilenUrun.aciklama;
  fiyatEleman.textContent = `${secilenUrun.fiyat} TL`;

  if (bildirimEleman) {
    bildirimEleman.textContent = "";
  }
}

function oneCikanlariOlustur() {
  const kapsayici = document.getElementById("one-cikanlar-alani");
  if (!kapsayici) {
    return;
  }

  const yeniUrunler = menu.filter((urun) => urun.yeni === true);
  kapsayici.replaceChildren();

  for (const urun of yeniUrunler) {
    const kart = document.createElement("article");
    kart.classList.add("urun-karti");

    const yeniEtiket = document.createElement("span");
    yeniEtiket.classList.add("yeni-etiket");
    yeniEtiket.textContent = "Yeni";
    kart.append(yeniEtiket);

    const gorsel = document.createElement("img");
    gorsel.classList.add("urun-gorsel");
    gorsel.src = urun.gorsel;
    gorsel.alt = urun.ad;
    kart.append(gorsel);

    const govde = document.createElement("div");
    govde.classList.add("urun-govde");

    const baslik = document.createElement("h3");
    baslik.textContent = urun.ad;

    const aciklama = document.createElement("p");
    aciklama.classList.add("urun-aciklama");
    aciklama.textContent = urun.aciklama;

    const altSatir = document.createElement("div");
    altSatir.classList.add("urun-alt-satir");

    const fiyat = document.createElement("span");
    fiyat.classList.add("urun-fiyat");
    fiyat.textContent = `${urun.fiyat} TL`;

    const inceleLink = document.createElement("a");
    inceleLink.href = "menu.html";
    inceleLink.classList.add("buton", "buton-cerceve");
    inceleLink.textContent = "Menüde gör";

    altSatir.append(fiyat, inceleLink);
    govde.append(baslik, aciklama, altSatir);
    kart.append(govde);
    kapsayici.append(kart);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  ortakAyarlariBaslat();
  acikKapaliRozetiniGuncelle();
  rastgeleOneriGoster();
  oneCikanlariOlustur();

  const baskaOnerButon = document.getElementById("baska-oner-buton");
  if (baskaOnerButon) {
    baskaOnerButon.addEventListener("click", rastgeleOneriGoster);
  }

  const sepeteEkleButon = document.getElementById("oneri-sepete-ekle-buton");
  const bildirimEleman = document.getElementById("oneri-bildirim");
  if (sepeteEkleButon && bildirimEleman) {
    sepeteEkleButon.addEventListener("click", () => {
      if (!aktifOneriUrun) {
        return;
      }
      const mevcutSepet = sepetOku();
      const yeniSepet = sepeteEkle(mevcutSepet, aktifOneriUrun.id);

      if (yeniSepet === mevcutSepet) {
        bildirimEleman.textContent = "Bu üründen sepetinizde zaten en fazla 10 adet bulunuyor.";
        return;
      }

      sepetKaydet(yeniSepet);
      sepetSayaciniGuncelle();
      bildirimEleman.textContent = `${aktifOneriUrun.ad} sepetinize eklendi.`;
    });
  }
});