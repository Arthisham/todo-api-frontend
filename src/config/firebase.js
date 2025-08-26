

import { initializeApp } from "firebase/app";
import { getMessaging,getToken   } from "firebase/messaging";
import API from "../API/api";

const firebaseConfig = {
  apiKey: "AIzaSyBGgqptAPSiKUuYDco_jIdLJE6ubOX3Y54",
  authDomain: "pushnotifications-573fe.firebaseapp.com",
  projectId: "pushnotifications-573fe",
  storageBucket: "pushnotifications-573fe.firebasestorage.app",
  messagingSenderId: "912865843583",
  appId: "1:912865843583:web:ef48353112119f38dba24a",
  measurementId: "G-27T5HGSG76"
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);

export const generateToken = async () => {
    const permission = await Notification.requestPermission();
    console.log(permission);

    if (permission === "granted") {
        try {
          const fcmToken = await getToken(messaging, {
            vapidKey:
              "BKKCxflShJr352IV_2YGAM8e6qmAPeUsk8w7Z0E0bakBdwONAVUwTbVoRM1r4bPHTCkxBVQDUlnBjC3FdkDTTzk",
          });
    
          if (fcmToken) {
            console.log("FCM Token:", fcmToken);
            localStorage.setItem("fcmToken", fcmToken);
    
            const token = localStorage.getItem("token");
            if (token) {
              await API.post(
                "/auth/save-fcm-token",
                { fcmToken },
                { headers: { Authorization: `Bearer ${token}` } }
              );
            }
            return fcmToken;
          } 
        } catch(err){
            console.error('Error of getting FCM token : ', err)
        }
    }
}
