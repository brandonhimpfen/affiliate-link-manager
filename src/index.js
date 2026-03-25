function nowIso() {
  return new Date().toISOString();
}

function normalizeEntry(key, entry, existingMeta = {}) {
  if (!key || typeof key !== "string") {
    throw new TypeError("Link key must be a non-empty string.");
  }

  if (!entry || typeof entry !== "object") {
    throw new TypeError("Link entry must be an object.");
  }

  if (!entry.name || typeof entry.name !== "string") {
    throw new TypeError(`Link "${key}" must include a valid name.`);
  }

  if (!entry.url || typeof entry.url !== "string") {
    throw new TypeError(`Link "${key}" must include a valid url.`);
  }

  const createdAt = existingMeta.createdAt ?? nowIso();

  return {
    key,
    name: entry.name,
    url: entry.url,
    category: entry.category ?? null,
    tags: Array.isArray(entry.tags) ? [...new Set(entry.tags)] : [],
    active: entry.active ?? true,
    meta: {
      createdAt,
      updatedAt: nowIso()
    }
  };
}

export function createAffiliateRegistry(entries = []) {
  if (!Array.isArray(entries)) {
    throw new TypeError("Registry entries must be an array.");
  }

  const registry = new Map();

  for (const entry of entries) {
    if (!entry || typeof entry !== "object") {
      throw new TypeError("Each registry entry must be an object.");
    }
    const key = entry.key;
    const normalized = normalizeEntry(key, entry, entry.meta ?? {});
    registry.set(key, normalized);
  }

  return registry;
}

export function setAffiliateLink(registry, key, entry) {
  assertRegistry(registry);
  const existing = registry.get(key);
  const normalized = normalizeEntry(key, entry, existing?.meta ?? {});
  registry.set(key, normalized);
  return normalized;
}

export function getAffiliateLink(registry, key) {
  assertRegistry(registry);
  return registry.get(key) ?? null;
}

export function hasAffiliateLink(registry, key) {
  assertRegistry(registry);
  return registry.has(key);
}

export function removeAffiliateLink(registry, key) {
  assertRegistry(registry);
  return registry.delete(key);
}

export function resolveAffiliateUrl(registry, key, options = {}) {
  assertRegistry(registry);
  const entry = registry.get(key);

  if (!entry) {
    throw new Error(`Affiliate link "${key}" not found.`);
  }

  if (!entry.active && !options.allowInactive) {
    throw new Error(`Affiliate link "${key}" is inactive.`);
  }

  return entry.url;
}

export function listAffiliateLinks(registry) {
  assertRegistry(registry);
  return Array.from(registry.values());
}

export function filterAffiliateLinksByCategory(registry, category) {
  assertRegistry(registry);
  return listAffiliateLinks(registry).filter((entry) => entry.category === category);
}

export function filterAffiliateLinksByTag(registry, tag) {
  assertRegistry(registry);
  return listAffiliateLinks(registry).filter((entry) => entry.tags.includes(tag));
}

export function deactivateAffiliateLink(registry, key) {
  assertRegistry(registry);
  const entry = registry.get(key);

  if (!entry) {
    throw new Error(`Affiliate link "${key}" not found.`);
  }

  const updated = {
    ...entry,
    active: false,
    meta: {
      ...entry.meta,
      updatedAt: nowIso()
    }
  };

  registry.set(key, updated);
  return updated;
}

function assertRegistry(registry) {
  if (!(registry instanceof Map)) {
    throw new TypeError("Registry must be a Map created by createAffiliateRegistry.");
  }
}
