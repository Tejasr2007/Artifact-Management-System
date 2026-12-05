package com.example.demo.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.EventDAO;
import com.example.demo.model.EventEntity;

@Service
public class EventService {

    private final EventDAO dao;

    public EventService(EventDAO dao) {
        this.dao = dao;
    }

    public EventEntity addEvent(EventEntity event) {
        return dao.saveEvent(event);
    }

    public List<EventEntity> getAllEvents() {
        return dao.getAllEvents();
    }

    public EventEntity getEventById(Long id) {
        return dao.getEventById(id);
    }

    public void deleteEvent(Long id) {
        dao.deleteEvent(id);
    }

    public EventEntity updateEvent(Long id, EventEntity event) {
        return dao.updateEvent(id, event);
    }
}