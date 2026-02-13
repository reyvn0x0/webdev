const chalk = require('chalk');
const { random } = require('lodash');
const { v4 } = require('uuid');
const { appendFile } = require('fs-extra');
const { join } = require('path');

const LOG_LEVELS = ['debug', 'info', 'warn', 'error'];

const getRandomLogLevel = () => {
  return LOG_LEVELS[random(0, LOG_LEVELS.length - 1)];
};

const getRandomUuid = () => {
  return v4();
};

const log = async (level, message) => {
  let coloredLogLevel;

  switch (level) {
    case 'info':
      coloredLogLevel = chalk.blue('info');
      break;
    case 'warn':
      coloredLogLevel = chalk.yellow('warn');
      break;
    case 'error':
      coloredLogLevel = chalk.red('error');
      break;
    default:
      coloredLogLevel = chalk.gray(level);
  }

  const date = new Date().toISOString();

  console.log(`${chalk.gray(date)} ${coloredLogLevel} ${message}`);

  await appendFile(join(__dirname, 'log.txt'), `${date} ${level} ${message}\n`);
};

const main = () => {
  setInterval(() => {
    const level = getRandomLogLevel();
    const message = getRandomUuid();
    log(level, message);
  }, 1000);
};

main();
