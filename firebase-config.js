import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js';

// Configuración pública del SDK web. Los permisos se aplican en Firestore.
const firebaseConfig = {
  apiKey: 'AIzaSyD6hJKg4CDu4Eew-jbvALiXbXtNYoyQhj0',
  authDomain: 'emma-2225f.firebaseapp.com',
  projectId: 'emma-2225f',
  storageBucket: 'emma-2225f.firebasestorage.app',
  messagingSenderId: '578915390680',
  appId: '1:578915390680:web:3b7879268a4c16595bb3ad'
};
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const ADMIN_UIDS = ['9TiwmY4294ghJbPSNEuk6rg67oL2','fK2xM5uO7aUa8EokjI5jXTO8IqG2'];
