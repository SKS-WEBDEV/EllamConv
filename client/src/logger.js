const LEVELS = ['info', 'warn', 'error'];

function createLogger() {
  let logs = [];

  function log(level, message, details = {}) {
    if (!LEVELS.includes(level)) {
      throw new Error(`Invalid log level: ${level}`);
    }
    const entry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      details,
    };
    logs.push(entry);
    return entry;
  }

  function info(message, details = {}) {
    return log('info', message, details);
  }

  function warn(message, details = {}) {
    return log('warn', message, details);
  }

  function error(message, details = {}) {
    return log('error', message, details);
  }

  function getLogs(filterLevel) {
    if (filterLevel && LEVELS.includes(filterLevel)) {
      return logs.filter((entry) => entry.level === filterLevel);
    }
    return [...logs];
  }

  function clear() {
    logs = [];
  }

  return {
    info,
    warn,
    error,
    getLogs,
    clear,
  };
}

export { createLogger };
