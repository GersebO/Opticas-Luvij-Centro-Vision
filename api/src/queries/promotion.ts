export const getAll = "SELECT app.promotion_get_all() AS data";
export const getActive = "SELECT app.promotion_get_active() AS data";
export const upsert = "SELECT app.promotion_upsert($1, $2, $3, $4, $5, $6, $7, $8) AS data";
