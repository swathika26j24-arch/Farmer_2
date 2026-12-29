export function createReminderRecordStore({ persist, onChange }) {
  let records = [];
  let queue = Promise.resolve();
  let resolveReady;
  const ready = new Promise((resolve) => {
    resolveReady = resolve;
  });

  return {
    get records() {
      return records;
    },
    hydrate(initialRecords) {
      records = Array.isArray(initialRecords) ? initialRecords : [];
      onChange(records);
      resolveReady();
    },
    update(updater) {
      const operation = queue.then(async () => {
        await ready;
        const previous = records;
        const next = await updater(previous);
        if (next === previous) {
          return { ok: true, changed: false };
        }

        const saved = await persist(next);
        if (!saved) {
          return { ok: false, changed: false };
        }

        records = next;
        onChange(next);
        return { ok: true, changed: true };
      });

      queue = operation.then(
        () => undefined,
        () => undefined
      );
      return operation;
    },
  };
}
