import firebase from "firebase/compat/app";
import"firebase/compat/auth";


import "firebase/compat/firestore";
import "firebase/compat/storage";



const firebaseConfig = {
  apiKey: "AIzaSyB2O27WkMVvQi22ODkIGgjIOoU548GYvdE",
  authDomain: "linkdin-clone-4eaaa.firebaseapp.com",
  projectId: "linkdin-clone-4eaaa",
  storageBucket: "linkdin-clone-4eaaa.appspot.com",
  messagingSenderId: "475267779260",
  appId: "1:475267779260:web:9897904e75e410d4f75eb9"
};

  // const firebaseConfig = {
  //   apiKey: "AIzaSyAvaNfR83di2gDFoB-_EQoxx4lLVRx5XvQ",
  //   authDomain: "linkedin-clone-1e413.firebaseapp.com",
  //   projectId: "linkedin-clone-1e413",
  //   storageBucket: "linkedin-clone-1e413.appspot.com",
  //   messagingSenderId: "52779106310",
  //   appId: "1:52779106310:web:1cc05bfce3225f72d10387"
  // };
  
  
  const firebaseApp = firebase.initializeApp(firebaseConfig);
  const db = firebaseApp.firestore();
  const auth = firebase.auth();
  const provider = new firebase.auth.GoogleAuthProvider();
  const storage = firebase.storage();       
  export { auth, provider, storage } ;
  export default db ;
  

  
  