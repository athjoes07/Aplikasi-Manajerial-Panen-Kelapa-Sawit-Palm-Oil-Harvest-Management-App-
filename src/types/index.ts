/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UserProfile {
  userId: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'MANAGER' | 'WORKER';
  language: 'en' | 'id';
  createdAt: string;
}

export interface HarvestRecord {
  id: string;
  date: string;
  palmType: string;
  bunches: number;
  weight: number;
  location: string;
  recordedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  type: 'FERTILIZER' | 'PESTICIDE';
  quantity: number;
  unit: string;
  minThreshold: number;
  updatedAt: string;
}

export interface CostRecord {
  id: string;
  date: string;
  category: string;
  amount: number;
  description: string;
  recordedBy: string;
}

export interface Task {
  id: string;
  scheduledDate: string;
  type: 'FERTILIZING' | 'SPRAYING' | 'PRUNING' | 'OTHER';
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  assignedTo: string;
  description: string;
  completedAt?: string;
}

export interface WeatherRecord {
  id: string;
  date: string;
  temperature: number;
  rainfall: number;
  condition: string;
  impact: string;
  recordedBy: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  senderId: string;
  createdAt: string;
}

export interface ChatSession {
  id: string;
  participants: string[];
  lastMessage: string;
  updatedAt: string;
}
