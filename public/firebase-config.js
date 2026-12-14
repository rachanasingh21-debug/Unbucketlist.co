/* The website's Firebase web settings, used by the Unbucketed passport (send a photo for a magnet) and the Unbucketed wall.
   These values are public by design: what the website may read or write is set by firestore.rules, not by hiding them.
   While apiKey is empty the passport works as a preview and sends nothing. */
window.FIREBASE_CONFIG={apiKey:'',authDomain:'unbucketlist-co.firebaseapp.com',projectId:'unbucketlist-co',appId:''};
