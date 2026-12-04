app.controller("RutaControlador", function ($scope, RutaServicio) {

    // Listas principales
    $scope.ciudades = [];
    $scope.tipos = [];
    $scope.rutas = [];
    $scope.paradas = [];

    // Elementos seleccionados
    $scope.ciudadSeleccionada = null;
    $scope.rutaSeleccionada = null;

    // Modelos para los formularios (Agregar / Editar)
    $scope.rutaForm = {};
    $scope.paradaForm = {};
    $scope.editandoRuta = false;
    $scope.editandoParada = false;

    // Variables del Mapa Leaflet
    var mapa = null;
    var capaMarcadores = null;

    // 1. Inicializar datos al cargar la página
    function iniciar() {
        RutaServicio.listarCiudades().then(function (resp) {
            $scope.ciudades = resp.data;
        });

        RutaServicio.listarTipos().then(function (resp) {
            $scope.tipos = resp.data;
        });

        iniciarMapa();
    }

    // 2. Configurar Mapa Leaflet
    function iniciarMapa() {
        mapa = L.map("mapa").setView([4.5709, -74.2973], 3);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "&copy; OpenStreetMap contributors"
        }).addTo(mapa);
        capaMarcadores = L.layerGroup().addTo(mapa);
    }

    function actualizarMapa() {
        if (!mapa) return;
        capaMarcadores.clearLayers();

        // Si hay paradas en la ruta seleccionada, dibujar marcadores y línea
        if ($scope.paradas.length > 0) {
            var coordenadas = [];

            $scope.paradas.forEach(function (p) {
                var punto = [p.latitud, p.longitud];
                coordenadas.push(punto);

                L.marker(punto)
                    .bindPopup("<b>" + p.orden + ". " + p.nombre + "</b><br>" + (p.descripcion || ""))
                    .addTo(capaMarcadores);
            });

            var linea = L.polyline(coordenadas, { color: "blue", weight: 4 }).addTo(capaMarcadores);
            mapa.fitBounds(linea.getBounds(), { padding: [30, 30] });
        } else if ($scope.ciudadSeleccionada) {
            // Si no hay paradas, centrar en la ciudad
            mapa.setView([$scope.ciudadSeleccionada.latitud, $scope.ciudadSeleccionada.longitud], 13);
        }
    }

    // 3. Seleccionar Ciudad -> Cargar Rutas
    $scope.seleccionarCiudad = function (ciudad) {
        $scope.ciudadSeleccionada = ciudad;
        $scope.rutaSeleccionada = null;
        $scope.paradas = [];
        $scope.cancelarEdicionRuta();
        cargarRutas();
        actualizarMapa();
    };

    function cargarRutas() {
        if (!$scope.ciudadSeleccionada) return;
        RutaServicio.listarRutasPorCiudad($scope.ciudadSeleccionada.id).then(function (resp) {
            $scope.rutas = resp.data;
        });
    }

    // 4. CRUD de Rutas
    $scope.guardarRuta = function () {
        if (!$scope.ciudadSeleccionada) return;

        var rutaEnviar = new Ruta(
            $scope.rutaForm.id || null,
            $scope.rutaForm.nombre,
            $scope.rutaForm.tipo,
            $scope.ciudadSeleccionada,
            $scope.rutaForm.descripcion
        );

        if ($scope.editandoRuta) {
            RutaServicio.actualizarRuta(rutaEnviar).then(function () {
                cargarRutas();
                $scope.cancelarEdicionRuta();
            });
        } else {
            RutaServicio.crearRuta(rutaEnviar).then(function () {
                cargarRutas();
                $scope.cancelarEdicionRuta();
            });
        }
    };

    $scope.prepararEditarRuta = function (ruta) {
        $scope.editandoRuta = true;
        // Buscar el objeto tipo exacto de la lista para que el <select> lo marque bien
        var tipoEncontrado = $scope.tipos.find(function (t) { return t.id === ruta.tipo.id; });
        $scope.rutaForm = {
            id: ruta.id,
            nombre: ruta.nombre,
            tipo: tipoEncontrado,
            descripcion: ruta.descripcion
        };
    };

    $scope.cancelarEdicionRuta = function () {
        $scope.editandoRuta = false;
        $scope.rutaForm = {};
    };

    $scope.eliminarRuta = function (idRuta) {
        if (confirm("¿Seguro que deseas eliminar esta ruta?")) {
            RutaServicio.eliminarRuta(idRuta).then(function () {
                if ($scope.rutaSeleccionada && $scope.rutaSeleccionada.id === idRuta) {
                    $scope.rutaSeleccionada = null;
                    $scope.paradas = [];
                }
                cargarRutas();
            });
        }
    };

    // 5. Seleccionar Ruta -> Cargar Paradas
    $scope.seleccionarRuta = function (ruta) {
        $scope.rutaSeleccionada = ruta;
        $scope.cancelarEdicionParada();
        cargarParadas();
    };

    function cargarParadas() {
        if (!$scope.rutaSeleccionada) return;
        RutaServicio.listarParadasPorRuta($scope.rutaSeleccionada.id).then(function (resp) {
            $scope.paradas = resp.data;
            actualizarMapa();
        });
    }

    // 6. CRUD de Paradas
    $scope.guardarParada = function () {
        if (!$scope.rutaSeleccionada) return;

        // Si no escribe orden al crear, asigna el siguiente número automáticamente
        var ordenAsignado = $scope.paradaForm.orden ? parseInt($scope.paradaForm.orden) : ($scope.paradas.length + 1);

        var paradaEnviar = new Parada(
            $scope.paradaForm.id || null,
            $scope.paradaForm.nombre,
            ordenAsignado,
            $scope.rutaSeleccionada,
            parseFloat($scope.paradaForm.longitud),
            parseFloat($scope.paradaForm.latitud),
            parseInt($scope.paradaForm.tiempo),
            $scope.paradaForm.descripcion
        );

        if ($scope.editandoParada) {
            RutaServicio.actualizarParada(paradaEnviar).then(function () {
                cargarParadas();
                $scope.cancelarEdicionParada();
            });
        } else {
            RutaServicio.crearParada(paradaEnviar).then(function () {
                cargarParadas();
                $scope.cancelarEdicionParada();
            });
        }
    };

    $scope.prepararEditarParada = function (parada) {
        $scope.editandoParada = true;
        $scope.paradaForm = {
            id: parada.id,
            nombre: parada.nombre,
            orden: parada.orden,
            latitud: parada.latitud,
            longitud: parada.longitud,
            tiempo: parada.tiempo,
            descripcion: parada.descripcion
        };
    };

    $scope.cancelarEdicionParada = function () {
        $scope.editandoParada = false;
        $scope.paradaForm = {};
    };

    $scope.eliminarParada = function (idParada) {
        if (confirm("¿Seguro que deseas eliminar esta parada?")) {
            RutaServicio.eliminarParada(idParada).then(function () {
                cargarParadas();
            });
        }
    };

    // Ejecutar inicio
    iniciar();
});