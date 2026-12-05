/**
 * Explicit Result monad-like object for predictable success/failure handling
 * without throwing uncaught exceptions inside UI event handlers.
 */
export const Result = {
  ok(value, meta = undefined) {
    return meta !== undefined
      ? { ok: true, value, error: null, meta }
      : { ok: true, value, error: null };
  },
  fail(error, details = null) {
    return {
      ok: false,
      value: null,
      error: error instanceof Error ? error.message : String(error || 'Unexpected error'),
      details,
    };
  },
};

export default Result;
