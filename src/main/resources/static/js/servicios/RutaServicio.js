app.service("RutaServicio", function ($http) {
    const URL_BASE = "http://localhost:8080/api";

    // --- CIUDADES Y TIPOS ---
    this.listarCiudades = function () {
        return $http.get(URL_BASE + "/ciudades/");
    };

    this.listarTipos = function () {
        return $http.get(URL_BASE + "/tipos/");
    };

    // --- RUTAS ---
    this.listarRutasPorCiudad = function (idCiudad) {
        return $http.get(URL_BASE + "/rutas/ciudad/" + idCiudad);
    };

    this.crearRuta = function (ruta) {
        return $http.post(URL_BASE + "/rutas/", ruta);
    };

    this.actualizarRuta = function (ruta) {
        return $http.put(URL_BASE + "/rutas/", ruta);
    };

    this.eliminarRuta = function (idRuta) {
        return $http.delete(URL_BASE + "/rutas/" + idRuta);
    };

    // --- PARADAS ---
    this.listarParadasPorRuta = function (idRuta) {
        return $http.get(URL_BASE + "/paradas/ruta/" + idRuta);
    };

    this.crearParada = function (parada) {
        return $http.post(URL_BASE + "/paradas/", parada);
    };

    this.actualizarParada = function (parada) {
        return $http.put(URL_BASE + "/paradas/", parada);
    };

    this.eliminarParada = function (idParada) {
        return $http.delete(URL_BASE + "/paradas/" + idParada);
    };
});