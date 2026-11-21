/**
 * ASNEL Logistiek - Interactive Rate Calculator
 */

const DutchDistanceMatrix = {
  // Distances in km from Utrecht (hub)
  "amsterdam": { km: 40, min: 35 },
  "schiphol": { km: 45, min: 35 },
  "rotterdam": { km: 60, min: 45 },
  "den haag": { km: 65, min: 50 },
  "the hague": { km: 65, min: 50 },
  "eindhoven": { km: 85, min: 55 },
  "almere": { km: 42, min: 35 },
  "amersfoort": { km: 24, min: 20 },
  "arnhem": { km: 64, min: 50 },
  "nijmegen": { km: 74, min: 55 },
  "breda": { km: 72, min: 50 },
  "tilburg": { km: 80, min: 60 },
  "hilversum": { km: 26, min: 25 },
  "nieuwegein": { km: 10, min: 15 },
  "zeist": { km: 12, min: 15 },
  "houten": { km: 11, min: 15 },
  "maarssen": { km: 10, min: 15 },
  "de meern": { km: 8, min: 12 },
  "woerden": { km: 22, min: 25 },
  "veenendaal": { km: 38, min: 32 },
  "groningen": { km: 190, min: 120 },
  "maastricht": { km: 180, min: 115 },
  "zwolle": { km: 92, min: 65 },
  "leiden": { km: 55, min: 45 },
  "dordrecht": { km: 68, min: 50 },
  "haarlem": { km: 52, min: 45 },
  "utrecht": { km: 8, min: 15 } // local inner-city ride
};

function calculateDistance(origin, destination) {
  const normOrigin = (origin || "").toLowerCase().trim();
  const normDest = (destination || "").toLowerCase().trim();

  // If identical cities
  if (normOrigin === normDest && normOrigin.length > 0) {
    return { km: 8, min: 15 };
  }

  // Check direct matches from dictionary
  for (const [city, data] of Object.entries(DutchDistanceMatrix)) {
    if (normDest.includes(city) || normOrigin.includes(city)) {
      // If one of them is utrecht or it's measured from utrecht hub
      return data;
    }
  }

  // Check postal codes (Dutch 4 digits)
  const destMatch = normDest.match(/\b([1-9][0-9]{3})\b/);
  const origMatch = normOrigin.match(/\b([1-9][0-9]{3})\b/);

  if (destMatch || origMatch) {
    const pc = parseInt((destMatch || origMatch)[1], 10);
    if (pc >= 1000 && pc <= 1100) return { km: 40, min: 35 }; // Amsterdam
    if (pc === 1118) return { km: 45, min: 35 };              // Schiphol
    if (pc >= 1200 && pc <= 1299) return { km: 26, min: 25 }; // Hilversum
    if (pc >= 1300 && pc <= 1399) return { km: 42, min: 35 }; // Almere
    if (pc >= 2500 && pc <= 2599) return { km: 65, min: 50 }; // Den Haag
    if (pc >= 3000 && pc <= 3099) return { km: 60, min: 45 }; // Rotterdam
    if (pc >= 3500 && pc <= 3599) return { km: 10, min: 15 }; // Utrecht local
    if (pc >= 3430 && pc <= 3439) return { km: 10, min: 15 }; // Nieuwegein
    if (pc >= 3700 && pc <= 3799) return { km: 12, min: 15 }; // Zeist
    if (pc >= 3800 && pc <= 3899) return { km: 24, min: 20 }; // Amersfoort
    if (pc >= 5600 && pc <= 5699) return { km: 85, min: 55 }; // Eindhoven
    if (pc >= 6800 && pc <= 6899) return { km: 64, min: 50 }; // Arnhem
    if (pc >= 9700 && pc <= 9799) return { km: 190, min: 120 }; // Groningen
  }

  // Fallback realistic Dutch courier distance (avg. 45 km)
  return { km: 45, min: 40 };
}

function computeRates(distanceKm, serviceType, cargoType) {
  let baseRate = 35.00;
  let kmRate = 1.15;
  let cargoSurcharge = 0;

  switch (serviceType) {
    case "express":
      baseRate = 35.00;
      kmRate = 1.20;
      break;
    case "sameday":
      baseRate = 24.50;
      kmRate = 0.90;
      break;
    case "nextday":
      baseRate = 16.00;
      kmRate = 0.70;
      break;
    case "pallet":
      baseRate = 58.00;
      kmRate = 1.65;
      break;
    default:
      baseRate = 30.00;
      kmRate = 1.10;
  }

  switch (cargoType) {
    case "document":
      cargoSurcharge = 0;
      break;
    case "small":
      cargoSurcharge = 4.00;
      break;
    case "medium":
      cargoSurcharge = 9.50;
      break;
    case "pallet":
      cargoSurcharge = 28.00;
      break;
    default:
      cargoSurcharge = 0;
  }

  const distanceCost = distanceKm * kmRate;
  const subTotalBeforeFuel = baseRate + distanceCost + cargoSurcharge;
  const fuelSurchargePct = 0.095; // 9.5% Dutch logistics diesel index
  const fuelSurcharge = subTotalBeforeFuel * fuelSurchargePct;
  const totalExclVat = subTotalBeforeFuel + fuelSurcharge;
  const totalInclVat = totalExclVat * 1.21;

  return {
    distanceKm,
    baseRate: baseRate.toFixed(2),
    distanceCost: distanceCost.toFixed(2),
    cargoSurcharge: cargoSurcharge.toFixed(2),
    fuelSurcharge: fuelSurcharge.toFixed(2),
    totalExclVat: totalExclVat.toFixed(2),
    totalInclVat: totalInclVat.toFixed(2)
  };
}

// Attach to window
window.CourierCalculator = {
  calculateDistance,
  computeRates
};
