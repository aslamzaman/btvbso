import {
  getDataFromFirebase,
  getSingleDataFromFirebase,
  addDataToFirebase,
  updateDataToFirebase,
  deleteDataFromFirebase,
} from "./firebaseFunction";

// Collection that stores every registration (member) entry.
export const MEMBERS_COLLECTION = "registration";

/**
 * Get every registration entry.
 * @returns {Promise<Array<Object>>} Registration entries.
 */
export const getAllMembers = async () => {
  return getDataFromFirebase(MEMBERS_COLLECTION);
};

/**
 * Get a single registration entry by its document ID.
 * @param {String} id - Unique member ID.
 * @returns {Promise<Object|null>} The member entry, or null when not found.
 */
export const getMemberById = async (id) => {
  if (!id) return null;
  return getSingleDataFromFirebase(MEMBERS_COLLECTION, id);
};

/**
 * Find a registration entry by Mobile Number and NID Number.
 * @param {String} nid - NID Number.
 * @param {String} mobile - Mobile Number.
 * @returns {Promise<Object|null>} The matching member entry, or null.
 */
export const findMemberByCredentials = async (nid, mobile) => {
  const normalizedNid = nid?.toString().trim();
  const normalizedMobile = mobile?.toString().trim();

  if (!normalizedNid || !normalizedMobile) return null;

  const members = await getAllMembers();
  const list = Array.isArray(members) ? members : [];

  return (
    list.find(
      (item) =>
        item.nid?.toString().trim() === normalizedNid &&
        item.mobile?.toString().trim() === normalizedMobile
    ) || null
  );
};

/**
 * Create a new registration entry.
 * @param {Object} data - Member data to store.
 * @returns {Promise<String>} Status message including the new ID.
 */
export const createMember = async (data) => {
  return addDataToFirebase(MEMBERS_COLLECTION, data);
};

/**
 * Update an existing registration entry.
 * @param {String} id - Unique member ID.
 * @param {Object} data - Updated member data.
 * @returns {Promise<String>} Status message.
 */
export const updateMember = async (id, data) => {
  if (!id) return "Data updating error!";
  return updateDataToFirebase(MEMBERS_COLLECTION, id, data);
};

/**
 * Delete a registration entry.
 * @param {String} id - Unique member ID.
 * @returns {Promise<String>} Status message.
 */
export const deleteMember = async (id) => {
  if (!id) return "Data deleting error!";
  return deleteDataFromFirebase(MEMBERS_COLLECTION, id);
};
