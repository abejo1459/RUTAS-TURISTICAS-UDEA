package com.udea.rutasturisticas.controladores;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.udea.rutasturisticas.entidades.Parada;
import com.udea.rutasturisticas.repositorios.ParadaRepositorio;

@RestController
@RequestMapping("/api/paradas")
@CrossOrigin(origins = "*")
public class ParadaControlador {

    @Autowired
    private ParadaRepositorio repositorio;

    @GetMapping("/")
    public List<Parada> listar() {
        return repositorio.findAll();
    }

    @GetMapping("/{id}")
    public Parada obtener(@PathVariable Integer id) {
        return repositorio.findById(id).orElse(null);
    }

    @GetMapping("/ruta/{idRuta}")
    public List<Parada> listarPorRuta(@PathVariable Integer idRuta) {
        return repositorio.findByRutaIdOrderByOrdenAsc(idRuta);
    }

    @PostMapping("/")
    public Parada crear(@RequestBody Parada parada) {
        return repositorio.save(parada);
    }

    @PutMapping("/")
    public Parada actualizar(@RequestBody Parada parada) {
        return repositorio.save(parada);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Integer id) {
        repositorio.deleteById(id);
    }
}