import { addDoc, collection, deleteDoc, doc, onSnapshot, updateDoc } from "firebase/firestore";
import { db } from "../config/fibaseConfig";
import { uploadImageToCloudinary } from "../config/cloudinaryConfig";


export const addDocument = async (collectionName, values) => {
  try {
    let newValues = { ...values };

    if (newValues.imgUrl) {
      const imgUrl = await uploadImageToCloudinary(
        newValues.imgUrl,
        collectionName
      );
      newValues.imgUrl = imgUrl;
    }

    const docRef = await addDoc(
      collection(db, collectionName),
      newValues
    );

    
    return {
      id: docRef.id,
      ...newValues,
    };
  } catch (error) {
    console.error("Error adding document:", error);
    throw error;
  }
};

export const fetchDocumentsRealtime = (collectionName, callback) => {
  const collectionRef = collection(db, collectionName);

 
  const unsubscribe = onSnapshot(collectionRef, (querySnapshot) => {
    const documents = [];
    querySnapshot.forEach((doc) => {
      documents.push({ id: doc.id, ...doc.data() });
    });

    
    callback(documents);
  });

 
  return unsubscribe;
};
export const deleteDocument = async (collectionName, values) => {

  
  await deleteDoc(doc(collection(db, collectionName), values));
};
export const updateDocument = async (collectionName, values) => {
  const { id, ...newValues } = values;
  await updateDoc(doc(collection(db, collectionName), id), newValues);
};
