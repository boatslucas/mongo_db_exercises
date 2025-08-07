const { MongoClient } = require ("mongodb");
async function copyCollection(){
    const client = new MongoClient("mongodb://localhost:27107");
    try {await client.connect();

        const sourceDB = client.db("test");
        const targetDB = client.db("mongo_excercises");

        const movies = await sourceDB.collection("movies").find().toArray();
        if (movies.length) {
            await targetDB.collection("movies").insertMany(movies);
            console.log("movies moved");
        }else{
            console.log("no movies found");
        }
    
    } catch (err) {
        console.error(err);
    } finally {
        await client.close();
    }
    copyCollection();
};
