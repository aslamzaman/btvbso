import { db } from "./firebaseConfig";
import {
    collection,
    addDoc,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    setDoc,
    updateDoc,
    query,
    orderBy,
    serverTimestamp
} from "firebase/firestore";
import { get, set, del } from "idb-keyval";

// Default cache duration: 2 hours (in milliseconds)
const DEFAULT_MAX_CACHE_AGE = 2 * 60 * 60 * 1000;

/* -------------------------------------------------------------------------- */
/*                          IndexedDB Cache Helpers                           */
/* -------------------------------------------------------------------------- */

const idbStorageGetItem = async (key, maxAge = DEFAULT_MAX_CACHE_AGE) => {
    try {
        const idbStorageData = await get(key);
        const now = Date.now();
        if (idbStorageData && idbStorageData.timestamp) {
            const isDataFresh = now - idbStorageData.timestamp < maxAge;
            return isDataFresh ? idbStorageData.data : null;
        }
        return null;
    } catch (error) {
        console.error("Error retrieving data from IndexedDB:", error);
        return null;
    }
};

const idbStorageSetItem = async (key, data) => {
    try {
        await set(key, {
            data,
            timestamp: Date.now()
        });
    } catch (error) {
        console.error("Error saving data to IndexedDB:", error);
    }
};

const idbStorageDeleteItem = async (key) => {
    try {
        await del(key);
    } catch (error) {
        console.error("Error deleting data from IndexedDB:", error);
    }
};

/* -------------------------------------------------------------------------- */
/*                     Collection & Entry CRUD Operations                     */
/* -------------------------------------------------------------------------- */

/**
 * Create a new document in a Firestore collection (or subcollection).
 * @param {String} collectionName - Collection path (e.g., "invoices" or "users/123/entries")
 * @param {Object} data - Entry data object
 * @returns {Promise<{ success: boolean, id?: string, message: string, error?: any }>}
 */
export const createEntry = async (collectionName, data) => {
    try {
        const collectionRef = collection(db, collectionName);
        const payload = {
            ...data,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        };
        const docRef = await addDoc(collectionRef, payload);

        // Invalidate collection list cache
        await idbStorageDeleteItem(collectionName);

        return {
            success: true,
            id: docRef.id,
            message: `Data saved successfully. New Id: ${docRef.id}`
        };
    } catch (error) {
        console.error("Error creating entry:", error);
        return {
            success: false,
            message: "Data saving error!",
            error
        };
    }
};

/**
 * Get all entries from a collection with IndexedDB caching.
 * @param {String} collectionName - Collection path
 * @param {Object} [options]
 * @param {Boolean} [options.forceRefresh=false] - Bypass cache and fetch fresh data
 * @param {String} [options.orderByField] - Optional field to sort by
 * @param {"asc"|"desc"} [options.orderDirection="desc"] - Sort direction
 * @returns {Promise<Array<Object>>}
 */
export const getAllEntries = async (collectionName, options = {}) => {
    const { forceRefresh = false, orderByField = null, orderDirection = "desc" } = options;

    try {
        if (!forceRefresh) {
            const cachedData = await idbStorageGetItem(collectionName, DEFAULT_MAX_CACHE_AGE);
            if (cachedData) {
                console.log("Data from IndexedDB:", collectionName);
                return cachedData;
            }
        }

        const collectionRef = collection(db, collectionName);
        const q = orderByField
            ? query(collectionRef, orderBy(orderByField, orderDirection))
            : collectionRef;

        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map((snapshotDoc) => ({
            id: snapshotDoc.id,
            ...snapshotDoc.data()
        }));

        await idbStorageSetItem(collectionName, data);
        console.log("Data from Firestore:", collectionName);
        return data;
    } catch (error) {
        console.error("Error fetching entries:", error);
        return [];
    }
};

/**
 * Get a single entry by ID with IndexedDB caching.
 * @param {String} collectionName - Collection path
 * @param {String} id - Document ID
 * @param {Boolean} [forceRefresh=false] - Bypass cache and fetch fresh data
 * @returns {Promise<Object|null>}
 */
export const getEntryById = async (collectionName, id, forceRefresh = false) => {
    try {
        const cacheKey = `${collectionName}_${id}`;

        if (!forceRefresh) {
            const cachedData = await idbStorageGetItem(cacheKey, DEFAULT_MAX_CACHE_AGE);
            if (cachedData) {
                console.log("Single entry from IndexedDB:", cacheKey);
                return cachedData;
            }
        }

        const docRef = doc(db, collectionName, id);
        const docSnapshot = await getDoc(docRef);

        if (docSnapshot.exists()) {
            const data = {
                id: docSnapshot.id,
                ...docSnapshot.data()
            };
            await idbStorageSetItem(cacheKey, data);
            console.log("Single entry from Firestore:", cacheKey);
            return data;
        } else {
            console.log("No document found with ID:", id);
            return null;
        }
    } catch (error) {
        console.error("Error fetching entry:", error);
        return null;
    }
};

/**
 * Update (or merge) a specific entry in Firestore.
 * @param {String} collectionName - Collection path
 * @param {String} id - Document ID
 * @param {Object} data - Updated fields
 * @param {Boolean} [merge=true] - If true, merges with existing fields; if false, overwrites document
 * @returns {Promise<{ success: boolean, id?: string, message: string, error?: any }>}
 */
export const updateEntry = async (collectionName, id, data, merge = true) => {
    try {
        const docRef = doc(db, collectionName, id);
        const payload = {
            ...data,
            updatedAt: serverTimestamp()
        };

        if (merge) {
            await updateDoc(docRef, payload);
        } else {
            await setDoc(docRef, payload);
        }

        // Invalidate both collection and single-document caches
        const cacheKey = `${collectionName}_${id}`;
        await idbStorageDeleteItem(collectionName);
        await idbStorageDeleteItem(cacheKey);

        return {
            success: true,
            id,
            message: `Data updated successfully. Updated Id: ${id}`
        };
    } catch (error) {
        console.error("Error updating entry:", error);
        return {
            success: false,
            message: "Data updating error!",
            error
        };
    }
};

/**
 * Delete a specific entry from Firestore and invalidate related caches.
 * @param {String} collectionName - Collection path
 * @param {String} id - Document ID
 * @returns {Promise<{ success: boolean, id?: string, message: string, error?: any }>}
 */
export const deleteEntry = async (collectionName, id) => {
    try {
        const docRef = doc(db, collectionName, id);
        await deleteDoc(docRef);

        const cacheKey = `${collectionName}_${id}`;
        await idbStorageDeleteItem(collectionName);
        await idbStorageDeleteItem(cacheKey);

        return {
            success: true,
            id,
            message: `Data deleted successfully. Deleted Id: ${id}`
        };
    } catch (error) {
        console.error("Error deleting entry:", error);
        return {
            success: false,
            message: "Data deleting error!",
            error
        };
    }
};

/* -------------------------------------------------------------------------- */
/*                     Entry Manager Factory (For Specific Entry)             */
/* -------------------------------------------------------------------------- */

/**
 * Creates a reusable CRUD manager scoped to a specific collection (or subcollection).
 * Example: const invoiceManager = createEntryManager("invoices");
 * @param {String} collectionName - Firestore collection path
 */
export const createEntryManager = (collectionName) => ({
    collectionName,
    create: (data) => createEntry(collectionName, data),
    getAll: (options) => getAllEntries(collectionName, options),
    getById: (id, forceRefresh) => getEntryById(collectionName, id, forceRefresh),
    update: (id, data, merge = true) => updateEntry(collectionName, id, data, merge),
    remove: (id) => deleteEntry(collectionName, id)
});
