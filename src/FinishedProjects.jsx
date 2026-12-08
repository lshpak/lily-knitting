import { useState } from 'react'
import ProjectDetail from './ProjectDetail'

export default function FinishedProjects({ finished, setFinished, bankPatterns = [], onAddPattern, onUpdatePattern, onLogSession }) {
  const [activeId, setActiveId] = useState(null)

  const activeProject = finished.find(p => p.id === activeId)

  function updateProject(id, updates) {
    setFinished(finished.map(p => p.id === id ? { ...p, ...updates } : p))
  }

  function deleteProject(id) {
    if (confirm('Delete this finished project?')) {
      setFinished(finished.filter(p => p.id !== id))
      if (activeId === id) setActiveId(null)
    }
  }

  const completedProjects = finished.filter(p => !p.abandonedAt)
  const abandonedProjects = finished.filter(p => p.abandonedAt)

  if (activeProject) {
    return (
      <ProjectDetail
        project={activeProject}
        bankPatterns={bankPatterns}
        onUpdate={(updates) => updateProject(activeId, updates)}
        onDelete={() => deleteProject(activeId)}
        onBack={() => setActiveId(null)}
        onAddPattern={onAddPattern}
        onUpdatePattern={onUpdatePattern}
        onLogSession={onLogSession ? (seconds, date) => onLogSession(activeId, seconds, date) : undefined}
      />
    )
  }

  return (
    <div className="section-list">
      {finished.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon-text">✓</div>
          <p>No finished projects</p>
          <p className="subtle">Mark a WIP as finished and it will show up here</p>
        </div>
      )}

      {completedProjects.length > 0 && (
        <>
          {abandonedProjects.length > 0 && (
            <label className="section-label">Completed</label>
          )}
          <div className="items">
            {completedProjects.map(project => (
              <div key={project.id} className="item-card" onClick={() => setActiveId(project.id)}>
                <div className="item-card-info">
                  <h3>{project.name}</h3>
                  <span className="item-card-meta">
                    {project.finishedAt ? `Finished ${new Date(project.finishedAt).toLocaleDateString()}` : ''}
                  </span>
                </div>
                <button
                  className="btn btn-ghost btn-sm delete-btn"
                  onClick={(e) => { e.stopPropagation(); deleteProject(project.id) }}
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {abandonedProjects.length > 0 && (
        <>
          <label className="section-label abandoned-label">Abandoned</label>
          <div className="items">
            {abandonedProjects.map(project => (
              <div key={project.id} className="item-card item-card-abandoned" onClick={() => setActiveId(project.id)}>
                <div className="item-card-info">
                  <h3>{project.name}</h3>
                  <span className="item-card-meta">
                    Abandoned {new Date(project.abandonedAt).toLocaleDateString()}
                  </span>
                </div>
                <button
                  className="btn btn-ghost btn-sm delete-btn"
                  onClick={(e) => { e.stopPropagation(); deleteProject(project.id) }}
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
