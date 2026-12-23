import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.VUE_APP_FIREBASE_API_KEY || 'AIzaSyB-QD8HGEJmAl_Wb0xwvTR_OjSBHA_pOCg',
  authDomain: process.env.VUE_APP_FIREBASE_AUTH_DOMAIN || 'portfolio-v2-a12fd.firebaseapp.com',
  projectId: process.env.VUE_APP_FIREBASE_PROJECT_ID || 'portfolio-v2-a12fd',
  storageBucket: process.env.VUE_APP_FIREBASE_STORAGE_BUCKET || 'portfolio-v2-a12fd.appspot.com',
  messagingSenderId: process.env.VUE_APP_FIREBASE_MESSAGING_SENDER_ID || '941162992088',
  appId: process.env.VUE_APP_FIREBASE_APP_ID || '1:941162992088:web:e1f792f70ccd75456ba2ad',
};

const app = initializeApp(firebaseConfig);
const projectFirestore = getFirestore(app);

export { projectFirestore };