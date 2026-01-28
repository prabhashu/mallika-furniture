// Distance calculation utility using Google Maps APIs

export interface DistanceResult {
  distance: number; // in kilometers
  duration: number; // in minutes
  distanceText: string;
  durationText: string;
}

export interface DeliveryCostResult {
  distance: number;
  deliveryFee: number;
  perKmRate: number;
  isMember?: boolean;
}

// Store location (Mallika Furniture, Pannala)
const STORE_LOCATION = {
  address: 'Pannala, Kurunegala, Sri Lanka',
  lat: 7.3333,
  lng: 80.0167
};

/**
 * Get coordinates from address using Google Maps Geocoding API
 */
export async function geocodeAddress(
address: string,
googleMapsApiKey: string)
: Promise<{lat: number;lng: number;}> {
  if (!googleMapsApiKey) {
    throw new Error('Google Maps API key is required');
  }

  const encodedAddress = encodeURIComponent(address);
  const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodedAddress}&key=${googleMapsApiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.status !== 'OK') {
      throw new Error(`Geocoding error: ${data.status}`);
    }

    const location = data.results[0]?.geometry?.location;

    if (!location) {
      throw new Error('Unable to find location coordinates');
    }

    return {
      lat: location.lat,
      lng: location.lng
    };
  } catch (error) {
    console.error('Geocoding error:', error);
    throw error;
  }
}

/**
 * Calculate exact distance using Google Maps Distance Matrix API
 */
export async function calculateExactDistance(
fullAddress: string,
googleMapsApiKey: string)
: Promise<DistanceResult> {
  if (!googleMapsApiKey) {
    throw new Error('Google Maps API key is required');
  }

  const origin = encodeURIComponent(STORE_LOCATION.address);
  const destination = encodeURIComponent(fullAddress);

  const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${origin}&destinations=${destination}&key=${googleMapsApiKey}&mode=driving`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.status !== 'OK') {
      throw new Error(`Distance Matrix API error: ${data.status}`);
    }

    const element = data.rows[0]?.elements[0];

    if (element.status !== 'OK') {
      throw new Error(`Unable to calculate distance: ${element.status}`);
    }

    const distanceInMeters = element.distance.value;
    const durationInSeconds = element.duration.value;

    return {
      distance: distanceInMeters / 1000, // Convert to kilometers
      duration: Math.round(durationInSeconds / 60), // Convert to minutes
      distanceText: element.distance.text,
      durationText: element.duration.text
    };
  } catch (error) {
    console.error('Distance calculation error:', error);
    throw error;
  }
}

/**
 * Calculate delivery cost based on distance and rate
 * NO BASE FEE - Only per KM charge
 * Members get FREE delivery
 */
export function calculateDeliveryCost(
distance: number,
perKmRate: number = 80,
isMember: boolean = false)
: DeliveryCostResult {
  // Members get FREE delivery
  if (isMember) {
    return {
      distance,
      deliveryFee: 0,
      perKmRate,
      isMember: true
    };
  }

  // Non-members: Distance × Rate (NO BASE FEE)
  const deliveryFee = Math.ceil(distance) * perKmRate;

  return {
    distance,
    deliveryFee,
    perKmRate,
    isMember: false
  };
}

/**
 * Estimate delivery cost without API (fallback)
 * Uses approximate distances based on district
 * NO BASE FEE
 */
export function estimateDeliveryCostByDistrict(
district: string,
perKmRate: number = 80,
isMember: boolean = false)
: DeliveryCostResult {
  // Approximate distances from Pannala to district capitals (in km)
  const districtDistances: Record<string, number> = {
    Kurunegala: 15,
    Colombo: 70,
    Gampaha: 50,
    Kalutara: 90,
    Kandy: 80,
    Matale: 100,
    'Nuwara Eliya': 130,
    Galle: 120,
    Matara: 150,
    Hambantota: 180,
    Jaffna: 350,
    Kilinochchi: 320,
    Mannar: 280,
    Vavuniya: 250,
    Mullaitivu: 340,
    Batticaloa: 220,
    Ampara: 240,
    Trincomalee: 200,
    Puttalam: 60,
    Anuradhapura: 120,
    Polonnaruwa: 150,
    Badulla: 160,
    Monaragala: 180,
    Ratnapura: 100,
    Kegalle: 50
  };

  const estimatedDistance = districtDistances[district] || 50;

  return calculateDeliveryCost(estimatedDistance, perKmRate, isMember);
}