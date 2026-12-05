package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.model.MuseumArtifact;

public interface ArtifactRepository extends JpaRepository<MuseumArtifact, Long> {

}