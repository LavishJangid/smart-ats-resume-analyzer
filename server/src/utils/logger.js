const LEVELS = {
  info: 'INFO',
  warn: 'WARN',
  error: 'ERROR',
  debug: 'DEBUG',
};

function formatMessage(level, message, meta) {
  const ts = new Date().toISOString();
  const base = `[${ts}] [${level}] ${message}`;
  return meta !== undefined ? `${base} ${JSON.stringify(meta)}` : base;
}

export const logger = {
  info: (msg, meta) => console.log(formatMessage(LEVELS.info, msg, meta)),
  warn: (msg, meta) => console.warn(formatMessage(LEVELS.warn, msg, meta)),
  error: (msg, meta) => console.error(formatMessage(LEVELS.error, msg, meta)),
  debug: (msg, meta) => {
    if (process.env.NODE_ENV !== 'production') {
      console.debug(formatMessage(LEVELS.debug, msg, meta));
    }
  },
};
