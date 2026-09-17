export interface HomeSection {
  id: string;
  section_key: string;
  section_label: string;
  title: string;
  subtitle: string;
  description: string;
  image_url: string;
  icon: string;
  sort_order: number;
  is_active: boolean;
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface AdvantageItem {
  icon: string;
  title: string;
  desc: string;
}

export interface FeatureItem {
  title: string;
  desc: string;
}
