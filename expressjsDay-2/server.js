const { MongoClient, ObjectId } = require("mongodb");
const { faker } = require("@faker-js/faker");

const DB_NAME = "aggregation_pipeline_class";

const USERS_COLLECTION = "users";
const FOLLOWS_COLLECTION = "follows";

const TOTAL_USERS = 5000;
const TOTAL_FOLLOWS = 30000;
const BATCH_SIZE = 1000;

const URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";

const client = new MongoClient(URI);

async function insertInBatches(collection, documents) {
  for (let i = 0; i < documents.length; i += BATCH_SIZE) {
    const batch = documents.slice(i, i + BATCH_SIZE);

    await collection.insertMany(batch, {
      ordered: true,
    });

    console.log(
      `Inserted ${Math.min(i + BATCH_SIZE, documents.length)} / ${documents.length}`,
    );
  }
}

function generateUsers() {
  return Array.from({ length: TOTAL_USERS }, () => ({
    _id: new ObjectId(),
    username: faker.internet.username().toLowerCase(),
    email: faker.internet.email().toLowerCase(),
    fullName: faker.person.fullName(),
    age: faker.number.int({ min: 18, max: 60 }),
    isVerified: faker.datatype.boolean(),
    createdAt: faker.date.past({ years: 3 }),
    __v: 0,
  }));
}

function generateFollows(users) {
  const follows = [];
  const uniquePairs = new Set();

  while (follows.length < TOTAL_FOLLOWS) {
    const followerIndex = faker.number.int({
      min: 0,
      max: users.length - 1,
    });

    const followingIndex = faker.number.int({
      min: 0,
      max: users.length - 1,
    });

    // Prevent self-following
    if (followerIndex === followingIndex) {
      continue;
    }

    const followerId = users[followerIndex]._id;
    const followingId = users[followingIndex]._id;

    // Prevent duplicate relationships
    const pair = `${followerId}_${followingId}`;

    if (uniquePairs.has(pair)) {
      continue;
    }

    uniquePairs.add(pair);

    follows.push({
      _id: new ObjectId(),
      followerId,
      followingId,
      createdAt: faker.date.between({
        from: "2023-01-01T00:00:00.000Z",
        to: new Date(),
      }),
      __v: 0,
    });
  }

  return follows;
}

async function main() {
  const startTime = Date.now();

  try {
    await client.connect();

    console.log("Connected to MongoDB!");

    const db = client.db(DB_NAME);

    const usersCollection = db.collection(USERS_COLLECTION);
    const followsCollection = db.collection(FOLLOWS_COLLECTION);

    console.log("\nGenerating users...");

    const users = generateUsers();

    await insertInBatches(usersCollection, users);

    console.log("\nGenerating follow relationships...");

    const follows = generateFollows(users);

    // Enforce unique follow relationships at database level
    await followsCollection.createIndex(
      { followerId: 1, followingId: 1 },
      { unique: true },
    );

    await followsCollection.createIndex({ followerId: 1 });
    await followsCollection.createIndex({ followingId: 1 });

    await insertInBatches(followsCollection, follows);

    const userCount = await usersCollection.countDocuments();
    const followCount = await followsCollection.countDocuments();

    console.log("\n========== GENERATION COMPLETE ==========");
    console.log(`Database: ${DB_NAME}`);
    console.log(`Users: ${userCount}`);
    console.log(`Follow relationships: ${followCount}`);
    console.log(
      `Time taken: ${((Date.now() - startTime) / 1000).toFixed(2)} seconds`,
    );
  } catch (error) {
    console.error("Data generation failed:", error);
  } finally {
    await client.close();
    console.log("MongoDB connection closed.");
  }
}

main();
