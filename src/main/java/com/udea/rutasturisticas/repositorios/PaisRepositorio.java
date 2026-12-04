package com.udea.rutasturisticas.repositorios;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.udea.rutasturisticas.entidades.Pais;

@Repository
public interface PaisRepositorio extends JpaRepository<Pais, Integer> {
}