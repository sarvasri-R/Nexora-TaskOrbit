
function Progress({ tasks = [] }) {
  const total = tasks.length;

  const completed = tasks.filter(
    task => task.completed
  ).length;

  const pending = total - completed;

  const percentage = total > 0
    ? Math.round((completed / total) * 100)
    : 0;

  // Overdue Tasks
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const overdue = tasks.filter(task => {
    if (task.completed || !task.dueDate) return false;

    return new Date(task.dueDate + 'T00:00:00') < today;
  }).length;

  // Priority Statistics
  const high = tasks.filter(
    task => task.priority === 'High'
  ).length;

  const medium = tasks.filter(
    task => task.priority === 'Medium'
  ).length;

  const low = tasks.filter(
    task => task.priority === 'Low'
  ).length;

  // Completion by Priority
  const highCompleted = tasks.filter(
    task => task.priority === 'High' && task.completed
  ).length;

  const mediumCompleted = tasks.filter(
    task => task.priority === 'Medium' && task.completed
  ).length;

  const lowCompleted = tasks.filter(
    task => task.priority === 'Low' && task.completed
  ).length;

  return (
    <div className="progress-page">

      <h2>My Progress</h2>
      <p>Track your productivity and achievements.</p>

      {/* Overall Completion */}
      <div className="progress-card">
        <h3>Overall Completion</h3>
        <h1>{percentage}%</h1>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>

        <p>{completed} out of {total} tasks completed</p>
      </div>

      {/* Progress Statistics */}
      <div className="progress-stats">

        <div className="stat-card">
          <h3>Total Tasks</h3>
          <h2>{total}</h2>
        </div>

        <div className="stat-card">
          <h3>Completed</h3>
          <h2>{completed}</h2>
        </div>

        <div className="stat-card">
          <h3>Pending</h3>
          <h2>{pending}</h2>
        </div>

        <div className="stat-card">
          <h3>Overdue</h3>
          <h2>{overdue}</h2>
        </div>

      </div>

      {/* Priority Overview */}
      <div className="priority-progress">

        <h2>Priority Overview</h2>

        <div className="priority-progress-item">
          <div className="priority-heading">
            <span>High Priority</span>
            <strong>{highCompleted}/{high}</strong>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill high-fill"
              style={{
                width: `${high > 0 ? (highCompleted / high) * 100 : 0}%`
              }}
            ></div>
          </div>
        </div>

        <div className="priority-progress-item">
          <div className="priority-heading">
            <span>Medium Priority</span>
            <strong>{mediumCompleted}/{medium}</strong>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill medium-fill"
              style={{
                width: `${medium > 0 ? (mediumCompleted / medium) * 100 : 0}%`
              }}
            ></div>
          </div>
        </div>

        <div className="priority-progress-item">
          <div className="priority-heading">
            <span>Low Priority</span>
            <strong>{lowCompleted}/{low}</strong>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill low-fill"
              style={{
                width: `${low > 0 ? (lowCompleted / low) * 100 : 0}%`
              }}
            ></div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Progress;
