const MAKSIMUM_ADET = 10;

export function sepeteEkle(sepet, urunId) {
  const mevcut = sepet.find((oge) => oge.id === urunId);

  if (mevcut) {
    if (mevcut.adet >= MAKSIMUM_ADET) {
      return sepet;
    }
    return sepet.map((oge) =>
      oge.id === urunId ? { ...oge, adet: oge.adet + 1 } : oge
    );
  }

  return [...sepet, { id: urunId, adet: 1 }];
}

export function adetArtir(sepet, urunId) {
  const mevcut = sepet.find((oge) => oge.id === urunId);
  if (!mevcut || mevcut.adet >= MAKSIMUM_ADET) {
    return sepet;
  }

  return sepet.map((oge) =>
    oge.id === urunId ? { ...oge, adet: oge.adet + 1 } : oge
  );
}

export function adetAzalt(sepet, urunId) {
  const mevcut = sepet.find((oge) => oge.id === urunId);
  if (!mevcut) {
    return sepet;
  }

  if (mevcut.adet <= 1) {
    return sepet.filter((oge) => oge.id !== urunId);
  }

  return sepet.map((oge) =>
    oge.id === urunId ? { ...oge, adet: oge.adet - 1 } : oge
  );
}

export function urunuCikar(sepet, urunId) {
  return sepet.filter((oge) => oge.id !== urunId);
}

export function sepetToplami(sepet, menuListesi) {
  let adet = 0;
  let tutar = 0;

  for (const oge of sepet) {
    const urun = menuListesi.find((m) => m.id === oge.id);
    if (urun) {
      adet += oge.adet;
      tutar += urun.fiyat * oge.adet;
    }
  }

  return { adet, tutar };
}