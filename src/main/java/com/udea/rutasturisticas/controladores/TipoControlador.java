package com.udea.rutasturisticas.controladores;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.udea.rutasturisticas.entidades.Tipo;
import com.udea.rutasturisticas.repositorios.TipoRepositorio;

@RestController
@RequestMapping("/api/tipos")
@CrossOrigin(origins = "*")
public class TipoControlador {

    @Autowired
    private TipoRepositorio repositorio;

    @GetMapping("/")
    public List<Tipo> listar() {
        return repositorio.findAll();
    }

    @GetMapping("/{id}")
    public Tipo obtener(@PathVariable Integer id) {
        return repositorio.findById(id).orElse(null);
    }

    @PostMapping("/")
    public Tipo crear(@RequestBody Tipo tipo) {
        return repositorio.save(tipo);
    }

    @PutMapping("/")
    public Tipo actualizar(@RequestBody Tipo tipo) {
        return repositorio.save(tipo);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Integer id) {
        repositorio.deleteById(id);
    }
}
