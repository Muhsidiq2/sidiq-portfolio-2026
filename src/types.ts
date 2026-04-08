export interface Project {
  project_id: string;
  category: string;
  project_name: string;
  client_name?: string;
  client_logo_url?: string;
  tech_stack: string[];
  workflow_description: {
    phase: string;
    description: string;
    visual_suggestion?: string;
  }[];
  promptSnippet?: string;
  efficiency_stats?: string;
  media_links: {
    type: 'image' | 'video';
    url: string;
    label?: string;
  }[];
  client_review?: {
    name: string;
    position?: string;
    comment: string;
    rating: number;
  };
}

export interface Skill {
  name: string;
  level: number;
  category: string;
}
