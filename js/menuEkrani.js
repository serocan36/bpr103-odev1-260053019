const KATEGORI_ADLARI = {
  kahve: "Kahve",
  "soguk-icecek": "Soğuk İçecek",
  tatli: "Tatlı",
  atistirmalik: "Atıştırmalık"
};

export function kartlariCiz(urunListesi, kapsayici) {
  kapsayici.replaceChildren();

  if (urunListesi.length === 0) {
    const bosMesaj = document.createElement("p");
    bosMesaj.classList.add("bos-sonuc-mesaji");
    bosMesaj.textContent = "Aradığınız özelliklerde ürün bulunamadı.";
    kapsayici.append(bosMesaj);
    return;
  }

  for (const urun of urunListesi) {
    const kart = document.createElement("article");
    kart.classList.add("urun-karti");

    if (urun.yeni) {
      const yeniEtiket = document.createElement("span");
      yeniEtiket.classList.add("yeni-etiket");
      yeniEtiket.textContent = "Yeni";
      kart.append(yeniEtiket);
    }

    const gorsel = document.createElement("img");
    gorsel.classList.add("urun-gorsel");
    gorsel.src = urun.gorsel;
    gorsel.alt = urun.ad;
    kart.append(gorsel);

    const govde = document.createElement("div");
    govde.classList.add("urun-govde");

    const baslikSatir = document.createElement("div");
    baslikSatir.classList.add("urun-baslik-satir");

    const baslik = document.createElement("h3");
    baslik.textContent = urun.ad;
    baslikSatir.append(baslik);
    govde.append(baslikSatir);

    const etiketGrubu = document.createElement("div");
    etiketGrubu.classList.add("urun-etiket-grubu");

    const katEtiket = document.createElement("span");
    katEtiket.classList.add("kategori-etiket");
    katEtiket.textContent = KATEGORI_ADLARI[urun.kategori] || urun.kategori;
    etiketGrubu.append(katEtiket);

    if (urun.vejetaryen) {
      const vejEtiket = document.createElement("span");
      vejEtiket.classList.add("vejetaryen-etiket");
      vejEtiket.textContent = "Vejetaryen";
      etiketGrubu.append(vejEtiket);
    }

    govde.append(etiketGrubu);

    const aciklama = document.createElement("p");
    aciklama.classList.add("urun-aciklama");
    aciklama.textContent = urun.aciklama;
    govde.append(aciklama);

    const altSatir = document.createElement("div");
    altSatir.classList.add("urun-alt-satir");

    const fiyat = document.createElement("span");
    fiyat.classList.add("urun-fiyat");
    fiyat.textContent = `${urun.fiyat} TL`;

    const ekleButon = document.createElement("button");
    ekleButon.type = "button";
    ekleButon.classList.add("buton", "buton-ana");
    ekleButon.textContent = "Sepete ekle";
    ekleButon.dataset.id = String(urun.id);

    altSatir.append(fiyat, ekleButon);
    govde.append(altSatir);
    kart.append(govde);
    kapsayici.append(kart);
  }
}

export function ozetiGuncelle(filtrelenenUrunler, ozetElemani) {
  if (filtrelenenUrunler.length === 0) {
    ozetElemani.textContent = "0 ürün gösteriliyor";
    return;
  }

  let enUcuz = filtrelenenUrunler[0];
  for (let i = 1; i < filtrelenenUrunler.length; i++) {
    if (filtrelenenUrunler[i].fiyat < enUcuz.fiyat) {
      enUcuz = filtrelenenUrunler[i];
    }
  }

  ozetElemani.textContent = `${filtrelenenUrunler.length} ürün gösteriliyor — En uygun: ${enUcuz.ad} (${enUcuz.fiyat} TL)`;
}

export function sepetiCiz(sepet, menuListesi, sepetKapsayici, toplamAdetEleman, toplamTutarEleman) {
  sepetKapsayici.replaceChildren();

  if (sepet.length === 0) {
    const bosMesaj = document.createElement("p");
    bosMesaj.classList.add("sepet-bos-mesaj");
    bosMesaj.textContent = "Sepetiniz boş.";
    sepetKapsayici.append(bosMesaj);
    toplamAdetEleman.textContent = "0";
    toplamTutarEleman.textContent = "0 TL";
    return;
  }

  let toplamAdet = 0;
  let toplamTutar = 0;

  for (const oge of sepet) {
    const urun = menuListesi.find((m) => m.id === oge.id);
    if (!urun) {
      continue;
    }

    const satirTutar = urun.fiyat * oge.adet;
    toplamAdet += oge.adet;
    toplamTutar += satirTutar;

    const satir = document.createElement("div");
    satir.classList.add("sepet-satir");

    const ustSatir = document.createElement("div");
    ustSatir.classList.add("sepet-satir-ust");

    const urunAd = document.createElement("span");
    urunAd.classList.add("sepet-urun-ad");
    urunAd.textContent = urun.ad;

    const satirToplam = document.createElement("span");
    satirToplam.classList.add("sepet-satir-toplam");
    satirToplam.textContent = `${satirTutar} TL`;

    ustSatir.append(urunAd, satirToplam);

    const altSatir = document.createElement("div");
    altSatir.classList.add("sepet-satir-alt");

    const kontroller = document.createElement("div");
    kontroller.classList.add("adet-kontrolleri");

    const azaltButon = document.createElement("button");
    azaltButon.type = "button";
    azaltButon.classList.add("adet-buton");
    azaltButon.textContent = "-";
    azaltButon.dataset.islem = "azalt";
    azaltButon.dataset.id = String(urun.id);
    azaltButon.setAttribute("aria-label", `${urun.ad} adet azalt`);

    const adetMetin = document.createElement("span");
    adetMetin.textContent = String(oge.adet);

    const artirButon = document.createElement("button");
    artirButon.type = "button";
    artirButon.classList.add("adet-buton");
    artirButon.textContent = "+";
    artirButon.dataset.islem = "artir";
    artirButon.dataset.id = String(urun.id);
    artirButon.setAttribute("aria-label", `${urun.ad} adet artır`);

    kontroller.append(azaltButon, adetMetin, artirButon);

    const cikarButon = document.createElement("button");
    cikarButon.type = "button";
    cikarButon.classList.add("cikar-buton");
    cikarButon.textContent = "Çıkar";
    cikarButon.dataset.islem = "cikar";
    cikarButon.dataset.id = String(urun.id);

    altSatir.append(kontroller, cikarButon);
    satir.append(ustSatir, altSatir);
    sepetKapsayici.append(satir);
  }

  toplamAdetEleman.textContent = String(toplamAdet);
  toplamTutarEleman.textContent = `${toplamTutar} TL`;
}