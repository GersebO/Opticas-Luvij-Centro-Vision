export const get = "SELECT app.store_get() AS data";
export const upsert = "SELECT app.store_upsert($1, $2, $3, $4, $5, $6, $7, $8, $9) AS data";
