import {
  addDoc, collection, limit, onSnapshot, orderBy, query, serverTimestamp,
  Timestamp, where
} from 'firebase/firestore';
import { db } from '../firebase';
import type { ChatMessage } from '../types';

const MAX_MESSAGE_LENGTH = 500;

export function subscribeToMessages(roomId: string, callback: (messages: ChatMessage[]) => void) {
  const q = query(
    collection(db, 'rooms', roomId, 'messages'),
    where('moderationStatus', '==', 'approved'),
    orderBy('createdAt', 'asc'),
    limit(100)
  );
  return onSnapshot(q, snapshot => {
    callback(snapshot.docs.map(item => {
      const data = item.data();
      return {
        id: item.id,
        uid: data.senderId,
        nickname: data.nickname,
        text: data.text,
        createdAt: data.createdAt instanceof Timestamp ? data.createdAt.toDate() : new Date()
      };
    }));
  });
}

export async function sendMessage(roomId: string, uid: string, nickname: string, text: string) {
  const clean = text.trim();
  if (!clean) return;
  if (clean.length > MAX_MESSAGE_LENGTH) throw new Error(`Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`);
  await addDoc(collection(db, 'rooms', roomId, 'messages'), {
    senderId: uid,
    nickname,
    text: clean,
    createdAt: serverTimestamp(),
    moderationStatus: 'approved'
  });
}
