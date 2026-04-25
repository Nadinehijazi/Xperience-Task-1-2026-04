package com.xperience.hero.service;

import com.xperience.hero.domain.Event;
import com.xperience.hero.domain.EventStatus;
import com.xperience.hero.domain.ResponseStatus;
import com.xperience.hero.repository.EventRepository;
import java.time.LocalDateTime;
import java.util.NoSuchElementException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class EventService {

    private final EventRepository eventRepository;

    @Transactional
    public Event createEvent(
        String title,
        String description,
        LocalDateTime startDateTime,
        String location,
        Integer maxCapacity,
        String hostIdentifier
    ) {
        Event event = new Event();
        event.setTitle(title);
        event.setDescription(description);
        event.setStartDateTime(startDateTime);
        event.setLocation(location);
        event.setMaxCapacity(maxCapacity);
        event.setHostIdentifier(hostIdentifier);
        event.setEventStatus(EventStatus.ACTIVE);
        event.setResponseStatus(ResponseStatus.OPEN);
        return eventRepository.save(event);
    }

    @Transactional
    public Event closeEventToResponses(Long eventId, String hostIdentifier) {
        Event event = getEventOrThrow(eventId);
        assertHostOwnership(event, hostIdentifier);
        event.setResponseStatus(ResponseStatus.CLOSED);
        return eventRepository.save(event);
    }

    @Transactional
    public Event cancelEvent(Long eventId, String hostIdentifier) {
        Event event = getEventOrThrow(eventId);
        assertHostOwnership(event, hostIdentifier);
        event.setEventStatus(EventStatus.CANCELED);
        return eventRepository.save(event);
    }

    @Transactional(readOnly = true)
    public Event getEventById(Long eventId) {
        return getEventOrThrow(eventId);
    }

    private Event getEventOrThrow(Long eventId) {
        return eventRepository.findById(eventId)
            .orElseThrow(() -> new NoSuchElementException("Event not found: " + eventId));
    }

    private void assertHostOwnership(Event event, String hostIdentifier) {
        if (!event.getHostIdentifier().equals(hostIdentifier)) {
            throw new IllegalStateException("Only the host may modify this event.");
        }
    }
}
