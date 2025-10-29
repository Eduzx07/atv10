import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Configuração do Firebase (AULA-APP)
const firebaseConfig = {
  apiKey: "AIzaSyB7QcEVwZUcvXA0-EHAkqtOT9r023JZNFo",
  authDomain: "atividade10-88f72.firebaseapp.com",
  projectId: "atividade10-88f72",
  storageBucket: "atividade10-88f72.firebasestorage.app",
  messagingSenderId: "765265446459",
  appId: "1:765265446459:web:18fbac20876a4537087e1e",
  measurementId: "G-DJNKE5E8K1"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Exporta Auth para usar nas telas de Login/Cadastro
export const auth = getAuth(app);
