import { ortakAyarlariBaslat, sepetSayaciniGuncelle } from "./ortak.js";
import { menu } from "./menuVerisi.js";
import { sepetOku, sepetKaydet, filtreOku, filtreKaydet } from "./depolama.js";
import { sepeteEkle, adetArtir, adetAzalt, urunuCikar } from "./sepet.js";
import { kartlariCiz, ozetiGuncelle, sepetiCiz } from "./menuEkrani.js";

let aktifKategori = filtreOku();
let sadeceVejetaryen = false;
let aramaMetni = "";
let aktifSiralama = "varsayilan";
let aktifSepet = sepetOku();

const kategoriKapsayici = document.getElementById("kategori-butonlari");
const vejetaryenButon = document.getElementById("vejetaryen-buton");
const aramaInput = document.getElementById("menu-arama");
const siralamaSelect = document.getElementById("menu-siralama");
const menuOzetEleman = document.getElementById("menu-ozet");
const urunListesiEleman = document.getElementById("urun-listesi");
const sepetListesiEleman = document.getElementById("sepet-listesi");
const sepetUyariEleman = document.getElementById("sepet-uyari");
const sepetToplamAdetEleman = document.getElementById("sepet-toplam-adet");
const sepetToplamTutarEleman = document.getElementById("sepet-toplam-tutar");
const sepetiBosaltButon = document.getElementById("sepeti-bosalt-buton");
const siparisRezervasyonLink = document.getElementById("siparisle-rezervasyon-link");

function kategoriButonlariniGuncelle() {
  const butonlar = kategoriKapsayici.querySelectorAll(".filtre-buton");
  for (const buton of butonlar) {
    if (buton.dataset.kategori === aktifKategori) {
      buton.classList.add("secili");
    } else {
      buton.classList.remove("secili");
    }
  }
}

function menuyuFiltreleVeCiz() {
  const aranan = aramaMetni.trim().toLocaleLowerCase("tr");

  const filtrelenenler = menu.filter((urun) => {
    const kategoriUygun = aktifKategori === "tumu" || urun.kategori === aktifKategori;
    const vejetaryenUygun = !sadeceVejetaryen || urun.vejetaryen === true;
    const aramaUygun =
      aranan === "" ||
      urun.ad.toLocaleLowerCase("tr").includes(aranan) ||
      urun.aciklama.toLocaleLowerCase("tr").includes(aranan);

    return kategoriUygun && vejetaryenUygun && aramaUygun;
  });

  const siraliListe = [...filtrelenenler];
  if (aktifSiralama === "fiyat-artan") {
    siraliListe.sort((a, b) => a.fiyat - b.fiyat);
  } else if (aktifSiralama === "fiyat-azalan") {
    siraliListe.sort((a, b) => b.fiyat - a.fiyat);
  } else if (aktifSiralama === "ad-artan") {
    siraliListe.sort((a, b) => a.ad.localeCompare(b.ad, "tr"));
  }

  kartlariCiz(siraliListe, urunListesiEleman);
  ozetiGuncelle(siraliListe, menuOzetEleman);
}

function sepetDurumunuGuncelle() {
  sepetKaydet(aktifSepet);
  sepetSayaciniGuncelle();
  sepetiCiz(
    aktifSepet,
    menu,
    sepetListesiEleman,
    sepetToplamAdetEleman,
    sepetToplamTutarEleman
  );

  if (siparisRezervasyonLink) {
    if (aktifSepet.length > 0) {
      siparisRezervasyonLink.classList.remove("gizli");
    } else {
      siparisRezervasyonLink.classList.add("gizli");
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  ortakAyarlariBaslat();
  kategoriButonlariniGuncelle();
  menuyuFiltreleVeCiz();
  sepetDurumunuGuncelle();

  kategoriKapsayici.addEventListener("click", (olay) => {
    const tiklananButon = olay.target.closest(".filtre-buton");
    if (!tiklananButon) {
      return;
    }
    aktifKategori = tiklananButon.dataset.kategori;
    filtreKaydet(aktifKategori);
    kategoriButonlariniGuncelle();
    menuyuFiltreleVeCiz();
  });

  vejetaryenButon.addEventListener("click", () => {
    sadeceVejetaryen = !sadeceVejetaryen;
    vejetaryenButon.classList.toggle("secili", sadeceVejetaryen);
    menuyuFiltreleVeCiz();
  });

  aramaInput.addEventListener("input", () => {
    aramaMetni = aramaInput.value;
    menuyuFiltreleVeCiz();
  });

  siralamaSelect.addEventListener("change", () => {
    aktifSiralama = siralamaSelect.value;
    menuyuFiltreleVeCiz();
  });

  urunListesiEleman.addEventListener("click", (olay) => {
    const buton = olay.target.closest("button[data-id]");
    if (!buton) {
      return;
    }

    const urunId = Number(buton.dataset.id);
    const oncekiSepet = aktifSepet;
    const yeniSepet = sepeteEkle(aktifSepet, urunId);

    if (yeniSepet === oncekiSepet) {
      sepetUyariEleman.textContent = "Bir üründen en fazla 10 adet ekleyebilirsiniz.";
      return;
    }

    sepetUyariEleman.textContent = "";
    aktifSepet = yeniSepet;
    sepetDurumunuGuncelle();
  });

  sepetListesiEleman.addEventListener("click", (olay) => {
    const buton = olay.target.closest("button[data-islem]");
    if (!buton) {
      return;
    }

    const urunId = Number(buton.dataset.id);
    const islem = buton.dataset.islem;

    if (islem === "artir") {
      const oncekiSepet = aktifSepet;
      const yeniSepet = adetArtir(aktifSepet, urunId);
      if (yeniSepet === oncekiSepet) {
        sepetUyariEleman.textContent = "Bir üründen en fazla 10 adet ekleyebilirsiniz.";
        return;
      }
      sepetUyariEleman.textContent = "";
      aktifSepet = yeniSepet;
    } else if (islem === "azalt") {
      sepetUyariEleman.textContent = "";
      aktifSepet = adetAzalt(aktifSepet, urunId);
    } else if (islem === "cikar") {
      sepetUyariEleman.textContent = "";
      aktifSepet = urunuCikar(aktifSepet, urunId);
    }

    sepetDurumunuGuncelle();
  });

  sepetiBosaltButon.addEventListener("click", () => {
    aktifSepet = [];
    sepetUyariEleman.textContent = "";
    sepetDurumunuGuncelle();
  });
});