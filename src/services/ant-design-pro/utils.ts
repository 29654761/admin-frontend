import { useLocation } from "@umijs/max";


export function useQuery() {
    return new URLSearchParams(useLocation().search);
  }