-- 1. Crear tablas
CREATE TABLE pais (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    codigo_alfa2 VARCHAR(2) NOT NULL
);

CREATE TABLE tipo (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE ciudad (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    id_pais INT NOT NULL,
    longitud DOUBLE PRECISION NOT NULL,
    latitud DOUBLE PRECISION NOT NULL,
    CONSTRAINT fk_ciudad_pais FOREIGN KEY (id_pais) REFERENCES pais(id)
);

CREATE TABLE ruta (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    id_tipo INT NOT NULL,
    id_ciudad INT NOT NULL,
    descripcion TEXT,
    CONSTRAINT fk_ruta_tipo FOREIGN KEY (id_tipo) REFERENCES tipo(id),
    CONSTRAINT fk_ruta_ciudad FOREIGN KEY (id_ciudad) REFERENCES ciudad(id)
);

CREATE TABLE parada (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    orden INT NOT NULL,
    id_ruta INT NOT NULL,
    longitud DOUBLE PRECISION NOT NULL,
    latitud DOUBLE PRECISION NOT NULL,
    tiempo INT NOT NULL,
    descripcion TEXT,
    CONSTRAINT fk_parada_ruta FOREIGN KEY (id_ruta) REFERENCES ruta(id)
);

-- 2. Insertar datos de prueba
INSERT INTO pais (nombre, codigo_alfa2) VALUES 
('Colombia', 'CO'),
('Francia', 'FR'),
('España', 'ES'),
('México', 'MX'),
('Japón', 'JP');

INSERT INTO tipo (nombre) VALUES 
('A pie'),
('Fluvial'),
('Autobús Turístico'),
('Bicicleta');

INSERT INTO ciudad (nombre, id_pais, latitud, longitud) VALUES 
('Medellín', 1, 6.2442, -75.5812),
('Bogotá', 1, 4.7110, -74.0721),
('París', 2, 48.8566, 2.3522),
('Barcelona', 3, 41.3851, 2.1734),
('Madrid', 3, 40.4168, -3.7038);

-- Ruta de ejemplo en París (id_ciudad = 3, id_tipo = 2 Fluvial)
INSERT INTO ruta (nombre, id_tipo, id_ciudad, descripcion) VALUES 
('Crucero Histórico por el Sena', 2, 3, 'Recorrido panorámico por los monumentos principales a orillas del río Sena'),
('Tour Graffiti Comuna 13', 1, 1, 'Recorrido cultural y artístico por las escaleras eléctricas y murales de la Comuna 13');

-- Paradas de ejemplo para la ruta 1 (Crucero por el Sena)
INSERT INTO parada (nombre, orden, id_ruta, latitud, longitud, tiempo, descripcion) VALUES 
('Embarcadero Torre Eiffel', 1, 1, 48.8592, 2.2931, 15, 'Punto de inicio a los pies de la Torre Eiffel'),
('Muelle del Museo de Orsay', 2, 1, 48.8606, 2.3265, 20, 'Avistamiento de la antigua estación ferroviaria'),
('Isla de la Cité - Notre Dame', 3, 1, 48.8530, 2.3499, 25, 'Parada junto a la emblemática catedral gótica');