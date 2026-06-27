/**
 * Exemplo genérico de hook useDebounce.
 * Utilitário comum em campos de busca — não vinculado a regras do GTP.
 */
import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}
