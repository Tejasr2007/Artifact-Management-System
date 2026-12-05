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

import com.example.demo.Service.EventService;
import com.example.demo.model.EventEntity;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/events")
public class EventController {

    public final EventService service;

    public EventController(EventService service) {
        this.service = service;
    }

    // Add event
    @PostMapping
    public EventEntity addEvent(@RequestBody EventEntity event) {
        return service.addEvent(event);
    }

    // Get all events
    @GetMapping
    public List<EventEntity> getEvents() {
        return service.getAllEvents();
    }

    // Get event by ID
    @GetMapping("/{id}")
    public EventEntity getById(@PathVariable Long id) {
        return service.getEventById(id);
    }

    // Update event
    @PutMapping("/{id}")
    public EventEntity updateEvent(@PathVariable Long id,
                                   @RequestBody EventEntity event) {
        return service.updateEvent(id, event);
    }

    // Delete event
    @DeleteMapping("/{id}")
    public String deleteEvent(@PathVariable Long id) {
        try {
            service.deleteEvent(id);
            return "Event Deleted Successfully";
        } catch (Exception e) {
            return "Error";
        }
    }
}