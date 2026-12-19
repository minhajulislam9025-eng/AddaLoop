export type Room = {
  id: string;
  name: string;
  description: string;
  category: string;
  members: number;
  accent: string;
};

export type ChatMessage = {
  id: string;
  uid: string;
  nickname: string;
  text: string;
  createdAt: Date;
};

export type GuestProfile = {
  uid: string;
  nickname: string;
  avatar: string;
};
