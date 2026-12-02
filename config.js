import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD4u_2f5RaH4qVe5gW1e2j9yY7pFRg85iU",
  authDomain: "tiigsi-technology-acdmycom.firebaseapp.com",
  projectId: "tiigsi-technology-acdmycom",
  storageBucket: "tiigsi-technology-acdmycom.firebasestorage.app",
  messagingSenderId: "105710148009",
  appId: "1:105710148009:web:89b8c311b30d8e43c93300"
};

const app = initializeApp(firebaseConfig);
export const dbCloud = getFirestore(app);