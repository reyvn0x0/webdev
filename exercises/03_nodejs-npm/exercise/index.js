const LOG_LEVELS = ['debug', 'info', 'warn', 'error'];

const getRandomLogLevel = () => {
  // Not implemented
};

const getRandomUuid = () => {
  // Not implemented
};

const log = async (level, message) => {
  console.log('not implemented');
};

const main = () => {
  setInterval(() => {
    const level = getRandomLogLevel();
    const message = getRandomUuid();
    log(level, message);
  }, 1000);
};

main();
