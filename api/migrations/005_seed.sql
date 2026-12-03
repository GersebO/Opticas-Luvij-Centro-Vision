-- migrate:up

-- migrations/005_seed.sql — Contenido inicial tomado del prototipo; se edita después en el panel

SELECT app.product_upsert(NULL, 'clasicos', 'Clásicos', 29990, NULL,
  'Diseño atemporal de marco completo. Ligeros, confortables e ideales para el día a día.',
  '["Marco completo", "Ligeros y confortables"]'::jsonb, true, 1);
SELECT app.product_upsert(NULL, 'deportivos', 'Deportivos Fútbol', 39990, 'Alta resistencia',
  'Armazones de policarbonato con banda elástica. Soporte contra impactos para la cancha.',
  '["Policarbonato", "Banda elástica"]'::jsonb, true, 2);
SELECT app.product_upsert(NULL, 'metalicos', 'Metálicos', 34990, NULL,
  'Elegancia minimalista. Marcos delgados de aleación resistente con plaquetas nasales.',
  '["Aleación resistente", "Plaquetas nasales"]'::jsonb, true, 3);
SELECT app.product_upsert(NULL, 'pasta', 'De Pasta', 32990, NULL,
  'Fabricados en acetato de alta densidad. Modelos modernos y gruesos con mucha personalidad.',
  '["Acetato de alta densidad"]'::jsonb, true, 4);
SELECT app.product_upsert(NULL, 'sol', 'De Sol (Ópticos)', 45000, NULL,
  'Protección UV 400. Posibilidad de hacerlos ópticos según tu receta médica.',
  '["Protección UV 400", "Ópticos según receta"]'::jsonb, true, 5);
SELECT app.product_upsert(NULL, 'filtro-azul', 'Filtro Luz Azul', 35000, NULL,
  'Protege tus ojos frente a computadores y celulares. Ideal para oficina y gamers.',
  '["Filtro de luz azul"]'::jsonb, true, 6);

SELECT app.promotion_upsert(NULL, 'Armazón + Cristales', '+ Antirreflejo', 'Aumentos hasta 4/2.',
  29990, NULL, NULL, true);

SELECT app.store_upsert('San Diego 2080', 'Local 105A', 'Centro Comercial Franklin-San Diego',
  'Santiago, Chile', '+56 9 9325 5004', '56993255004', NULL, NULL, NULL);

-- migrate:down

-- Datos iniciales: no se borran (pueden haber sido editados desde el panel).
SELECT 1;
