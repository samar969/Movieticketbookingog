const { MongoMemoryServer } = require('mongodb-memory-server');

(async () => {
    try {
        const mongod = await MongoMemoryServer.create({
            instance: {
                port: 27017,
                ip: '127.0.0.1'
            }
        });

        console.log(`\n================================`);
        console.log(`✅ In-Memory MongoDB running!`);
        console.log(` URI: ${mongod.getUri()}`);
        console.log(`================================\n`);
    } catch (e) {
        console.error('Failed to start MongoMemoryServer', e);
    }
})();
