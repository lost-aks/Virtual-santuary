import { apiRequest } from "./queryClient";

export interface Hotline {
  name: string;
  phone: string;
  text?: string;
  available: string;
  description: string;
}

export interface LocalResource {
  name: string;
  phone: string;
  description: string;
}

export interface CrisisResources {
  hotlines: Hotline[];
  local_resources: LocalResource[];
}

export const crisisResourcesApi = {
  async getResources(): Promise<CrisisResources> {
    const response = await apiRequest("GET", "/api/crisis-resources");
    return await response.json();
  },

  async getHotlines(): Promise<Hotline[]> {
    try {
      const resources = await this.getResources();
      return resources.hotlines;
    } catch (error) {
      console.error('Failed to fetch hotlines:', error);
      return [];
    }
  },

  async getLocalResources(): Promise<LocalResource[]> {
    try {
      const resources = await this.getResources();
      return resources.local_resources;
    } catch (error) {
      console.error('Failed to fetch local resources:', error);
      return [];
    }
  },

  // Emergency contact helpers
  callCrisisLine: () => {
    window.open('tel:988', '_blank');
  },

  textCrisisLine: () => {
    window.open('sms:741741', '_blank');
  },

  call211: () => {
    window.open('tel:211', '_blank');
  },

  // Track crisis resource usage for analytics
  async logResourceAccess(resourceType: string, resourceName: string): Promise<void> {
    try {
      await apiRequest("POST", "/api/analytics/crisis-resource", {
        resource_type: resourceType,
        resource_name: resourceName,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Failed to log crisis resource access:', error);
      // Don't throw error as this is analytics tracking
    }
  }
};

// Crisis intervention helpers
export const crisisHelpers = {
  isInCrisis: (moodScore: number, stressScore: number): boolean => {
    return moodScore <= 2 || stressScore >= 9;
  },

  showCrisisAlert: (onConfirm: () => void) => {
    const shouldShowResources = window.confirm(
      "It looks like you might be going through a difficult time. Would you like to see some crisis support resources?"
    );
    
    if (shouldShowResources) {
      onConfirm();
    }
  },

  formatPhoneNumber: (phone: string): string => {
    // Format phone numbers for display
    if (phone.length === 3) {
      return phone; // Short codes like 988, 211
    }
    
    if (phone.length === 10) {
      return `(${phone.slice(0, 3)}) ${phone.slice(3, 6)}-${phone.slice(6)}`;
    }
    
    return phone;
  }
};
