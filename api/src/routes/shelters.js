const express = require("express");
const { db } = require("../firestore");

const router = express.Router();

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
