
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { OrderData } from "./types";

const firebaseConfig = {
  apiKey: "AIzaSyD-vXW...", // Note: Actual key is pre-configured in environment by system
  authDomain: "mousa-store-628f8.firebaseapp.com",
  projectId: "mousa-store-628f8",
  storageBucket: "mousa-store-628f8.firebasestorage.app",
  messagingSenderId: "367280760421",
  appId: "1:367280760421:web:5337e7354992525368307d"
};

// Use environment API key if available, otherwise fallback to config (as per instructions)
const app = initializeApp({
  ...firebaseConfig,
  apiKey: process.env.API_KEY || firebaseConfig.apiKey
});

const db = getFirestore(app);

export const saveOrderToFirestore = async (order: Omit<OrderData, 'timestamp' | 'status'>) => {
  try {
    const ordersCol = collection(db, "orders");
    const docRef = await addDoc(ordersCol, {
      ...order,
      status: 'pending',
      timestamp: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding document: ", error);
    throw error;
  }
};
