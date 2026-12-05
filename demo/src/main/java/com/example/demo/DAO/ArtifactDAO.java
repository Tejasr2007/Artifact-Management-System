package com.example.demo.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.demo.Repository.ArtifactRepository;
import com.example.demo.model.MuseumArtifact;

@Component
public class ArtifactDAO {

    private final ArtifactRepository repository;

    public ArtifactDAO(ArtifactRepository repository) {
        this.repository = repository;
    }

    // Insert artifact
    public MuseumArtifact saveArtifact(MuseumArtifact artifact) {
        return repository.save(artifact);
    }

    // Get all artifacts
    public List<MuseumArtifact> getAllArtifacts() {
        return repository.findAll();
    }

    // Get artifact by ID
    public MuseumArtifact getArtifactById(Long id) {
        return repository.findById(id).orElseThrow();
    }

    // Delete artifact
    public void deleteArtifact(Long id) {
        repository.deleteById(id);
    }

    // Update artifact
    public MuseumArtifact updateArtifact(Long id, MuseumArtifact artifact) {

        MuseumArtifact oldData = repository.findById(id).orElseThrow();

        oldData.setArtifactName(artifact.getArtifactName());
        oldData.setArtifactCode(artifact.getArtifactCode());
        oldData.setHistoricalPeriod(artifact.getHistoricalPeriod());
        oldData.setOriginCountry(artifact.getOriginCountry());
        oldData.setArtifactCategory(artifact.getArtifactCategory());
        oldData.setAcquisitionDate(artifact.getAcquisitionDate());
        oldData.setEstimatedValue(artifact.getEstimatedValue());

        return repository.save(oldData);
    }
}