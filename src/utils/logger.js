const fs = require('fs');
const path = require('path');

// ANSI color codes
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  bgRed: '\x1b[41m',
  bgGreen: '\x1b[42m',
  bgYellow: '\x1b[43m',
  bgBlue: '\x1b[44m',
  bgMagenta: '\x1b[45m',
  bgCyan: '\x1b[46m',
  bgWhite: '\x1b[47m'
};

// Log levels
const LOG_LEVELS = {
  ERROR: 0,
  WARN: 1,
  INFO: 2,
  DEBUG: 3
};

class Logger {
  constructor(options = {}) {
    this.level = options.level || 'INFO';
    this.timestamp = options.timestamp !== false;
    this.colors = options.colors !== false;
    this.logToFile = options.logToFile !== false;
    this.logDir = options.logDir || 'logs';
    this.maxFileSize = options.maxFileSize || 5 * 1024 * 1024; // 5MB
    this.maxFiles = options.maxFiles || 5;
    
    // Ensure logs directory exists
    if (this.logToFile) {
      this.ensureLogDirectory();
    }
  }

  ensureLogDirectory() {
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  getTimestamp() {
    const now = new Date();
    return now.toISOString();
  }

  formatMessage(level, message, data = null) {
    const timestamp = this.getTimestamp();
    const levelStr = level.padEnd(5);
    
    let formattedMessage = `[${timestamp}] [${levelStr}] ${message}`;
    
    if (data) {
      if (typeof data === 'object') {
        formattedMessage += `\n${JSON.stringify(data, null, 2)}`;
      } else {
        formattedMessage += ` ${data}`;
      }
    }

    return formattedMessage;
  }

  colorize(message, color) {
    if (!this.colors) return message;
    return `${color}${message}${colors.reset}`;
  }

  writeToFile(message) {
    if (!this.logToFile) return;

    const date = new Date();
    const fileName = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}.log`;
    const filePath = path.join(this.logDir, fileName);

    try {
      fs.appendFileSync(filePath, message + '\n');
    } catch (error) {
      console.error('Failed to write to log file:', error);
    }
  }

  log(level, message, data = null) {
    if (LOG_LEVELS[level] > LOG_LEVELS[this.level]) {
      return;
    }

    const formattedMessage = this.formatMessage(level, message, data);
    
    // Console output with colors
    let consoleMessage = formattedMessage;
    switch (level) {
      case 'ERROR':
        consoleMessage = this.colorize(formattedMessage, colors.red + colors.bright);
        break;
      case 'WARN':
        consoleMessage = this.colorize(formattedMessage, colors.yellow);
        break;
      case 'INFO':
        consoleMessage = this.colorize(formattedMessage, colors.green);
        break;
      case 'DEBUG':
        consoleMessage = this.colorize(formattedMessage, colors.cyan);
        break;
      default:
        consoleMessage = this.colorize(formattedMessage, colors.white);
    }

    console.log(consoleMessage);
    this.writeToFile(formattedMessage);
  }

  error(message, data = null) {
    this.log('ERROR', message, data);
  }

  warn(message, data = null) {
    this.log('WARN', message, data);
  }

  info(message, data = null) {
    this.log('INFO', message, data);
  }

  debug(message, data = null) {
    this.log('DEBUG', message, data);
  }

  success(message, data = null) {
    const formattedMessage = this.formatMessage('SUCCESS', message, data);
    const consoleMessage = this.colorize(formattedMessage, colors.green + colors.bright);
    console.log(consoleMessage);
    this.writeToFile(formattedMessage);
  }

  // Special methods for Discord bot
  bot(message, data = null) {
    const formattedMessage = this.formatMessage('BOT', message, data);
    const consoleMessage = this.colorize(formattedMessage, colors.magenta + colors.bright);
    console.log(consoleMessage);
    this.writeToFile(formattedMessage);
  }

  command(commandName, user, guild, data = null) {
    const message = `Command executed: ${commandName} by ${user.tag} in ${guild.name}`;
    const formattedMessage = this.formatMessage('COMMAND', message, data);
    const consoleMessage = this.colorize(formattedMessage, colors.blue + colors.bright);
    console.log(consoleMessage);
    this.writeToFile(formattedMessage);
  }

  event(eventName, data = null) {
    const message = `Event triggered: ${eventName}`;
    const formattedMessage = this.formatMessage('EVENT', message, data);
    const consoleMessage = this.colorize(formattedMessage, colors.cyan + colors.bright);
    console.log(consoleMessage);
    this.writeToFile(formattedMessage);
  }
}

// Create default logger instance
const logger = new Logger({
  level: process.env.LOG_LEVEL || 'INFO',
  timestamp: true,
  colors: true,
  logToFile: true,
  logDir: 'logs'
});

module.exports = logger; 