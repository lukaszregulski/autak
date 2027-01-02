// Adapt the bundled tournament serializer to an independent career slot.
// Never remove a legacy save until its exact contents have been copied.
function careerStorage(storage, originalKey) {
  const careerKey = originalKey + ".career";
  const career = {
    getItem: () => storage.getItem(careerKey),
    setItem: (_, value) => storage.setItem(careerKey, value),
    removeItem: () => storage.removeItem(careerKey),
  };
  return function slot(isCareer) {
    if (!storage) return null;
    let legacy;
    try {
      legacy = storage.getItem(originalKey);
    } catch {
      return null;
    }
    let oldCareer;
    try {
      oldCareer = legacy && JSON.parse(legacy)?.cfg?.career;
    } catch {
      // Invalid tournament data should not hide a valid separate career.
    }
    if (oldCareer) {
      try {
        const current = storage.getItem(careerKey);
        if (!current) storage.setItem(careerKey, legacy);
        if (storage.getItem(careerKey) === legacy)
          storage.removeItem(originalKey);
        else return isCareer ? career : null;
      } catch {
        // Keep playing from the original slot if the migration cannot be written.
        return isCareer ? storage : null;
      }
    }
    return isCareer ? career : storage;
  };
}

function careerProgress(profile, tournament) {
  const stage = tournament.cfg.career?.stage;
  if (!tournament.done || !Number.isInteger(stage) || stage < 0 || stage > 3)
    return;
  const rank = tournament
    .standings()
    .find((row) => row.car === tournament.cfg.car);
  if (!rank) return;
  profile.best ??= {};
  profile.best[stage] = Math.min(profile.best[stage] || Infinity, rank.pos);
  if (rank.pos <= 3 && stage === (profile.cups || 0)) {
    profile.cups = stage + 1;
    return profile.cups;
  }
}
