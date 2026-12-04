package com.udea.rutasturisticas.repositorios;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.udea.rutasturisticas.entidades.Parada;

@Repository
public interface ParadaRepositorio extends JpaRepository<Parada, Integer> {
    
    List<Parada> findByRutaIdOrderByOrdenAsc(Integer idRuta);
    
}