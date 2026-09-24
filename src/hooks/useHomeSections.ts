import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { HomeSection } from "@/types/home";

export function useHomeSections() {
  const [sections, setSections] = useState<HomeSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSections = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error: fetchError } = await supabase
        .from("home_sections")
        .select("*")
        .order("sort_order", { ascending: true });

      if (fetchError) throw fetchError;
      setSections(data || []);
    } catch (err) {
      console.error("Error fetching home sections:", err);
      setError(err instanceof Error ? err.message : "Unknown error");
      setSections([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const getSection = useCallback(
    (key: string) => sections.find((s) => s.section_key === key) || null,
    [sections]
  );

  const addSection = useCallback(
    async (section: Omit<HomeSection, "id" | "created_at" | "updated_at">) => {
      const { data, error } = await supabase
        .from("home_sections")
        .insert(section)
        .select()
        .single();
      if (error) throw error;
      await fetchSections();
      return data;
    },
    [fetchSections]
  );

  const updateSection = useCallback(
    async (id: string, updates: Partial<HomeSection>) => {
      const { data, error } = await supabase
        .from("home_sections")
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      await fetchSections();
      return data;
    },
    [fetchSections]
  );

  const deleteSection = useCallback(
    async (id: string) => {
      const { error } = await supabase.from("home_sections").delete().eq("id", id);
      if (error) throw error;
      await fetchSections();
    },
    [fetchSections]
  );

  const reorderSections = useCallback(
    async (orderedIds: string[]) => {
      const updates = orderedIds.map((id, idx) => ({ id, sort_order: idx + 1 }));
      const { error } = await supabase.from("home_sections").upsert(updates);
      if (error) throw error;
      await fetchSections();
    },
    [fetchSections]
  );

  useEffect(() => {
    fetchSections();

    const channel = supabase
      .channel("home_sections-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "home_sections" },
        (payload) => {
          const newSection = payload.new as HomeSection;
          if (payload.eventType === "DELETE") {
            setSections((current) => current.filter((s) => s.id !== newSection.id));
          } else if (payload.eventType === "INSERT") {
            setSections((current) => [newSection, ...current]);
          } else {
            setSections((current) =>
              current.map((s) => (s.id === newSection.id ? newSection : s))
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return {
    sections,
    loading,
    error,
    getSection,
    addSection,
    updateSection,
    deleteSection,
    reorderSections,
    refetch: fetchSections,
  };
}
