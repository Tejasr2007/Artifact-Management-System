package com.example.demo.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Service.ArtifactService;
import com.example.demo.model.MuseumArtifact;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/artifacts")
public class ArtifactController {

    public final ArtifactService service;

    public ArtifactController(ArtifactService service) {
        this.service = service;
    }

    // Add artifact
    @PostMapping
    public MuseumArtifact addArtifact(@RequestBody MuseumArtifact artifact) {
        return service.addArtifact(artifact);
    }

    // Get all artifacts
    @GetMapping
    public List<MuseumArtifact> getArtifacts() {
        return service.getAllArtifacts();
    }

    // Get artifact by ID
    @GetMapping("/{id}")
    public MuseumArtifact getById(@PathVariable Long id) {
        return service.getArtifactById(id);
    }

    // Update artifact
    @PutMapping("/{id}")
    public MuseumArtifact updateArtifact(@PathVariable Long id,
                                         @RequestBody MuseumArtifact artifact) {
        return service.updateArtifact(id, artifact);
    }

    // Delete artifact
    @DeleteMapping("/{id}")
    public String deleteArtifact(@PathVariable Long id) {
        try {
            service.deleteArtifact(id);
            return "Artifact Deleted Successfully";

        } catch (Exception e) {
            return "Error";
        }
    }
}