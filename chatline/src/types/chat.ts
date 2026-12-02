import type { Timestamp } from 'firebase/firestore';

export const SCHEMA_LIMITS = {
  ID_MAX: 128,
  ID_PATTERN: /^[a-zA-Z0-9_-]+$/,
  DISPLAY_NAME_MAX: 80,
  HANDLE_MIN: 2,
  HANDLE_MAX: 40,
  HANDLE_PATTERN: /^[a-zA-Z0-9_.-]+$/,
  ABOUT_MAX: 160,
  PHOTO_URL_MAX: 2048,
  CHAT_NAME_MAX: 80,
  LAST_MESSAGE_TEXT_MAX: 500,
  MESSAGE_TEXT_MAX: 4000,
  MEDIA_DATA_MAX: 550000,
  MEDIA_DURATION_MAX: 300,
  REPLY_TEXT_MAX: 200,
  MAX_MEMBERS: 20,
  MAX_REACTIONS: 12,
} as const;

export function sanitizeHandle(raw: string, fallbackUid: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9_.-]/g, '')
    .slice(0, SCHEMA_LIMITS.HANDLE_MAX);
  if (cleaned.length >= SCHEMA_LIMITS.HANDLE_MIN) {
    return cleaned;
  }
  const uidPart = fallbackUid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 12);
  return `user_${uidPart || 'member'}`;
}

export function clampString(val: string, maxLen: number): string {
  return val.trim().slice(0, maxLen);
}

export type ChatType = 'direct' | 'group';
export type MessageType = 'text' | 'image' | 'audio' | 'system';
export type WallpaperTheme = 'classic' | 'minimal' | 'emerald';

export interface PublicProfile {
  uid: string;
  displayName: string;
  handle: string;
  photoURL: string;
  about: string;
  isOnline: boolean;
  isDiscoverable: boolean;
  lastSeen: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface ChatRoom {
  id: string;
  type: ChatType;
  name: string;
  avatarURL: string;
  createdBy: string;
  directKey: string;
  memberUids: string[];
  lastMessageText: string;
  lastMessageSenderId: string;
  lastMessageSenderName: string;
  lastMessageType: MessageType;
  lastMessageAt: Timestamp | null;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface ChatMessage {
  id: string;
  chatId: string;
  senderId: string;
  senderName: string;
  senderPhoto: string;
  type: MessageType;
  text: string;
  mediaData: string;
  mediaDuration: number;
  replyToId: string;
  replyToSender: string;
  replyToText: string;
  memberUids: string[];
  readBy: string[];
  reactions: Record<string, string[]>;
  edited: boolean;
  deleted: boolean;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface TypingStatus {
  uid: string;
  displayName: string;
  isTyping: boolean;
  memberUids: string[];
  updatedAt: Timestamp | null;
}

export interface UserChat {
  chatId: string;
  type: ChatType;
  title: string;
  avatarURL: string;
  peerUid: string;
  lastMessageText: string;
  lastMessageSenderId: string;
  lastMessageAt: Timestamp | null;
  unreadCount: number;
  pinned: boolean;
  archived: boolean;
  muted: boolean;
  updatedAt: Timestamp | null;
}
