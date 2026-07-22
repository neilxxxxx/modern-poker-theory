export function createProgressSaveQueue<T>() {
  let revision = 0;
  let chain = Promise.resolve();

  return {
    enqueue(snapshot: T, save: (snapshot: T) => Promise<T>, apply: (snapshot: T) => void) {
      const currentRevision = ++revision;
      chain = chain
        .catch(() => undefined)
        .then(async () => {
          const saved = await save(snapshot);
          if (currentRevision === revision) apply(saved);
        });
      return chain;
    },
  };
}
