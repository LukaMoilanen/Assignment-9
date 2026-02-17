import poolObj from './mongodb.js';
const { pool } = poolObj;

const logonUsers = new Map()


const findUser = async (username) =>
  await pool.collection('users').find({ username: username }).toArray();

const getAllData = async () =>
  await pool.collection('data').find({}).toArray();

const getDataById = async (id) =>
  await pool.collection('data').find({ id: Number(id) }).toArray();

const addData = async ({ newData }) => {
  const result = await pool.collection('data').insertOne(newData);
  return result.acknowledged;
};


const getUsersRecords = async () => {
  const res = await pool.collection('data').find({}).toArray();
  console.log(res);
  return res;
}

const updateData = async (id, updateFields) => {
  const result = await pool.collection('data').updateOne(
    { id: Number(id) },
    { $set: updateFields }
  );
  return result.modifiedCount > 0;
};


const deleteDataById = async (id) => {
  const result = await pool.collection('data').deleteOne({ id: Number(id) });
  return result.deletedCount > 0;
};


export {
  addData,
  updateData,
  deleteDataById,
  findUser,
  getAllData,
  getDataById,
  logonUsers,
  getUsersRecords
}

/*
const data = [
    {
      "id": 1,
      "Firstname": "Jyri",
      "Surname": "Kemppainen"
    },
    {
      "id": 2,
      "Firtsname": "Petri",
      "Surname": "Laitinen"
    }
  ]

export function getAllData () {
    // replace with actual database query
    return data
}

export function getDataById ( id ) {
  // replace with actual database query
  return data.find(item => item.id === Number(id))
}

export function addData( newData ) {
    // "insert" to simulated database
    data.push( newData )
  
    // return the new user (like an INSERT returning its row)
    return newData
  }

export function updateData(id, data) {
  const existing = getUserById(id);

  if (existing  === undefined) {
    Object.assign(existing, data); // simpler way to copy fields
    return true;
  } else {
    const newData = { id, ...data };
    data.push(newData);
    return false;
  }
}

export function deleteDataById(id) {
  const initialLength = users.length;
  users = users.filter(user => user.id !== id);
  return  users.length < initialLength; // true if a user was removed
}
*/