export const getAll = "SELECT app.product_get_all() AS data";
export const getPublic = "SELECT app.product_get_public() AS data";
export const getById = "SELECT app.product_get_by_id($1) AS data";
export const getBySlug = "SELECT app.product_get_by_slug($1) AS data";
export const upsert = "SELECT app.product_upsert($1, $2, $3, $4, $5, $6, $7, $8, $9) AS data";
export const remove = "SELECT app.product_delete_by_id($1) AS data";
export const insertImage = "SELECT app.product_image_insert($1, $2, $3) AS data";
export const removeImage = "SELECT app.product_image_delete_by_id($1) AS data";
