const test = require("node:test");
const assert = require("node:assert/strict");
const { validateAnimal, validateShelter } = require("../src/validation");

test("valid shelter data is trimmed and accepted", () => {
  const result = validateShelter({
    name: "  Adăpost Pitești ",
    city: " Pitești ",
    capacity: 20,
  });

  assert.deepEqual(result.value, {
    name: "Adăpost Pitești",
    city: "Pitești",
    capacity: 20,
  });
});

test("shelter capacity must be a positive integer", () => {
  assert.match(validateShelter({ name: "A", city: "B", capacity: 0 }).error, /capacitatea/i);
  assert.match(validateShelter({ name: "A", city: "B", capacity: 1.5 }).error, /capacitatea/i);
});

test("valid animal data is accepted", () => {
  const result = validateAnimal({
    name: " Rex ",
    species: "câine",
    age: 3,
    status: "disponibil",
    shelter: { id: "shelter-1", name: "ignored client name" },
  });

  assert.deepEqual(result.value, {
    name: "Rex",
    species: "câine",
    age: 3,
    status: "disponibil",
    shelterId: "shelter-1",
  });
});

test("animal species and status must be allowed values", () => {
  const animal = {
    name: "Rex",
    species: "dragon",
    age: 3,
    status: "disponibil",
    shelter: { id: "shelter-1" },
  };
  assert.match(validateAnimal(animal).error, /specia/i);

  animal.species = "câine";
  animal.status = "pierdut";
  assert.match(validateAnimal(animal).error, /statusul/i);
});

test("animal age cannot be negative or a string", () => {
  const animal = {
    name: "Rex",
    species: "câine",
    age: -1,
    status: "disponibil",
    shelter: { id: "shelter-1" },
  };
  assert.match(validateAnimal(animal).error, /vârsta/i);

  animal.age = "3";
  assert.match(validateAnimal(animal).error, /vârsta/i);
});

test("animal must reference a shelter ID", () => {
  const animal = {
    name: "Rex",
    species: "câine",
    age: 3,
    status: "disponibil",
    shelter: {},
  };
  assert.match(validateAnimal(animal).error, /adăpost/i);
});
