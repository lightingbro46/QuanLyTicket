import { getLogger } from "./contextLogger";
import logger from "./index";

class AsyncLogQueue {
    constructor() {
        this.queue = [];
        this.isProcessing = false;
    }

    push(level, message, meta = {}) {
        this.queue.push({ level, message, meta });
        this.processQueue();
    }

    async processQueue() {
        if (this.isProcessing) return;
        this.isProcessing = true;

        while (this.queue.length > 0) {
            const { level, message, meta } = this.queue.shift();
            try {
                logger.log(level, message, meta); // ghi ra Winston
            } catch (err) {
                console.error('Failed to log async:', err);
            }
            // Optional: yield event loop
            await new Promise((resolve) => setImmediate(resolve));
        }
        this.isProcessing = false;
    }
}

// Singleton
export const asyncLogger = new AsyncLogQueue();

// Wrapper để dùng context-aware logger
export function getAsyncLogger(moduleName, functionName = null) {
  const log = getLogger(moduleName, functionName);

  return {
    info: (msg, meta) => asyncLogger.push('info', `[${moduleName}.${functionName || ''}] ${msg}`, meta),
    warn: (msg, meta) => asyncLogger.push('warn', `[${moduleName}.${functionName || ''}] ${msg}`, meta),
    error: (msg, meta) => asyncLogger.push('error', `[${moduleName}.${functionName || ''}] ${msg}`, meta),
    debug: (msg, meta) => asyncLogger.push('debug', `[${moduleName}.${functionName || ''}] ${msg}`, meta),
  };
}