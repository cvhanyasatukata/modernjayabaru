import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface RealtimeDataOptions<T> {
  table: string;
  orderBy?: { column: string; ascending?: boolean };
  getInitialData: () => Promise<T[]>;
}

export function useRealtimeData<T extends { id: string }>(options: RealtimeDataOptions<T>) {
  const { table, orderBy, getInitialData } = options;
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const items = await getInitialData();
        if (isMounted) {
          setData(items);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : "An error occurred");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    const channel = supabase
      .channel(`${table}-realtime`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: table,
        },
        (payload) => {
          if (payload.eventType === "DELETE") {
            const deletedId = (payload.old as { id: string }).id;
            setData((current) => current.filter((item) => item.id !== deletedId));
          } else {
            const updatedItem = payload.new as T;
            setData((current) => {
              const exists = current.some((item) => item.id === updatedItem.id);
              if (exists) {
                return current.map((item) => (item.id === updatedItem.id ? updatedItem : item));
              }
              return [...current, updatedItem];
            });
          }
        }
      )
      .subscribe();

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, [table, getInitialData]);

  const orderedData = orderBy
    ? [...data].sort((a, b) => {
        const aValue = a[orderBy.column as keyof T];
        const bValue = b[orderBy.column as keyof T];
        const comparison = String(aValue).localeCompare(String(bValue));
        return orderBy.ascending === false ? -comparison : comparison;
      })
    : data;

  return { data: orderedData, loading, error, setData };
}
