-- migrate:up

-- migrations/004_event.sql — Medición de clics y aperturas, sin datos personales

CREATE TABLE app.event (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type        VARCHAR(30) NOT NULL CHECK (type IN ('whatsapp_click', 'detail_open')),
  origin      VARCHAR(30) NOT NULL
                CHECK (origin IN ('header', 'floating', 'hero', 'promo', 'product', 'store', 'footer', 'catalog', 'link')),
  slug        VARCHAR(80) NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NULL,
  deleted_at  TIMESTAMPTZ NULL
);
CREATE INDEX event_created_idx ON app.event (created_at) WHERE deleted_at IS NULL;

CREATE OR REPLACE FUNCTION app.event_register(p_type varchar, p_origin varchar, p_slug varchar)
RETURNS jsonb
LANGUAGE sql SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
  INSERT INTO app.event (type, origin, slug)
  -- Solo se guarda un slug que exista: no se admite texto libre (podría traer datos personales)
  VALUES (p_type, p_origin, (SELECT slug FROM app.product WHERE slug = p_slug))
  RETURNING jsonb_build_object('id', id);
$function$;

-- Resumen entre dos fechas (inclusive), en hora de la sesión (America/Santiago).
CREATE OR REPLACE FUNCTION app.event_get_summary(p_from date, p_to date)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
DECLARE v_result jsonb;
BEGIN
  IF p_from > p_to THEN
    RAISE EXCEPTION 'La fecha inicial no puede ser posterior a la final'
      USING ERRCODE = 'AP422', DETAIL = format('from=%s to=%s', p_from, p_to);
  END IF;

  WITH e AS (
    SELECT type, slug, created_at::date AS day
    FROM app.event
    WHERE deleted_at IS NULL AND created_at >= p_from AND created_at < p_to + 1
  )
  SELECT jsonb_build_object(
    'from', p_from,
    'to', p_to,
    'whatsappClicks', (SELECT COUNT(*) FROM e WHERE type = 'whatsapp_click'),
    'detailOpens', (SELECT COUNT(*) FROM e WHERE type = 'detail_open'),
    'byProduct', COALESCE((
      SELECT jsonb_agg(to_jsonb_row ORDER BY clicks DESC, opens DESC, product_slug)
      FROM (
        SELECT e.slug AS product_slug,
               COUNT(*) FILTER (WHERE e.type = 'whatsapp_click') AS clicks,
               COUNT(*) FILTER (WHERE e.type = 'detail_open') AS opens,
               jsonb_build_object(
                 'slug', e.slug,
                 'name', COALESCE(MAX(p.name), e.slug),
                 'whatsappClicks', COUNT(*) FILTER (WHERE e.type = 'whatsapp_click'),
                 'detailOpens', COUNT(*) FILTER (WHERE e.type = 'detail_open')
               ) AS to_jsonb_row
        FROM e LEFT JOIN app.product p ON p.slug = e.slug
        WHERE e.slug IS NOT NULL
        GROUP BY e.slug
      ) g
    ), '[]'::jsonb),
    'byDate', COALESCE((
      SELECT jsonb_agg(day_row ORDER BY day)
      FROM (
        SELECT day, jsonb_build_object(
                 'date', day,
                 'whatsappClicks', COUNT(*) FILTER (WHERE type = 'whatsapp_click'),
                 'detailOpens', COUNT(*) FILTER (WHERE type = 'detail_open')
               ) AS day_row
        FROM e GROUP BY day
      ) d
    ), '[]'::jsonb)
  )
  INTO v_result;

  RETURN v_result;
END;
$function$;

-- migrate:down

DROP FUNCTION IF EXISTS app.event_get_summary, app.event_register;
DROP TABLE IF EXISTS app.event;
