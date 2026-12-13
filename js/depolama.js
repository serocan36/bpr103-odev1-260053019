const TEMA_ANAHTARI = "karsCafeTema";
const SEPET_ANAHTARI = "karsCafeSepet";
const FILTRE_ANAHTARI = "karsCafeFiltre";
const TALEPLER_ANAHTARI = "karsCafeTalepler";

export function temaOku() {
  return localStorage.getItem(TEMA_ANAHTARI) || "acik";
}

export function temaKaydet(tema) {
  localStorage.setItem(TEMA_ANAHTARI, tema);
}

export function sepetOku() {
  const kayit = localStorage.getItem(SEPET_ANAHTARI);
  if (!kayit) {
    return [];
  }
  const veri = JSON.parse(kayit);
  return Array.isArray(veri) ? veri : [];
}

export function sepetKaydet(sepet) {
  localStorage.setItem(SEPET_ANAHTARI, JSON.stringify(sepet));
}

export function filtreOku() {
  return localStorage.getItem(FILTRE_ANAHTARI) || "tumu";
}

export function filtreKaydet(kategori) {
  localStorage.setItem(FILTRE_ANAHTARI, kategori);
}

export function talepleriOku() {
  const kayit = localStorage.getItem(TALEPLER_ANAHTARI);
  if (!kayit) {
    return [];
  }
  const veri = JSON.parse(kayit);
  return Array.isArray(veri) ? veri : [];
}

export function talepleriKaydet(talepler) {
  localStorage.setItem(TALEPLER_ANAHTARI, JSON.stringify(talepler));
}