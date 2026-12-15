import { useEffect, useRef, useState } from "react";
import { getErrorMessage } from "../utils/errors.js";

export function useAsync(asyncFn, deps = []) {
  const requestRef = useRef(asyncFn);
  const [state, setState] = useState({ key: "", data: null, error: "" });
  const [tick, setTick] = useState(0);
  const key = JSON.stringify([tick, ...deps]);

  useEffect(() => {
    requestRef.current = asyncFn;
  }, [asyncFn]);

  useEffect(() => {
    let cancelled = false;
    requestRef.current()
      .then((data) => !cancelled && setState({ key, data, error: "" }))
      .catch((err) => !cancelled && setState({ key, data: null, error: getErrorMessage(err) }));
    return () => {
      cancelled = true;
    };
  }, [key]);

  return {
    data: state.data,
    loading: state.key !== key,
    error: state.key === key ? state.error : "",
    reload: () => setTick((value) => value + 1),
  };
}
