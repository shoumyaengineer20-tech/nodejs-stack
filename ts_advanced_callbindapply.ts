class Logger {
  prefix: string;

  constructor(prefix: string) {
    this.prefix = prefix;
  }

  log(this: { prefix: string }, message: string) {
    console.log(`[${this.prefix}] ${message}`);
  }
}

const logger = new Logger("INFO");

// Borrow method for another object
const customObj = { prefix: "CUSTOM" };

// call
logger.log.call(customObj, "Using call");

// apply
logger.log.apply(customObj, ["Using apply"]);

// bind
const boundLog = logger.log.bind(customObj);
boundLog("Using bind");