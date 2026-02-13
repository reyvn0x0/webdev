const { join } = require('path');
const { readFile, ...fs } = require('fs').promises;

const PATH = join(__dirname, 'public', 'Hallo.html');

const run = async () => {
  const stats = await fs.stat(PATH);
  console.log(stats);

  if (stats.isFile()) {
    const content = await readFile(PATH, { encoding: 'utf8' });
    console.log(content);
  }
};

run()
  .then(() => console.log('finished'))
  .catch((err) => console.error(err));
