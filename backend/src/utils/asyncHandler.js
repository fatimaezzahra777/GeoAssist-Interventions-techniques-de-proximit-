//gere les errurs des functions asyn et eviter try catch dans les middleware
export const asyncHandler = (fn) => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);