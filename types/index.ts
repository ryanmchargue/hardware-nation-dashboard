// Daily Journal Types
export interface TeamMemberNote {
  name: string;
  note: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  output: string;
  teamThoughts: string;
  teamMemberNotes: TeamMemberNote[]; // New field for individual team member notes
  vision: string;
  nextSteps: string;
  createdAt: string;
}

// Content Tracker Types
export type ContentStatus = 'idea' | 'scripted' | 'filmed' | 'editing' | 'posted';
export type Platform = 'TikTok' | 'Instagram' | 'YouTube';

export interface ContentItem {
  id: string;
  platform: Platform;
  productName: string;
  status: ContentStatus;
  progressNote: string; // e.g., "Waiting for shipment of lighting", "Received Nothing Phone"
  metrics: {
    views: number;
    likes: number;
    comments: number;
    completionRate: number;
  };
  postUrl?: string;
  createdAt: string;
}

// Analytics Types
export interface AnalyticsData {
  weeklyMetrics: {
    week: string;
    totalViews: number;
    totalLikes: number;
    avgCompletionRate: number;
    totalPosts: number;
  }[];
  topPerformers: {
    id: string;
    title: string;
    platform: Platform;
    views: number;
    engagementRate: number;
  }[];
  platformBreakdown: {
    platform: Platform;
    posts: number;
    avgViews: number;
    avgEngagement: number;
  }[];
}

// Reference Library Types
export interface ReferenceVideo {
  id: string;
  thumbnailUrl: string;
  creator: string;
  handle: string;
  productTopic: string;
  platform: Platform;
  views: number;
  likes: number;
  uploadedDate: string;
  notes?: string;
}

// Equipment Request Types
export interface EquipmentRequest {
  id: string;
  item: string;
  purpose: string;
  cost: number;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'Approved' | 'Purchased' | 'Delivered';
  notes: string;
  createdAt: string;
}

// Ideation Board Types
export interface IdeaCard {
  id: string;
  title: string;
  type: 'short-form' | 'long-form' | 'collab';
  hook: string;
  tags: string[];
  createdAt: string;
}

// Space Planning Types
export interface SpaceZone {
  id: string;
  zone: string;
  description: string;
  status: 'Complete' | 'In Progress' | 'Planned';
  photoUrl?: string;
  createdAt: string;
}

// Content Script Types
export interface ContentScript {
  id: string;
  title: string;
  type: 'short-form' | 'long-form' | 'review' | 'tutorial' | 'unboxing';
  platform: Platform;
  status: 'draft' | 'review' | 'approved' | 'filming' | 'published';
  content: string;
  duration?: number; // estimated duration in seconds
  keywords: string[];
  notes?: string;
  assignedTo?: string;
  createdAt: string;
  updatedAt: string;
}

