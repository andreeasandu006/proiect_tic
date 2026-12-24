const express = require("express");
const { db } = require("../firestore");

const router = express.Router();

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
