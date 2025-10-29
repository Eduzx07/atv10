import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Configuração do Firebase (AULA-APP)
const firebaseConfig = {
  apiKey: "AIzaSyBwM1gfHOi2RN0p8d0SAClP2-RGsOT9YC8",
  authDomain: "aula-app-775f1.firebaseapp.com",
  projectId: "aula-app-775f1",
  storageBucket: "aula-app-775f1.firebasestorage.app",
  messagingSenderId: "753089224915",
  appId: "1:753089224915:web:168f9ce130ee7dd780f426",
  measurementId: "G-7KQMNWXC99"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Exporta Auth para usar nas telas de Login/Cadastro
export const auth = getAuth(app);
