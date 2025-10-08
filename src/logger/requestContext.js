import { createNamespace } from "cls-hooked";
import { v4 as uuidv4 } from "uuid";

const REQUEST_NAMESPACE = 'request';
export const requestNamespace = createNamespace(REQUEST_NAMESPACE);

export function runWithRequestContext(req, res, next) {
    requestNamespace.run(() => {
        const requestId = req.headers['x-request-id'] || uuidv4();
        requestNamespace.set('requestId', requestId);
        res.setHeader('x-request-id', requestId);
        next();
    });
}

export function getRequestId() {
    return requestNamespace.get('requestId');
}