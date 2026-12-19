import { signInAnonymously, updateProfile } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, firebaseConfigured } from '../firebase';

const names = ['নীল আকাশ', 'শান্ত নদী', 'সাদা মেঘ', 'সবুজ পাতা', 'রঙিন সকাল', 'নীরব পাঠক'];
const avatars = ['A', 'B', 'C', 'D', 'E', 'F'];

export async function createGuest(nickname?: string) {
  if (!firebaseConfigured) throw new Error('Firebase configuration is missing. Add your Firebase values to the .env file.');
  const credential = await signInAnonymously(auth);
  const safeName = (nickname || names[Math.floor(Math.random() * names.length)]).trim().slice(0, 24);
  await updateProfile(credential.user, { displayName: safeName });
  await setDoc(doc(db, 'users', credential.user.uid), {
    nickname: safeName,
    avatar: avatars[Math.floor(Math.random() * avatars.length)],
    createdAt: serverTimestamp(),
    status: 'active',
    language: 'bn'
  }, { merge: true });
  return credential.user;
}
