const allowedSpecies = new Set(["câine", "pisică", "altul"]);
const allowedStatuses = new Set(["disponibil", "rezervat", "adoptat"]);

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function validateShelter(body) {
  if (!isObject(body)) {
    return { error: "Trimite datele adăpostului ca obiect JSON." };
  }

  const { name, city, capacity } = body;

  if (typeof name !== "string" || !name.trim()) {
    return { error: "Numele adăpostului este obligatoriu." };
  }

  if (typeof city !== "string" || !city.trim()) {
    return { error: "Orașul este obligatoriu." };
  }

  if (!Number.isInteger(capacity) || capacity <= 0) {
    return { error: "Capacitatea trebuie să fie un număr întreg mai mare decât 0." };
  }

  return {
    value: {
      name: name.trim(),
      city: city.trim(),
      capacity,
    },
  };
}

function validateAnimal(body) {
  if (!isObject(body)) {
    return { error: "Trimite datele animalului ca obiect JSON." };
  }

  const { name, species, age, status, shelter } = body;

  if (typeof name !== "string" || !name.trim()) {
    return { error: "Numele animalului este obligatoriu." };
  }

  if (!allowedSpecies.has(species)) {
    return { error: "Specia trebuie să fie câine, pisică sau altul." };
  }

  if (typeof age !== "number" || !Number.isFinite(age) || age < 0) {
    return { error: "Vârsta trebuie să fie un număr mai mare sau egal cu 0." };
  }

  if (!allowedStatuses.has(status)) {
    return { error: "Statusul trebuie să fie disponibil, rezervat sau adoptat." };
  }

  if (!isObject(shelter) || typeof shelter.id !== "string" || !shelter.id.trim()) {
    return { error: "Selectează un adăpost valid." };
  }

  return {
    value: {
      name: name.trim(),
      species,
      age,
      status,
      shelterId: shelter.id.trim(),
    },
  };
}

module.exports = { validateAnimal, validateShelter };
