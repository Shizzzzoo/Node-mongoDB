const {MongoClient} = require('mongodb');

const database = "sahlyu";
const url ="mongodb://localhost:27017";


 async function dbconnect(){
  let connection = await new MongoClient(url).connect();
                   
  let db = connection.db(database);

  return db.collection('views');

}

const main = async ()=>{

  let data = await dbconnect();
  data = await data.find({}).toArray();
  console.log(data);
}

main();


