package com.udea.rutasturisticas.controladores;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.udea.rutasturisticas.entidades.Ruta;
import com.udea.rutasturisticas.repositorios.RutaRepositorio;

@RestController
@RequestMapping("/api/rutas")
@CrossOrigin(origins = "*")
public class RutaControlador {

    @Autowired
    private RutaRepositorio repositorio;

    @GetMapping("/")
    public List<Ruta> listar() {
        return repositorio.findAll();
    }

    @GetMapping("/{id}")
    public Ruta obtener(@PathVariable Integer id) {
        return repositorio.findById(id).orElse(null);
    }

    @GetMapping("/ciudad/{idCiudad}")
    public List<Ruta> listarPorCiudad(@PathVariable Integer idCiudad) {
        return repositorio.findByCiudadId(idCiudad);
    }

    @PostMapping("/")
    public Ruta crear(@RequestBody Ruta ruta) {
        return repositorio.save(ruta);
    }

    @PutMapping("/")
    public Ruta actualizar(@RequestBody Ruta ruta) {
        return repositorio.save(ruta);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Integer id) {
        repositorio.deleteById(id);
    }
}