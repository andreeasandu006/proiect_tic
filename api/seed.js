const { faker } = require("@faker-js/faker");
const { admin, db } = require("./src/firestore");

faker.seed(2026);

const shelters = [
  {
    id: "seed-ghencea",
    data: {
      name: "Adăpost Ghencea",
      city: "București",
      capacity: 40,
    },
  },
  {
    id: "seed-cluj",
    data: {
      name: "Adăpost Cluj",
      city: "Cluj-Napoca",
      capacity: 25,
    },
  },
  {
    id: "seed-pitesti",
    data: {
      name: "Adăpost Pitești",
      city: "Pitești",
      capacity: 20,
    },
  },
];

const animals = [
  {
    id: "seed-rex",
    data: {
      name: "Rex",
      species: "câine",
      age: faker.number.int({ min: 1, max: 10 }),
      status: "disponibil",
      shelter: { id: "seed-ghencea", name: "Adăpost Ghencea" },
      createdBy: "seed-script",
    },
  },
  {
    id: "seed-mia",
    data: {
      name: "Mia",
      species: "pisică",
      age: faker.number.int({ min: 1, max: 10 }),
      status: "rezervat",
      shelter: { id: "seed-cluj", name: "Adăpost Cluj" },
      createdBy: "seed-script",
    },
  },
  {
    id: "seed-toto",
    data: {
      name: "Toto",
      species: "câine",
      age: faker.number.int({ min: 1, max: 10 }),
      status: "adoptat",
      shelter: { id: "seed-ghencea", name: "Adăpost Ghencea" },
      createdBy: "seed-script",
    },
  },
  {
    id: "seed-luna",
    data: {
      name: "Luna",
      species: "pisică",
      age: 2,
      status: "disponibil",
      shelter: { id: "seed-pitesti", name: "Adăpost Pitești" },
      createdBy: "seed-script",
    },
  },
  {
    id: "seed-max",
    data: {
      name: "Max",
      species: "câine",
      age: 4,
      status: "rezervat",
      shelter: { id: "seed-pitesti", name: "Adăpost Pitești" },
      createdBy: "seed-script",
    },
  },
];

async function seedData() {
  try {
    const batch = db.batch();

    shelters.forEach((shelter) => {
      batch.set(db.collection("shelters").doc(shelter.id), shelter.data);
    });

    animals.forEach((animal) => {
      batch.set(db.collection("animals").doc(animal.id), animal.data);
    });

    await batch.commit();
    console.log("Au fost salvate 3 adăposturi și 5 animale de test.");
  } catch (error) {
    console.error("Nu s-au putut salva datele de test:", error);
    process.exitCode = 1;
  } finally {
    await admin.app().delete();
  }
}

seedData();
