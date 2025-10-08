import baseLogger from "./index";
import { getRequestId } from "./requestContext";

export function getLogger(moduleName, functionName = null) {
    const context = [moduleName, functionName].filter(Boolean).join(".");
    const prefix = context ? `[${context}]` : '';

    const wrap = (level) => (message, meta = {}) => {
        const requestId = getRequestId();
        const fullMsg = requestId
            ? `[req:${requestId}] ${prefix} ${message}`
            : `${prefix} ${message}`;
        
        if (Object.keys(meta).length > 0) {
            baseLogger.log(level, fullMsg, meta);
        } else {
            baseLogger.log(level, fullMsg);
        }
    };

    return {
        info: wrap('info'),
        warn: wrap('warn'),
        error: wrap('error'),
        debug: wrap('debug'),
        module(subModule) {
            return getLogger(subModule);
        },
        func(fnName) {
            return getLogger(moduleName, fnName);
        },
    };
}