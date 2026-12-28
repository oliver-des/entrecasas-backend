/*Tipos de usuario de la plataforma*/
CREATE TABLE roles (
  id     SERIAL PRIMARY KEY,      -- número automático
  nombre TEXT NOT NULL UNIQUE     -- admin, moderador o user
);

/*Roles iniciales*/
INSERT INTO roles (nombre) VALUES ('admin'), ('moderador'), ('user');

/* Personas registradas */
CREATE TABLE usuarios (
    id       SERIAL PRIMARY KEY, -- Número automático
    role_id  INT NOT NULL REFERENCES roles(id), -- Rol del usuario
    email    TEXT NOT NULL UNIQUE, -- Email único
    password TEXT NOT NULL, -- Contraseña
    creado_en TIMESTAMPTZ NOT NULL DEFAULT now(), -- Fecha de registro
    activo   BOOLEAN NOT NULL DEFAULT true -- Estado del usuario
);


