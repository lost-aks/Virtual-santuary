import { apiRequest } from "./queryClient";

export interface GuidedMeditation {
  id: string;
  title: string;
  duration: number;
  description: string;
  audio_url: string;
}

export interface MeditationContent {
  guided_meditations: GuidedMeditation[];
}

export const meditationApi = {
  async getContent(): Promise<MeditationContent> {
    const response = await apiRequest("GET", "/api/meditation-content");
    return await response.json();
  },

  async getMeditationById(id: string): Promise<GuidedMeditation | null> {
    try {
      const content = await this.getContent();
      return content.guided_meditations.find(m => m.id === id) || null;
    } catch (error) {
      console.error('Failed to fetch meditation by ID:', error);
      return null;
    }
  },

  async getMeditationsByEnvironment(environment: string): Promise<GuidedMeditation[]> {
    try {
      const content = await this.getContent();
      return content.guided_meditations.filter(m => 
        m.id.includes(environment) || m.title.toLowerCase().includes(environment)
      );
    } catch (error) {
      console.error('Failed to fetch meditations by environment:', error);
      return [];
    }
  },

  async searchMeditations(query: string): Promise<GuidedMeditation[]> {
    try {
      const content = await this.getContent();
      const lowerQuery = query.toLowerCase();
      return content.guided_meditations.filter(m => 
        m.title.toLowerCase().includes(lowerQuery) ||
        m.description.toLowerCase().includes(lowerQuery)
      );
    } catch (error) {
      console.error('Failed to search meditations:', error);
      return [];
    }
  }
};
