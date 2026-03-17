import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config({'quiet':true});

interface databaseSetUp {
    host:string |  undefined;
    user:string | undefined;
    password: string | undefined;
    database: string | undefined;
}

const config:databaseSetUp = {
    host:process.env.HOST,
    user:process.env.USER,
    password:process.env.PASSWORD,
    database:process.env.DB,
}

//@ts-expect-error
const mysqlConfig = await mysql.createConnection({
    host:config.host,
    user:config.user,
    password:config.password,
    database:config.database
});

export default mysqlConfig;