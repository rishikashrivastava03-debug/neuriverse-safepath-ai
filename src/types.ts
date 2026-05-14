export interface SafetyPoint {
  id: string;
  lat: number;
  lng: number;
  type: 'safe' | 'alert' | 'community' | 'police';
  message: string;
}

export interface RouteInfo {
  id: string;
  destination: string;
  safetyScore: number;
  estimatedTime: string;
  distance: string;
  alerts: string[];
  aiRiskAnalysis: {
    crowdDensity: 'Low' | 'Medium' | 'High';
    lightingQuality: 'Good' | 'Average' | 'Poor';
    policeProximity: string;
    confidence: number;
  };
}

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  priority: 1 | 2 | 3;
  isCustom?: boolean;
}

export interface SafePlace {
  id: string;
  name: string;
  type: 'police' | 'hospital' | 'metro' | 'cafe' | 'pharmacy' | 'ngo';
  address: string;
  distance: string;
  phone: string;
  rating: number;
  isOpen: boolean;
  aiConfidence: number;
  eta: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  location: string;
  safetyTier: string;
  avatar?: string;
}
