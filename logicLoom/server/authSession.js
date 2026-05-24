/**
 * Regenerate session (when available), persist user, then respond.
 * Uses session.save() so the Set-Cookie header is reliable before res.json().
 */
export function commitUserSession(req, res, user) {
  return new Promise((resolve, reject) => {
    const persistAndRespond = () => {
      req.session.user = user;
      req.session.save((saveErr) => {
        if (saveErr) {
          console.error("[logicloom] session.save failed:", saveErr.message);
          if (!res.headersSent) {
            res.status(500).json({ error: "Could not create session" });
          }
          reject(saveErr);
          return;
        }
        res.json({ user: req.session.user });
        resolve();
      });
    };

    if (typeof req.session.regenerate === "function") {
      req.session.regenerate((regenErr) => {
        if (regenErr) {
          console.warn("[logicloom] session.regenerate failed, continuing:", regenErr.message);
        }
        persistAndRespond();
      });
      return;
    }
    persistAndRespond();
  });
}
