import { useState, type FormEvent } from 'react'
import type { CreateEventRequest } from '../types'

type EventFormProps = {
  loading: boolean
  onSubmit: (request: CreateEventRequest) => Promise<void> | void
}

export function EventForm({ loading, onSubmit }: EventFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [startDateTime, setStartDateTime] = useState('')
  const [location, setLocation] = useState('')
  const [maxCapacity, setMaxCapacity] = useState('')
  const [hostIdentifier, setHostIdentifier] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    await onSubmit({
      title,
      description,
      startDateTime,
      location,
      maxCapacity: maxCapacity ? Number(maxCapacity) : undefined,
      hostIdentifier,
    })
  }

  return (
    <section className="panel">
      <h2>Create Event</h2>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-row">
          <label className="field-label" htmlFor="hostIdentifier">
            Host Identifier
          </label>
          <input
            id="hostIdentifier"
            className="field-input"
            value={hostIdentifier}
            onChange={(event) => setHostIdentifier(event.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <label className="field-label" htmlFor="title">
            Title
          </label>
          <input
            id="title"
            className="field-input"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <label className="field-label" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            className="field-textarea"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
          />
        </div>

        <div className="form-row-inline">
          <div className="form-row">
            <label className="field-label" htmlFor="startDateTime">
              Start Date/Time
            </label>
            <input
              id="startDateTime"
              className="field-input"
              type="datetime-local"
              value={startDateTime}
              onChange={(event) => setStartDateTime(event.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <label className="field-label" htmlFor="maxCapacity">
              Max Capacity
            </label>
            <input
              id="maxCapacity"
              className="field-input"
              type="number"
              min="1"
              value={maxCapacity}
              onChange={(event) => setMaxCapacity(event.target.value)}
            />
          </div>
        </div>

        <div className="form-row">
          <label className="field-label" htmlFor="location">
            Location
          </label>
          <input
            id="location"
            className="field-input"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            required
          />
        </div>

        <div className="action-row">
          <button className="button-primary" type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Event'}
          </button>
        </div>
      </form>
    </section>
  )
}
