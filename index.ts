import { initializeApp } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { onDocumentCreated } from 'firebase-functions/v2/firestore';
import { HttpsError, onCall } from 'firebase-functions/v2/https';

initializeApp();
const db = getFirestore();

const blockedPatterns = [
  /\b(?:https?:\/\/|www\.)/i,
  /\b(?:\+?8801[3-9]\d{8}|01[3-9]\d{8})\b/,
  /\b(?:password|passwd|পাসওয়ার্ড)\b/i
];

export const moderateNewMessage = onDocumentCreated(
  'rooms/{roomId}/messages/{messageId}',
  async event => {
    const data = event.data?.data();
    if (!data || typeof data.text !== 'string') return;
    const text = data.text.trim();
    const flagged = blockedPatterns.some(pattern => pattern.test(text));
    await event.data?.ref.update({
      moderationStatus: flagged ? 'pending_review' : 'approved',
      moderatedAt: FieldValue.serverTimestamp()
    });
  }
);

export const submitReport = onCall(async request => {
  if (!request.auth) throw new HttpsError('unauthenticated', 'Guest authentication required.');
  const { roomId, messageId, reason } = request.data ?? {};
  if (typeof roomId !== 'string' || typeof messageId !== 'string' || typeof reason !== 'string') {
    throw new HttpsError('invalid-argument', 'Invalid report details.');
  }
  await db.collection('reports').add({
    reporterId: request.auth.uid,
    roomId,
    messageId,
    reason: reason.slice(0, 300),
    status: 'open',
    createdAt: FieldValue.serverTimestamp()
  });
  return { ok: true };
});
