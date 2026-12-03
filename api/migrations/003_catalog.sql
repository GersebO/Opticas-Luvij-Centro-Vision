-- migrate:up

-- migrations/003_catalog.sql — Catálogo: productos, fotos, promoción y sucursal

CREATE TABLE app.product (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        VARCHAR(80) NOT NULL CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name        VARCHAR(120) NOT NULL CHECK (name <> ''),
  price       INTEGER NOT NULL CHECK (price > 0),          -- pesos chilenos
  currency    CHAR(3) NOT NULL DEFAULT 'CLP',
  tag         VARCHAR(40) NULL,
  description VARCHAR(600) NOT NULL DEFAULT '',
  features    JSONB NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(features) = 'array'),
  is_active   BOOLEAN NOT NULL DEFAULT true,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NULL,
  deleted_at  TIMESTAMPTZ NULL
);
CREATE UNIQUE INDEX product_slug_idx ON app.product (slug);

CREATE TABLE app.product_image (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id  UUID NOT NULL REFERENCES app.product(id),
  url         VARCHAR(255) NOT NULL,
  alt         VARCHAR(160) NOT NULL DEFAULT '',
  sort_order  INTEGER NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NULL,
  deleted_at  TIMESTAMPTZ NULL
);
CREATE INDEX product_image_product_idx ON app.product_image (product_id) WHERE deleted_at IS NULL;

CREATE TABLE app.promotion (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title       VARCHAR(120) NOT NULL CHECK (title <> ''),
  subtitle    VARCHAR(120) NOT NULL DEFAULT '',
  conditions  VARCHAR(400) NOT NULL DEFAULT '',
  price       INTEGER NOT NULL CHECK (price > 0),
  starts_at   TIMESTAMPTZ NULL,                            -- NULL = sin fecha de inicio
  ends_at     TIMESTAMPTZ NULL,                            -- NULL = sin fecha de término
  is_active   BOOLEAN NOT NULL DEFAULT true,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NULL,
  deleted_at  TIMESTAMPTZ NULL,
  CHECK (starts_at IS NULL OR ends_at IS NULL OR ends_at > starts_at)
);
CREATE UNIQUE INDEX promotion_title_idx ON app.promotion (title);

CREATE TABLE app.store (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  address       VARCHAR(160) NOT NULL,
  unit          VARCHAR(60)  NOT NULL DEFAULT '',
  mall          VARCHAR(160) NOT NULL DEFAULT '',
  city          VARCHAR(100) NOT NULL DEFAULT '',
  phone         VARCHAR(30)  NOT NULL,
  whatsapp      VARCHAR(15)  NOT NULL CHECK (whatsapp ~ '^[0-9]{8,15}$'),
  schedule      VARCHAR(300) NULL,                         -- NULL = por confirmar (no se muestra)
  instagram_url VARCHAR(255) NULL,
  facebook_url  VARCHAR(255) NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NULL,
  deleted_at    TIMESTAMPTZ NULL
);
-- Una sola sucursal activa
CREATE UNIQUE INDEX store_singleton_idx ON app.store ((true)) WHERE deleted_at IS NULL;

-- ─── Producto ───

CREATE OR REPLACE FUNCTION app.product_build(p_id uuid)
RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
  SELECT jsonb_build_object(
    'id', p.id, 'slug', p.slug, 'name', p.name, 'price', p.price, 'currency', p.currency,
    'tag', p.tag, 'description', p.description, 'features', p.features,
    'images', COALESCE((
      SELECT jsonb_agg(jsonb_build_object('id', i.id, 'url', i.url, 'alt', i.alt)
                       ORDER BY i.sort_order, i.created_at)
      FROM app.product_image i
      WHERE i.product_id = p.id AND i.deleted_at IS NULL
    ), '[]'::jsonb),
    'isActive', p.is_active, 'sortOrder', p.sort_order,
    'createdAt', p.created_at, 'updatedAt', p.updated_at
  )
  FROM app.product p
  WHERE p.id = p_id;
$function$;

CREATE OR REPLACE FUNCTION app.product_get_all()
RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
  SELECT COALESCE(jsonb_agg(app.product_build(p.id) ORDER BY p.sort_order, p.name), '[]'::jsonb)
  FROM app.product p
  WHERE p.deleted_at IS NULL;
$function$;

CREATE OR REPLACE FUNCTION app.product_get_public()
RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
  SELECT COALESCE(jsonb_agg(app.product_build(p.id) ORDER BY p.sort_order, p.name), '[]'::jsonb)
  FROM app.product p
  WHERE p.deleted_at IS NULL AND p.is_active;
$function$;

CREATE OR REPLACE FUNCTION app.product_get_by_id(p_id uuid)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM app.product WHERE id = p_id AND deleted_at IS NULL) THEN
    RAISE EXCEPTION 'Producto no encontrado'
      USING ERRCODE = 'AP404', DETAIL = format('product id=%s', p_id);
  END IF;
  RETURN app.product_build(p_id);
END;
$function$;

