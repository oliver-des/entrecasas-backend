//pagefile.sysTipos de usuario de la plataforma
CREATE TABLE roles (
  id     SERIAL PRIMARY KEY,      -- número automático
  nombre TEXT NOT NULL UNIQUE     -- admin, moderador o user
);

//Roles iniciales
INSERT INTO roles (nombre) VALUES ('admin'), ('moderador'), ('user');

//Personas registradas
CREATE TABLE usuarios (
  id            SERIAL PRIMARY KEY, //número automático
  role_id       INT  NOT NULL REFERENCES roles(id), //que role tiene 
  email         TEXT NOT NULL UNIQUE, //para el login, email unico
  password_hash TEXT NOT NULL, 
  creado_en     TIMESTAMPTZ NOT NULL DEFAULT now() //fecha y hora con zona horaria de registro 
);

