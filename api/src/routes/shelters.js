const express = require("express");
const { db } = require("../firestore");
const requireAuth = require("../middleware/auth");
const { validateShelter } = require("../validation");

const router = express.Router();

function sendValidationError(response, error) {
  return response.status(400).json({ error });
}

router.get("/", async (request, response) => {
  try {
    const snapshot = await db.collection("shelters").get();
    const shelters = snapshot.docs.map((document) => ({
      ...document.data(),
      id: document.id,
    }));

    response.status(200).json(shelters);
  } catch (error) {
    console.error("Nu s-au putut încărca adăposturile:", error);
    response.status(500).json({ error: "Nu s-au putut încărca adăposturile." });
  }
});

router.post("/", requireAuth, async (request, response) => {
  const validation = validateShelter(request.body);

  if (validation.error) {
    return sendValidationError(response, validation.error);
  }

  try {
    const document = await db.collection("shelters").add(validation.value);
    response.status(201).json({ ...validation.value, id: document.id });
  } catch (error) {
    console.error("Nu s-a putut adăuga adăpostul:", error);
    response.status(500).json({ error: "Nu s-a putut adăuga adăpostul." });
  }
});

router.put("/:id", requireAuth, async (request, response) => {
  const validation = validateShelter(request.body);

  if (validation.error) {
    return sendValidationError(response, validation.error);
  }

  try {
    const shelterRef = db.collection("shelters").doc(request.params.id);
    const shelter = await shelterRef.get();

    if (!shelter.exists) {
      return response.status(404).json({ error: "Adăpostul nu a fost găsit." });
    }

    const animals = await db
      .collection("animals")
      .where("shelter.id", "==", request.params.id)
      .get();
    const batch = db.batch();

    batch.update(shelterRef, validation.value);
    animals.docs.forEach((animal) => {
      batch.update(animal.ref, {
        "shelter.name": validation.value.name,
      });
    });

    await batch.commit();
    response.status(200).json({ ...validation.value, id: request.params.id });
  } catch (error) {
    console.error("Nu s-a putut modifica adăpostul:", error);
    response.status(500).json({ error: "Nu s-a putut modifica adăpostul." });
  }
});

router.delete("/:id", requireAuth, async (request, response) => {
  try {
    const shelterRef = db.collection("shelters").doc(request.params.id);
    const shelter = await shelterRef.get();

    if (!shelter.exists) {
      return response.status(404).json({ error: "Adăpostul nu a fost găsit." });
    }

    const animals = await db
      .collection("animals")
      .where("shelter.id", "==", request.params.id)
      .limit(1)
      .get();

    if (!animals.empty) {
      return response.status(409).json({
        error: "Adăpostul nu poate fi șters cât timp are animale.",
      });
    }

    await shelterRef.delete();
    response.status(200).json({ message: "Adăpostul a fost șters." });
  } catch (error) {
    console.error("Nu s-a putut șterge adăpostul:", error);
    response.status(500).json({ error: "Nu s-a putut șterge adăpostul." });
  }
});

router.get("/:id", async (request, response) => {
  try {
    const document = await db.collection("shelters").doc(request.params.id).get();

    if (!document.exists) {
      return response.status(404).json({ error: "Adăpostul nu a fost găsit." });
    }

    response.status(200).json({
      ...document.data(),
      id: document.id,
    });
  } catch (error) {
    console.error("Nu s-a putut încărca adăpostul:", error);
    response.status(500).json({ error: "Nu s-a putut încărca adăpostul." });
  }
});

module.exports = router;
