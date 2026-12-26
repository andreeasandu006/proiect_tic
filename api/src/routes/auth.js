const express = require("express");
const requireAuth = require("../middleware/auth");

const router = express.Router();

router.get("/me", requireAuth, (request, response) => {
  response.status(200).json({
    uid: request.user.uid,
    email: request.user.email || null,
  });
});

module.exports = router;