CREATE OR REPLACE FUNCTION app.product_get_by_slug(p_slug varchar)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
DECLARE v_id uuid;
BEGIN
  SELECT id INTO v_id FROM app.product
  WHERE slug = LOWER(TRIM(p_slug)) AND is_active AND deleted_at IS NULL;

  IF v_id IS NULL THEN
    RAISE EXCEPTION 'Producto no encontrado'
      USING ERRCODE = 'AP404', DETAIL = format('product slug=%s', p_slug);
  END IF;
  RETURN app.product_build(v_id);
END;
$function$;

CREATE OR REPLACE FUNCTION app.product_upsert(
  p_id uuid, p_slug varchar, p_name varchar, p_price integer, p_tag varchar,
  p_description varchar, p_features jsonb, p_is_active boolean, p_sort_order integer
)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
DECLARE
  v_id   uuid;
  v_slug varchar := LOWER(TRIM(p_slug));
BEGIN
  IF p_id IS NULL THEN
    INSERT INTO app.product AS t
      (slug, name, price, tag, description, features, is_active, sort_order)
    VALUES
      (v_slug, TRIM(p_name), p_price, p_tag, p_description, p_features, p_is_active, p_sort_order)
    ON CONFLICT (slug) DO UPDATE
      SET name = EXCLUDED.name, price = EXCLUDED.price, tag = EXCLUDED.tag,
          description = EXCLUDED.description, features = EXCLUDED.features,
          is_active = EXCLUDED.is_active, sort_order = EXCLUDED.sort_order,
          deleted_at = NULL, updated_at = now()
      WHERE t.deleted_at IS NOT NULL
    RETURNING id INTO v_id;

    IF v_id IS NULL THEN
      RAISE EXCEPTION 'Ya existe un producto con ese identificador (slug)'
        USING ERRCODE = 'AP409', DETAIL = format('slug=%s', v_slug);
    END IF;
  ELSE
    UPDATE app.product
    SET slug = v_slug, name = TRIM(p_name), price = p_price, tag = p_tag,
        description = p_description, features = p_features,
        is_active = p_is_active, sort_order = p_sort_order, updated_at = now()
    WHERE id = p_id AND deleted_at IS NULL
    RETURNING id INTO v_id;

    IF v_id IS NULL THEN
      RAISE EXCEPTION 'Producto no encontrado'
        USING ERRCODE = 'AP404', DETAIL = format('product id=%s', p_id);
    END IF;
  END IF;

  RETURN app.product_get_by_id(v_id);
END;
$function$;

CREATE OR REPLACE FUNCTION app.product_delete_by_id(p_id uuid)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
BEGIN
  UPDATE app.product SET deleted_at = now() WHERE id = p_id AND deleted_at IS NULL;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Producto no encontrado'
      USING ERRCODE = 'AP404', DETAIL = format('product id=%s', p_id);
  END IF;
  RETURN app.product_get_all();
END;
$function$;

CREATE OR REPLACE FUNCTION app.product_image_insert(p_product_id uuid, p_url varchar, p_alt varchar)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
BEGIN
  PERFORM 1 FROM app.product WHERE id = p_product_id AND deleted_at IS NULL FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Producto no encontrado'
      USING ERRCODE = 'AP404', DETAIL = format('product id=%s', p_product_id);
  END IF;

  INSERT INTO app.product_image (product_id, url, alt, sort_order)
  SELECT p_product_id, p_url, p_alt, COALESCE(MAX(sort_order), 0) + 1
  FROM app.product_image WHERE product_id = p_product_id;

  RETURN app.product_get_by_id(p_product_id);
END;
$function$;

-- Soft delete de una foto. Retorna el producto actualizado.
CREATE OR REPLACE FUNCTION app.product_image_delete_by_id(p_id uuid)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
DECLARE v_product_id uuid;
BEGIN
  UPDATE app.product_image SET deleted_at = now()
  WHERE id = p_id AND deleted_at IS NULL
  RETURNING product_id INTO v_product_id;

  IF v_product_id IS NULL THEN
    RAISE EXCEPTION 'Foto no encontrada'
      USING ERRCODE = 'AP404', DETAIL = format('product_image id=%s', p_id);
  END IF;
  RETURN app.product_get_by_id(v_product_id);
END;
$function$;

-- ─── Promoción ───

CREATE OR REPLACE FUNCTION app.promotion_build(p_id uuid)
RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
  SELECT jsonb_build_object(
    'id', t.id, 'title', t.title, 'subtitle', t.subtitle, 'conditions', t.conditions,
    'price', t.price, 'startsAt', t.starts_at, 'endsAt', t.ends_at, 'isActive', t.is_active,
    'createdAt', t.created_at, 'updatedAt', t.updated_at
  )
  FROM app.promotion t
  WHERE t.id = p_id;
$function$;

CREATE OR REPLACE FUNCTION app.promotion_get_all()
RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
  SELECT COALESCE(jsonb_agg(app.promotion_build(t.id) ORDER BY t.created_at DESC), '[]'::jsonb)
  FROM app.promotion t
  WHERE t.deleted_at IS NULL;
$function$;

