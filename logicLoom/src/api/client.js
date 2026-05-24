const json = async (r) => {
  const t = await r.text();
  try {
    return t ? JSON.parse(t) : null;
  } catch {
    return t;
  }
};

async function apiFetch(path, opts = {}) {
  const r = await fetch(path, {
    credentials: "include",
    ...opts,
    headers: {
      ...(opts.body && !(opts.body instanceof FormData) ? { "Content-Type": "application/json" } : {}),
      ...opts.headers,
    },
  });
  if (!r.ok) {
    const data = await json(r);
    const err = new Error(`API ${r.status}`);
    err.status = r.status;
    err.data = data;
    if (typeof data === "string" && data.trim()) {
      err.message = data.trim().slice(0, 300);
    } else if (data && typeof data === "object" && typeof data.error === "string") {
      err.message = data.error;
    }
    throw err;
  }
  return json(r);
}

function entityClient(name) {
  return {
    async list(sort = "-created_at", limit, skip, _fields) {
      const q = new URLSearchParams();
      if (sort) q.set("sort", sort);
      if (limit != null) q.set("limit", String(limit));
      if (skip != null) q.set("skip", String(skip));
      const qs = q.toString();
      return apiFetch(`/api/entities/${encodeURIComponent(name)}/list${qs ? `?${qs}` : ""}`);
    },
    async filter(filterObj, sort, limit, skip) {
      return apiFetch(`/api/entities/${encodeURIComponent(name)}/filter`, {
        method: "POST",
        body: JSON.stringify({
          filter: filterObj || {},
          sort: sort || "-created_at",
          limit,
          skip,
        }),
      });
    },
    async create(body) {
      return apiFetch(`/api/entities/${encodeURIComponent(name)}`, {
        method: "POST",
        body: JSON.stringify(body || {}),
      });
    },
    async update(id, patch) {
      return apiFetch(`/api/entities/${encodeURIComponent(name)}/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(patch || {}),
      });
    },
    async get(id) {
      return apiFetch(`/api/entities/${encodeURIComponent(name)}/${encodeURIComponent(id)}`);
    },
  };
}

const entities = {
  AIInterview: entityClient("AIInterview"),
  Badge: entityClient("Badge"),
  Contest: entityClient("Contest"),
  Course: entityClient("Course"),
  Discussion: entityClient("Discussion"),
  Problem: entityClient("Problem"),
  Submission: entityClient("Submission"),
  UserBadge: entityClient("UserBadge"),
  UserProgress: entityClient("UserProgress"),
};

export const api = {
  entities,

  auth: {
    async me() {
      const data = await apiFetch("/api/auth/me");
      return data.user;
    },
    async register(body) {
      return apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(body || {}),
      });
    },
    async login(email, password) {
      return apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
    },
    async loginGoogle({ credential }) {
      return apiFetch("/api/auth/google", {
        method: "POST",
        body: JSON.stringify({ credential }),
      });
    },
    logout(redirectUrl) {
      fetch("/api/auth/logout", { method: "POST", credentials: "include" }).finally(() => {
        if (redirectUrl === false) window.location.reload();
        else if (typeof redirectUrl === "string" && redirectUrl.length > 0) window.location.href = redirectUrl;
        else window.location.href = "/";
      });
    },
    redirectToLogin(returnUrl) {
      const q = returnUrl ? `?return=${encodeURIComponent(returnUrl)}` : "";
      window.location.href = `/login${q}`;
    },
  },

  integrations: {
    Core: {
      async InvokeLLM(payload) {
        return apiFetch("/api/integrations/core/invoke-llm", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      },
      async UploadFile({ file }) {
        const fd = new FormData();
        fd.append("file", file);
        const r = await fetch("/api/integrations/core/upload-file", {
          method: "POST",
          body: fd,
          credentials: "include",
        });
        if (!r.ok) throw new Error(`Upload ${r.status}`);
        return r.json();
      },
    },
  },
};

/** Drop-in alias for migrations from base44 */
export const base44 = api;
