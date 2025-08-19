import "reflect-metadata";
import { DataSource } from "typeorm";
import { Users } from "../entities/User";

const newAppDataSource = new DataSource({
    type: "postgres",
    host: "db.houlollmmrznhnkinaky.supabase.co",
    port: 5432,
    username: "postgres",
    password: "Ay@n0k0ji",  // Original password with @
    database: "postgres",
    synchronize: true,
    logging: false,
    entities: [Users],
    ssl: {
        rejectUnauthorized: false
    }
})

export default newAppDataSource;