package com.udea.rutasturisticas.controladores;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.udea.rutasturisticas.entidades.Pais;
import com.udea.rutasturisticas.repositorios.PaisRepositorio;

@RestController
@RequestMapping("/api/paises")
@CrossOrigin(origins = "*")
public class PaisControlador {

    @Autowired
    private PaisRepositorio repositorio;

    @GetMapping("/")
    public List<Pais> listar() {
        return repositorio.findAll();
    }

    @GetMapping("/{id}")
    public Pais obtener(@PathVariable Integer id) {
        return repositorio.findById(id).orElse(null);
    }

    @PostMapping("/")
    public Pais crear(@RequestBody Pais pais) {
        return repositorio.save(pais);
    }

    @PutMapping("/")
    public Pais actualizar(@RequestBody Pais pais) {
        return repositorio.save(pais);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Integer id) {
        repositorio.deleteById(id);
    }
}
