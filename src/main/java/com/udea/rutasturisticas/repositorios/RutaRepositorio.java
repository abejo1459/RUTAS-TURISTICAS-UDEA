package com.udea.rutasturisticas.repositorios;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.udea.rutasturisticas.entidades.Ruta;

@Repository
public interface RutaRepositorio extends JpaRepository<Ruta, Integer> {
    
    List<Ruta> findByCiudadId(Integer idCiudad);
    
}
