require("./Server-express/express");
require("./Server-http/http");
const dotenv = require("dotenv");
const connecDataBase = require("./src/database/connect");

dotenv.config();
connecDataBase();
