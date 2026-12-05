package com.example.demo.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.demo.Repository.EventRepository;
import com.example.demo.model.EventEntity;

@Component
public class EventDAO {

    private final EventRepository repository;

    public EventDAO(EventRepository repository) {
        this.repository = repository;
    }

    public EventEntity saveEvent(EventEntity event) {
        return repository.save(event);
    }

    public List<EventEntity> getAllEvents() {
        return repository.findAll();
    }

    public EventEntity getEventById(Long id) {
        return repository.findById(id).orElseThrow();
    }

    public void deleteEvent(Long id) {
        repository.deleteById(id);
    }

    // Update event
    public EventEntity updateEvent(Long id, EventEntity event) {

        EventEntity oldData = repository.findById(id).orElseThrow();

        oldData.setEventName(event.getEventName());
        oldData.setEventType(event.getEventType());
        oldData.setVenue(event.getVenue());
        oldData.setOrganizerName(event.getOrganizerName());
        oldData.setEventDate(event.getEventDate());
        oldData.setRegistrationFee(event.getRegistrationFee());

        return repository.save(oldData);
    }
}