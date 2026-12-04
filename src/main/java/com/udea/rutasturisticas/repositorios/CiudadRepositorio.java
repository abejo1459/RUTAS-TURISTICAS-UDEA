package com.udea.rutasturisticas.repositorios;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.udea.rutasturisticas.entidades.Ciudad;

@Repository
public interface CiudadRepositorio extends JpaRepository<Ciudad, Integer> {
}