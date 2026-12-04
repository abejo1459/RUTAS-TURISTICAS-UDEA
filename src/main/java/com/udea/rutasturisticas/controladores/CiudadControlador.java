package com.udea.rutasturisticas.controladores;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.udea.rutasturisticas.entidades.Ciudad;
import com.udea.rutasturisticas.repositorios.CiudadRepositorio;

@RestController
@RequestMapping("/api/ciudades")
@CrossOrigin(origins = "*")
public class CiudadControlador {

    @Autowired
    private CiudadRepositorio repositorio;

    @GetMapping("/")
    public List<Ciudad> listar() {
        return repositorio.findAll();
    }

    @GetMapping("/{id}")
    public Ciudad obtener(@PathVariable Integer id) {
        return repositorio.findById(id).orElse(null);
    }

    @PostMapping("/")
    public Ciudad crear(@RequestBody Ciudad ciudad) {
        return repositorio.save(ciudad);
    }

    @PutMapping("/")
    public Ciudad actualizar(@RequestBody Ciudad ciudad) {
        return repositorio.save(ciudad);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Integer id) {
        repositorio.deleteById(id);
    }
}
