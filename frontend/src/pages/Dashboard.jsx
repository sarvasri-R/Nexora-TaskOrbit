
function Dashboard({ tasks }) {
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  // Overdue Tasks
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const overdueTasks = tasks.filter((task) => {
    if (task.completed || !task.dueDate) return false;

    return new Date(task.dueDate + 'T00:00:00') < today;
  }).length;

  // Priority Statistics
  const highTasks = tasks.filter(
    (task) => task.priority === 'High' && !task.completed
  ).length;

  const mediumTasks = tasks.filter(
    (task) => task.priority === 'Medium' && !task.completed
  ).length;

  const lowTasks = tasks.filter(
    (task) => task.priority === 'Low' && !task.completed
  ).length;

  const percentage = totalTasks > 0
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  const recentTasks = [...tasks].slice(-4).reverse();

  return (
    <div className="dashboard-page">

      <div className="dashboard-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Track your productivity and manage your daily goals.</p>
        </div>

        <span className="dashboard-date">
          {new Date().toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          })}
        </span>
      </div>

      {/* Dashboard Statistics */}
      <div className="dashboard-stats">

        <div className="stat-card">
          <span>Total Tasks</span>
          <h2>{totalTasks}</h2>
          <p>All your tasks</p>
        </div>

        <div className="stat-card">
          <span>Completed</span>
          <h2>{completedTasks}</h2>
          <p>Successfully finished</p>
        </div>

        <div className="stat-card">
          <span>Pending</span>
          <h2>{pendingTasks}</h2>
          <p>Tasks remaining</p>
        </div>

        <div className="stat-card">
          <span>Overdue</span>
          <h2>{overdueTasks}</h2>
          <p>Tasks past due date</p>
        </div>

        <div className="stat-card">
          <span>Productivity</span>
          <h2>{percentage}%</h2>
          <p>Overall completion</p>
        </div>

      </div>

      {/* Dashboard Content */}
      <div className="dashboard-content">

        <div className="dashboard-progress">
          <h2>Overall Progress</h2>
          <p>Your task completion status</p>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>

          <h3>{percentage}% Completed</h3>
        </div>

        {/* Priority Statistics */}
        <div className="priority-overview">
          <h2>Priority Overview</h2>

          <div className="priority-item">
            <span>High Priority</span>
            <strong>{highTasks}</strong>
          </div>

          <div className="priority-item">
            <span>Medium Priority</span>
            <strong>{mediumTasks}</strong>
          </div>

          <div className="priority-item">
            <span>Low Priority</span>
            <strong>{lowTasks}</strong>
          </div>
        </div>

        {/* Recent Tasks */}
        <div className="recent-tasks">
          <h2>Recent Tasks</h2>

          {recentTasks.length === 0 ? (
            <p>No tasks added yet. Start by adding a task!</p>
          ) : (
            recentTasks.map((item, index) => (
              <div className="recent-task-item" key={index}>
                <div>
                  <h4>{item.task}</h4>
                  <p>{item.priority} Priority</p>
                </div>

                <span className={
                  item.completed
                    ? 'completed-status'
                    : 'pending-status'
                }>
                  {item.completed ? 'Completed' : 'Pending'}
                </span>
              </div>
            ))
          )}
        </div>

      </div>

    </div>
  );
}

export default Dashboard;
