package com.udea.rutasturisticas.repositorios;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.udea.rutasturisticas.entidades.Tipo;

@Repository
public interface TipoRepositorio extends JpaRepository<Tipo, Integer> {
}