import { useEffect, useState } from "react";
import { getErrorMessage } from "../utils/errors.js";

export function useAsync(asyncFn, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: "" });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setState((s) => ({ ...s, loading: true, error: "" }));
    asyncFn()
      .then((data) => !cancelled && setState({ data, loading: false, error: "" }))
      .catch((err) => !cancelled && setState({ data: null, loading: false, error: getErrorMessage(err) }));
    return () => {
      cancelled = true;
    };
  }, [tick, ...deps]);

  return { ...state, reload: () => setTick((t) => t + 1) };
}