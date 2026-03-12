// contactlist-automation.js
// Node.js script to automate MongoDB CRUD operations for your checkpoint
// Make sure you have 'mongodb' package installed: npm install mongodb

const { MongoClient, ObjectId } = require('mongodb');

const uri = 'mongodb://localhost:27017'; // Change if your MongoDB is running elsewhere
const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect();
    const db = client.db('contact');
    const collection = db.collection('contactlist');

    // 1. Insert documents
    await collection.deleteMany({}); // Clean slate for repeatable runs
    const insertResult = await collection.insertMany([
      { last_name: 'Ben', first_name: 'Moris', email: 'ben@gmail.com', age: 26 },
      { last_name: 'Kefi', first_name: 'Seif', email: 'kefi@gmail.com', age: 15 },
      { last_name: 'Emilie', first_name: 'brouge', email: 'emilie.b@gmail.com', age: 40 },
      { last_name: 'Alex', first_name: 'brown', age: 4 },
      { last_name: 'Denzel', first_name: 'Washington', age: 3 }
    ]);
    console.log('Inserted documents:', insertResult.insertedCount);

    // 2. Display all contacts
    console.log('\nAll contacts:');
    const allContacts = await collection.find().toArray();
    console.log(allContacts);

    // 3. Display one person by ID (using the first inserted ID)
    const oneId = insertResult.insertedIds['0'];
    const onePerson = await collection.findOne({ _id: oneId });
    console.log('\nOne person by ID:', onePerson);

    // 4. Display contacts with age > 18
    const adults = await collection.find({ age: { $gt: 18 } }).toArray();
    console.log('\nContacts with age > 18:', adults);

    // 5. Display contacts with age > 18 and name contains "ah"
    const nameAh = await collection.find({
      age: { $gt: 18 },
      first_name: { $regex: 'ah', $options: 'i' }
    }).toArray();
    console.log('\nContacts with age > 18 and name contains "ah":', nameAh);

    // 6. Change first name from "Kefi Seif" to "Kefi Anis"
    const updateResult = await collection.updateOne(
      { last_name: 'Kefi', first_name: 'Seif' },
      { $set: { first_name: 'Anis' } }
    );
    console.log(`\nUpdated Kefi Seif to Kefi Anis: ${updateResult.modifiedCount} document(s) updated`);

    // 7. Delete contacts aged under 5
    const deleteResult = await collection.deleteMany({ age: { $lt: 5 } });
    console.log(`\nDeleted contacts aged under 5: ${deleteResult.deletedCount} document(s) deleted`);

    // 8. Display all contacts again
    const finalContacts = await collection.find().toArray();
    console.log('\nFinal contacts list:', finalContacts);
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();
