
import fs from 'fs/promises';

export const read = async (filename) => {
  const a = 1;
  const data = await fs.readFile(filename);
  return JSON.parse(data);
};

export const write = async (filename, data) => {
  await fs.writeFile(filename, JSON.stringify(data));
};
