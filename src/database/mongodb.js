const { MongoClient } = require('mongodb');
const logger = require('../utils/logger');

class MongoDB {
  constructor() {
    this.client = null;
    this.db = null;
    this.isConnected = false;
  }

  async connect() {
    try {
      const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/discord_bot';
      
      logger.info('Connecting to MongoDB...', { uri: uri.replace(/\/\/.*@/, '//***:***@') });
      
      this.client = new MongoClient(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
      });

      await this.client.connect();
      this.db = this.client.db();
      this.isConnected = true;
      
      logger.success('Successfully connected to MongoDB');
      
      // Test the connection
      await this.db.admin().ping();
      logger.info('MongoDB connection test successful');
      
      return this.db;
    } catch (error) {
      logger.error('Failed to connect to MongoDB', error);
      throw error;
    }
  }

  async disconnect() {
    try {
      if (this.client) {
        await this.client.close();
        this.isConnected = false;
        logger.info('Disconnected from MongoDB');
      }
    } catch (error) {
      logger.error('Error disconnecting from MongoDB', error);
    }
  }

  getDatabase() {
    if (!this.isConnected) {
      throw new Error('Database not connected. Call connect() first.');
    }
    return this.db;
  }

  getCollection(collectionName) {
    return this.getDatabase().collection(collectionName);
  }

  // Helper methods for common operations
  async insertOne(collectionName, document) {
    try {
      const collection = this.getCollection(collectionName);
      const result = await collection.insertOne(document);
      logger.debug(`Inserted document into ${collectionName}`, { id: result.insertedId });
      return result;
    } catch (error) {
      logger.error(`Error inserting document into ${collectionName}`, error);
      throw error;
    }
  }

  async findOne(collectionName, filter) {
    try {
      const collection = this.getCollection(collectionName);
      const result = await collection.findOne(filter);
      return result;
    } catch (error) {
      logger.error(`Error finding document in ${collectionName}`, error);
      throw error;
    }
  }

  async find(collectionName, filter = {}, options = {}) {
    try {
      const collection = this.getCollection(collectionName);
      const cursor = collection.find(filter, options);
      return await cursor.toArray();
    } catch (error) {
      logger.error(`Error finding documents in ${collectionName}`, error);
      throw error;
    }
  }

  async updateOne(collectionName, filter, update) {
    try {
      const collection = this.getCollection(collectionName);
      const result = await collection.updateOne(filter, update);
      logger.debug(`Updated document in ${collectionName}`, { matchedCount: result.matchedCount, modifiedCount: result.modifiedCount });
      return result;
    } catch (error) {
      logger.error(`Error updating document in ${collectionName}`, error);
      throw error;
    }
  }

  async deleteOne(collectionName, filter) {
    try {
      const collection = this.getCollection(collectionName);
      const result = await collection.deleteOne(filter);
      logger.debug(`Deleted document from ${collectionName}`, { deletedCount: result.deletedCount });
      return result;
    } catch (error) {
      logger.error(`Error deleting document from ${collectionName}`, error);
      throw error;
    }
  }

  async countDocuments(collectionName, filter = {}) {
    try {
      const collection = this.getCollection(collectionName);
      return await collection.countDocuments(filter);
    } catch (error) {
      logger.error(`Error counting documents in ${collectionName}`, error);
      throw error;
    }
  }

  // Discord bot specific methods
  async saveUserData(userId, data) {
    return await this.updateOne('users', 
      { userId }, 
      { $set: { ...data, updatedAt: new Date() } },
      { upsert: true }
    );
  }

  async getUserData(userId) {
    return await this.findOne('users', { userId });
  }

  async saveGuildData(guildId, data) {
    return await this.updateOne('guilds', 
      { guildId }, 
      { $set: { ...data, updatedAt: new Date() } },
      { upsert: true }
    );
  }

  async getGuildData(guildId) {
    return await this.findOne('guilds', { guildId });
  }

  async saveCommandLog(commandName, userId, guildId, data = {}) {
    return await this.insertOne('command_logs', {
      commandName,
      userId,
      guildId,
      timestamp: new Date(),
      ...data
    });
  }

  async getCommandStats(limit = 10) {
    const pipeline = [
      { $group: { _id: '$commandName', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: limit }
    ];
    
    try {
      const collection = this.getCollection('command_logs');
      return await collection.aggregate(pipeline).toArray();
    } catch (error) {
      logger.error('Error getting command stats', error);
      throw error;
    }
  }
}

// Create singleton instance
const mongodb = new MongoDB();

module.exports = mongodb; 