-- Promoción vigente según fechas (la más reciente). Ninguna → AP404.
CREATE OR REPLACE FUNCTION app.promotion_get_active()
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
DECLARE v_id uuid;
BEGIN
  SELECT id INTO v_id FROM app.promotion
  WHERE deleted_at IS NULL AND is_active
    AND (starts_at IS NULL OR starts_at <= now())
    AND (ends_at IS NULL OR ends_at > now())
  ORDER BY COALESCE(updated_at, created_at) DESC
  LIMIT 1;

  IF v_id IS NULL THEN
    RAISE EXCEPTION 'No hay una promoción vigente' USING ERRCODE = 'AP404';
  END IF;
  RETURN app.promotion_build(v_id);
END;
$function$;

CREATE OR REPLACE FUNCTION app.promotion_upsert(
  p_id uuid, p_title varchar, p_subtitle varchar, p_conditions varchar, p_price integer,
  p_starts_at timestamptz, p_ends_at timestamptz, p_is_active boolean
)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
DECLARE v_id uuid;
BEGIN
  IF p_id IS NULL THEN
    INSERT INTO app.promotion AS t
      (title, subtitle, conditions, price, starts_at, ends_at, is_active)
    VALUES (TRIM(p_title), p_subtitle, p_conditions, p_price, p_starts_at, p_ends_at, p_is_active)
    ON CONFLICT (title) DO UPDATE
      SET subtitle = EXCLUDED.subtitle, conditions = EXCLUDED.conditions, price = EXCLUDED.price,
          starts_at = EXCLUDED.starts_at, ends_at = EXCLUDED.ends_at,
          is_active = EXCLUDED.is_active, deleted_at = NULL, updated_at = now()
      WHERE t.deleted_at IS NOT NULL
    RETURNING id INTO v_id;

    IF v_id IS NULL THEN
      RAISE EXCEPTION 'Ya existe una promoción con ese título'
        USING ERRCODE = 'AP409', DETAIL = format('title=%s', p_title);
    END IF;
  ELSE
    UPDATE app.promotion
    SET title = TRIM(p_title), subtitle = p_subtitle, conditions = p_conditions, price = p_price,
        starts_at = p_starts_at, ends_at = p_ends_at, is_active = p_is_active, updated_at = now()
    WHERE id = p_id AND deleted_at IS NULL
    RETURNING id INTO v_id;

    IF v_id IS NULL THEN
      RAISE EXCEPTION 'Promoción no encontrada'
        USING ERRCODE = 'AP404', DETAIL = format('promotion id=%s', p_id);
    END IF;
  END IF;

  RETURN app.promotion_build(v_id);
END;
$function$;

-- ─── Sucursal ───

CREATE OR REPLACE FUNCTION app.store_get()
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
DECLARE v_result jsonb;
BEGIN
  SELECT jsonb_build_object(
    'id', t.id, 'address', t.address, 'unit', t.unit, 'mall', t.mall, 'city', t.city,
    'phone', t.phone, 'whatsapp', t.whatsapp, 'schedule', t.schedule,
    'instagramUrl', t.instagram_url, 'facebookUrl', t.facebook_url,
    'createdAt', t.created_at, 'updatedAt', t.updated_at
  )
  INTO v_result
  FROM app.store t
  WHERE t.deleted_at IS NULL;

  IF v_result IS NULL THEN
    RAISE EXCEPTION 'Sucursal no configurada' USING ERRCODE = 'AP404';
  END IF;
  RETURN v_result;
END;
$function$;

CREATE OR REPLACE FUNCTION app.store_upsert(
  p_address varchar, p_unit varchar, p_mall varchar, p_city varchar, p_phone varchar,
  p_whatsapp varchar, p_schedule varchar, p_instagram_url varchar, p_facebook_url varchar
)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = app, pg_temp
AS $function$
BEGIN
  UPDATE app.store
  SET address = p_address, unit = p_unit, mall = p_mall, city = p_city, phone = p_phone,
      whatsapp = p_whatsapp, schedule = p_schedule, instagram_url = p_instagram_url,
      facebook_url = p_facebook_url, updated_at = now()
  WHERE deleted_at IS NULL;

  IF NOT FOUND THEN
    INSERT INTO app.store
      (address, unit, mall, city, phone, whatsapp, schedule, instagram_url, facebook_url)
    VALUES
      (p_address, p_unit, p_mall, p_city, p_phone, p_whatsapp, p_schedule, p_instagram_url, p_facebook_url);
  END IF;
  RETURN app.store_get();
END;
$function$;

-- migrate:down

DROP FUNCTION IF EXISTS app.store_upsert, app.store_get,
  app.promotion_upsert, app.promotion_get_active, app.promotion_get_all, app.promotion_build,
  app.product_image_delete_by_id, app.product_image_insert, app.product_delete_by_id,
  app.product_upsert, app.product_get_by_slug, app.product_get_by_id, app.product_get_public,
  app.product_get_all, app.product_build;
DROP TABLE IF EXISTS app.store, app.promotion, app.product_image, app.product;
