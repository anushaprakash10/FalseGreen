import fs from 'node:fs';
export function storage(dir) {
  fs.mkdirSync(dir, { recursive: true });
  const eventsPath = `${dir}/events.jsonl`;
  const log = (event, data = {}) => {
    const timestamp = new Date().toISOString();
    const entry = JSON.stringify({ timestamp, event, ...data });
    fs.appendFileSync(eventsPath, `${entry}\n`);
  };

  return {
    step: async (id, fn) => {
      const regex = /^[a-zA-Z0-9_-]+$/;
      const idMatch = regex.test(id);
      if (!idMatch) {
        throw new Error("Invalid ID format: must be alphanumeric with underscores and dashes only");
      }

      if (fs.existsSync(`${dir}/${id}.json`)) {
        const saved = JSON.parse(fs.readFileSync(`${dir}/${id}.json`, 'utf8'));
        log('reuse', { id });
        return saved;
      }

      log('started', { id });
      try {
        const result = await fn();
        const tempPath = `${dir}/${id}.tmp`;
        fs.writeFileSync(tempPath, JSON.stringify(result, null, 2), {flush:true});
        fs.renameSync(tempPath, `${dir}/${id}.json`);
        log('done', { id });
        return result;
      } catch (error) {
        log('error', { id, error: error.message });
        throw error;
      }
    },
    log
  };
}
