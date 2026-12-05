package com.example.demo.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.ArtifactDAO;
import com.example.demo.model.MuseumArtifact;

@Service
public class ArtifactService {

    private final ArtifactDAO dao;

    public ArtifactService(ArtifactDAO dao) {
        this.dao = dao;
    }

    public MuseumArtifact addArtifact(MuseumArtifact artifact) {
        return dao.saveArtifact(artifact);
    }

    public List<MuseumArtifact> getAllArtifacts() {
        return dao.getAllArtifacts();
    }

    public MuseumArtifact getArtifactById(Long id) {
        return dao.getArtifactById(id);
    }

    public void deleteArtifact(Long id) {
        dao.deleteArtifact(id);
    }

    public MuseumArtifact updateArtifact(Long id, MuseumArtifact artifact) {
        return dao.updateArtifact(id, artifact);
    }
}