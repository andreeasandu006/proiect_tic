const express = require("express");
const { db } = require("../firestore");
const requireAuth = require("../middleware/auth");
const { validateAnimal } = require("../validation");

const router = express.Router();

function sendValidationError(response, error) {
  return response.status(400).json({ error });
}

router.get("/", async (request, response) => {
  try {
    const snapshot = await db.collection("animals").get();
    const animals = snapshot.docs.map((document) => ({
      ...document.data(),
      id: document.id,
    }));

    response.status(200).json(animals);
  } catch (error) {
    console.error("Nu s-au putut încărca animalele:", error);
    response.status(500).json({ error: "Nu s-au putut încărca animalele." });
  }
});

router.post("/", requireAuth, async (request, response) => {
  const validation = validateAnimal(request.body);

  if (validation.error) {
    return sendValidationError(response, validation.error);
  }

  try {
    const shelterRef = db.collection("shelters").doc(validation.value.shelterId);
    const shelter = await shelterRef.get();

    if (!shelter.exists) {
      return response.status(400).json({ error: "Adăpostul selectat nu există." });
    }

    const animal = {
      name: validation.value.name,
      species: validation.value.species,
      age: validation.value.age,
      status: validation.value.status,
      shelter: { id: shelter.id, name: shelter.data().name },
      createdBy: request.user.uid,
    };
    const document = await db.collection("animals").add(animal);

    response.status(201).json({ ...animal, id: document.id });
  } catch (error) {
    console.error("Nu s-a putut adăuga animalul:", error);
    response.status(500).json({ error: "Nu s-a putut adăuga animalul." });
  }
});

router.put("/:id", requireAuth, async (request, response) => {
  const validation = validateAnimal(request.body);

  if (validation.error) {
    return sendValidationError(response, validation.error);
  }

  try {
    const animalRef = db.collection("animals").doc(request.params.id);
    const animalDocument = await animalRef.get();

    if (!animalDocument.exists) {
      return response.status(404).json({ error: "Animalul nu a fost găsit." });
    }

    const shelter = await db
      .collection("shelters")
      .doc(validation.value.shelterId)
      .get();

    if (!shelter.exists) {
      return response.status(400).json({ error: "Adăpostul selectat nu există." });
    }

    const animal = {
      name: validation.value.name,
      species: validation.value.species,
      age: validation.value.age,
      status: validation.value.status,
      shelter: { id: shelter.id, name: shelter.data().name },
      createdBy: animalDocument.data().createdBy || request.user.uid,
    };

    await animalRef.set(animal);
    response.status(200).json({ ...animal, id: animalDocument.id });
  } catch (error) {
    console.error("Nu s-a putut modifica animalul:", error);
    response.status(500).json({ error: "Nu s-a putut modifica animalul." });
  }
});

router.delete("/:id", requireAuth, async (request, response) => {
  try {
    const animalRef = db.collection("animals").doc(request.params.id);
    const animal = await animalRef.get();

    if (!animal.exists) {
      return response.status(404).json({ error: "Animalul nu a fost găsit." });
    }

    await animalRef.delete();
    response.status(200).json({ message: "Animalul a fost șters." });
  } catch (error) {
    console.error("Nu s-a putut șterge animalul:", error);
    response.status(500).json({ error: "Nu s-a putut șterge animalul." });
  }
});

router.get("/:id", async (request, response) => {
  try {
    const document = await db.collection("animals").doc(request.params.id).get();

    if (!document.exists) {
      return response.status(404).json({ error: "Animalul nu a fost găsit." });
    }

    response.status(200).json({
      ...document.data(),
      id: document.id,
    });
  } catch (error) {
    console.error("Nu s-a putut încărca animalul:", error);
    response.status(500).json({ error: "Nu s-a putut încărca animalul." });
  }
});

module.exports = router;
