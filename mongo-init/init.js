// MongoDB initialization script
// This script runs when the MongoDB container starts for the first time

db = db.getSiblingDB('discord_bot');

// Create collections with validation
db.createCollection('users', {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userId"],
      properties: {
        userId: {
          bsonType: "string",
          description: "Discord user ID - required"
        },
        username: {
          bsonType: "string",
          description: "Discord username"
        },
        createdAt: {
          bsonType: "date",
          description: "When the user was first recorded"
        },
        updatedAt: {
          bsonType: "date",
          description: "When the user data was last updated"
        }
      }
    }
  }
});

db.createCollection('guilds', {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["guildId"],
      properties: {
        guildId: {
          bsonType: "string",
          description: "Discord guild ID - required"
        },
        guildName: {
          bsonType: "string",
          description: "Discord guild name"
        },
        createdAt: {
          bsonType: "date",
          description: "When the guild was first recorded"
        },
        updatedAt: {
          bsonType: "date",
          description: "When the guild data was last updated"
        }
      }
    }
  }
});

db.createCollection('command_logs', {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["commandName", "userId", "guildId", "timestamp"],
      properties: {
        commandName: {
          bsonType: "string",
          description: "Name of the command executed - required"
        },
        userId: {
          bsonType: "string",
          description: "Discord user ID who executed the command - required"
        },
        guildId: {
          bsonType: "string",
          description: "Discord guild ID where command was executed - required"
        },
        timestamp: {
          bsonType: "date",
          description: "When the command was executed - required"
        },
        channelId: {
          bsonType: "string",
          description: "Discord channel ID where command was executed"
        }
      }
    }
  }
});

// Create indexes for better performance
db.users.createIndex({ "userId": 1 }, { unique: true });
db.guilds.createIndex({ "guildId": 1 }, { unique: true });
db.command_logs.createIndex({ "timestamp": -1 });
db.command_logs.createIndex({ "commandName": 1 });
db.command_logs.createIndex({ "userId": 1 });
db.command_logs.createIndex({ "guildId": 1 });

// Create a TTL index to automatically delete old command logs (optional)
// Uncomment the line below if you want to automatically delete logs older than 30 days
// db.command_logs.createIndex({ "timestamp": 1 }, { expireAfterSeconds: 2592000 });

print("MongoDB initialization completed successfully!");
print("Created collections: users, guilds, command_logs");
print("Created indexes for better performance"); 