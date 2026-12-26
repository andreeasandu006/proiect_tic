const { admin } = require("../firestore");

const invalidTokenCodes = new Set([
  "auth/argument-error",
  "auth/id-token-expired",
  "auth/id-token-revoked",
  "auth/invalid-id-token",
  "auth/tenant-id-mismatch",
]);

async function requireAuth(request, response, next) {
  const authorization = request.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return response.status(401).json({ error: "Trebuie să fii conectat." });
  }

  const token = authorization.slice("Bearer ".length).trim();

  if (!token) {
    return response.status(401).json({ error: "Tokenul de conectare lipsește." });
  }

  try {
    request.user = await admin.auth().verifyIdToken(token);
    return next();
  } catch (error) {
    if (invalidTokenCodes.has(error.code)) {
      return response.status(401).json({ error: "Tokenul de conectare nu este valid." });
    }

    console.error("Nu s-a putut verifica tokenul de conectare:", error);
    return response.status(500).json({ error: "Nu s-a putut verifica tokenul." });
  }
}

module.exports = requireAuth;
