/** Real jewellery photography, hosted locally for reliable showroom display. */
export const goldImages: Record<string, string> = {
  necklace1: '/jewellery/necklace.jpg',
  necklace2: '/jewellery/collection.jpg',
  ring1: '/jewellery/ring.jpg',
  bangle1: '/jewellery/bangles.jpg',
  earring1: '/jewellery/jhumka.jpg',
  coin1: '/jewellery/coins.jpg',
  coin2: '/jewellery/bars.jpg',
  bars: '/jewellery/bars.jpg',
  set1: '/jewellery/collection.jpg',
  chain1: '/jewellery/chain.jpg',
  bridal: '/jewellery/mangalsutra.jpg',
  hero: '/jewellery/collection.jpg',
  heroAlt: '/jewellery/necklace.jpg',
  mangalsutra: '/jewellery/mangalsutra.jpg',
  anklet: '/jewellery/anklet.jpg',
  nose: '/jewellery/nose.jpg',
  gold1: '/jewellery/collection.jpg',
  gold2: '/jewellery/ring.jpg',
  gold3: '/jewellery/bangles.jpg',
  gold4: '/jewellery/jhumka.jpg',
  gold5: '/jewellery/coins.jpg',
  gold6: '/jewellery/necklace.jpg',
  gold7: '/jewellery/chain.jpg',
  gold8: '/jewellery/bars.jpg',
};

export const designImages: Record<string, string> = {
  'Royal Necklace Set': goldImages.necklace1,
  'Royal Necklace': goldImages.necklace1,
  'Antique Bangles Pair': goldImages.bangle1,
  'Antique Bangles': goldImages.bangle1,
  'Diamond Cut Chain': goldImages.chain1,
  'Temple Jewelry Set': goldImages.set1,
  'Temple Set': goldImages.set1,
  'Minimalist Ring': goldImages.ring1,
  'Diamond Ring': goldImages.ring1,
  'Jhumka Earrings': goldImages.earring1,
  'Gold Coin 10g': goldImages.coin1,
  'Gold Coin': goldImages.coin1,
  'Bridal Choker': goldImages.bridal,
  'Anklet Pair': goldImages.anklet,
  Mangalsutra: goldImages.mangalsutra,
  'Nose Ring': goldImages.nose,
  'Gold Bar 50g': goldImages.coin2,
  'Gold Bar': goldImages.coin2,
};

export function getGoldImage(designName: string): string {
  return designImages[designName] || goldImages.gold1;
}

export function getRandomGoldImage(): string {
  const images = Object.values(goldImages);
  return images[Math.floor(Math.random() * images.length)];
}
