// Настройки Firebase.
// Вставьте на пустую строку ниже скопированный из Firebase блок «const firebaseConfig = { ... };» целиком.

// ↓ вставить сюда ↓
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCBGto43G4fILfRAolmRv4uo9M6CyPh0nU",
  authDomain: "habits-40cf9.firebaseapp.com",
  projectId: "habits-40cf9",
  storageBucket: "habits-40cf9.firebasestorage.app",
  messagingSenderId: "883952606952",
  appId: "1:883952606952:web:71b705bbdafb1301d0b35d",
  measurementId: "G-DW43SJHYLP"
};

// ↑ вставить сюда ↑

window.FIREBASE_CONFIG = typeof firebaseConfig !== "undefined" ? firebaseConfig : null;
