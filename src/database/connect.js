const { log } = require("console");
const mongoose = require("mongoose");

const connectToDatabase = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://adtguitar:xl0WJrdrThlfybXr@cursonodejsfullstack.7og8oa1.mongodb.net/?retryWrites=true&w=majority&appName=CursoNodejsFullStack"
    );
    console.log("Conectado ao banco MongoDB com sucesso !!!");
  } catch (error) {
    console.log("Error ao se conectar", error);
  }
};

module.exports = connectToDatabase;
