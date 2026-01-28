// Precise distances (in KM) from Pannala, Kurunegala to major cities in Sri Lanka
// These are road distances, not straight-line distances

export const cityDistancesFromPannala: Record<string, number> = {
  // Colombo District
  Colombo: 70,
  Dehiwala: 75,
  Moratuwa: 80,
  Maharagama: 72,
  Kotte: 68,
  Nugegoda: 71,
  Homagama: 65,
  Kesbewa: 78,
  Kaduwela: 62,
  Kolonnawa: 66,

  // Gampaha District
  Gampaha: 45,
  Negombo: 55,
  Katunayake: 58,
  'Ja-Ela': 52,
  Wattala: 48,
  Kelaniya: 50,
  Minuwangoda: 38,
  Kadawatha: 46,
  Ragama: 47,
  Divulapitiya: 30,

  // Kalutara District
  Kalutara: 95,
  Panadura: 88,
  Horana: 82,
  Beruwala: 105,
  Aluthgama: 110,
  Matugama: 98,
  Wadduwa: 92,
  Bandaragama: 85,

  // Kandy District
  Kandy: 75,
  Peradeniya: 78,
  Gampola: 85,
  Nawalapitiya: 95,
  Katugastota: 73,
  Akurana: 80,
  Kadugannawa: 68,
  Wattegama: 88,

  // Matale District
  Matale: 95,
  Dambulla: 85,
  Sigiriya: 92,
  Galewela: 88,
  Rattota: 98,
  Ukuwela: 90,

  // Nuwara Eliya District
  'Nuwara Eliya': 125,
  Hatton: 115,
  Nanuoya: 120,
  Talawakelle: 118,
  Ginigathena: 110,
  Walapane: 130,

  // Galle District
  Galle: 125,
  Hikkaduwa: 115,
  Ambalangoda: 105,
  Elpitiya: 95,
  Bentota: 108,
  Baddegama: 118,
  Karapitiya: 123,

  // Matara District
  Matara: 155,
  Weligama: 145,
  Mirissa: 148,
  Akuressa: 138,
  Hakmana: 142,
  Deniyaya: 165,

  // Hambantota District
  Hambantota: 185,
  Tangalle: 175,
  Tissamaharama: 195,
  Ambalantota: 180,
  Beliatta: 170,

  // Jaffna District
  Jaffna: 355,
  Nallur: 358,
  Chavakachcheri: 345,
  'Point Pedro': 365,
  Karainagar: 360,

  // Kilinochchi District
  Kilinochchi: 325,
  Pallai: 320,
  Paranthan: 315,

  // Mannar District
  Mannar: 285,
  Madhu: 275,
  Nanattan: 280,

  // Vavuniya District
  Vavuniya: 255,
  Nedunkeni: 250,
  Omanthai: 260,

  // Mullaitivu District
  Mullaitivu: 345,
  Oddusuddan: 335,
  Puthukkudiyiruppu: 340,

  // Batticaloa District
  Batticaloa: 225,
  Kattankudy: 228,
  Eravur: 230,
  Kaluwanchikudy: 232,

  // Ampara District
  Ampara: 245,
  Kalmunai: 250,
  Akkaraipattu: 248,
  Sammanthurai: 252,

  // Trincomalee District
  Trincomalee: 205,
  Kinniya: 210,
  Mutur: 215,
  Kantale: 195,

  // Kurunegala District
  Kurunegala: 12,
  Kuliyapitiya: 25,
  Pannala: 0, // Home base
  Narammala: 18,
  Wariyapola: 22,
  Mawathagama: 28,
  Nikaweratiya: 35,

  // Puttalam District
  Puttalam: 65,
  Chilaw: 55,
  Wennappuwa: 48,
  Nattandiya: 52,
  Dankotuwa: 50,

  // Anuradhapura District
  Anuradhapura: 125,
  Kekirawa: 95,
  Medawachchiya: 145,
  Tambuttegama: 105,
  Eppawala: 115,

  // Polonnaruwa District
  Polonnaruwa: 155,
  Kaduruwela: 158,
  Medirigiriya: 165,
  Hingurakgoda: 148,

  // Badulla District
  Badulla: 165,
  Bandarawela: 175,
  Haputale: 180,
  Welimada: 170,
  Mahiyanganaya: 145,

  // Monaragala District
  Monaragala: 185,
  Wellawaya: 178,
  Bibile: 172,
  Buttala: 195,

  // Ratnapura District
  Ratnapura: 105,
  Embilipitiya: 125,
  Balangoda: 115,
  Pelmadulla: 110,
  Kahawatte: 118,

  // Kegalle District
  Kegalle: 48,
  Mawanella: 55,
  Warakapola: 42,
  Rambukkana: 52,
  Galigamuwa: 45
};

// Function to get distance for a city
export function getDistanceForCity(city: string): number {
  return cityDistancesFromPannala[city] || 50; // Default to 50km if city not found
}

// Function to calculate delivery cost (no base fee, only per KM)
export function calculateDeliveryCostForCity(
city: string,
perKmRate: number = 80,
isMember: boolean = false)
: {
  distance: number;
  deliveryFee: number;
  perKmRate: number;
  isMember: boolean;
} {
  const distance = getDistanceForCity(city);

  // Members get FREE delivery
  if (isMember) {
    return {
      distance,
      deliveryFee: 0,
      perKmRate,
      isMember: true
    };
  }

  // Non-members: Distance × Rate (no base fee)
  const deliveryFee = Math.ceil(distance) * perKmRate;

  return {
    distance,
    deliveryFee,
    perKmRate,
    isMember: false
  };
}