import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { SEED_MATERIALS } from './seed.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR   = join(__dirname, 'data');
const SUBS_PATH  = join(DATA_DIR, 'subscribers.json');

mkdirSync(DATA_DIR, { recursive: true });

function readSubs() {
  if (!existsSync(SUBS_PATH)) return [];
  return JSON.parse(readFileSync(SUBS_PATH, 'utf8'));
}

function writeSubs(subs) {
  writeFileSync(SUBS_PATH, JSON.stringify(subs, null, 2), 'utf8');
}

export const db = {
  subscribers: {
    add(email, branch = 'general') {
      const subs  = readSubs();
      const clean = email.toLowerCase().trim();
      if (subs.some(s => s.email === clean)) return { alreadyExists: true };
      const record = { id: Date.now(), email: clean, branch, created_at: new Date().toISOString() };
      writeSubs([...subs, record]);
      return { alreadyExists: false, record };
    },
  },

  materials: {
    all({ branch, type, access } = {}) {
      let data = SEED_MATERIALS;
      if (branch) data = data.filter(m => m.branch === branch);
      if (type)   data = data.filter(m => m.type   === type);
      if (access) data = data.filter(m => m.access  === access);
      return data;
    },
    get(id) {
      return SEED_MATERIALS.find(m => m.id === Number(id)) ?? null;
    },
  },
};
