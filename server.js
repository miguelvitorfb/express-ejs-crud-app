//miguelvitor2005_db_user
//o62ANpqeYhLVWq0d
//require("./modules/path")
//require('./modules/fs')
//require('./modules/http')
const connectToDatabase = require("./src/database/connect")
const dotenv = require('dotenv')
dotenv.config();
connectToDatabase()


require('./modules/express')