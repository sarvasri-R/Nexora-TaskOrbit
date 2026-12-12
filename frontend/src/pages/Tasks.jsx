
import React from 'react';

function Tasks({ tasks, setTasks, search }) {
  const [task, setTask] = React.useState('');
  const [priority, setPriority] = React.useState('Medium');
  const [dueDate, setDueDate] = React.useState('');
  const [editIndex, setEditIndex] = React.useState(null);

  // Filter and Sort States
  const [filter, setFilter] = React.useState('All');
  const [sortOrder, setSortOrder] = React.useState('Newest');

  // Add or Update Task
  const addTask = () => {
    if (!task.trim()) {
      alert('Please enter a task!');
      return;
    }

    const newTask = {
      task: task.trim(),
      priority,
      dueDate,
      completed: false
    };

    if (editIndex !== null) {
      const updatedTasks = [...tasks];

      updatedTasks[editIndex] = {
        ...updatedTasks[editIndex],
        ...newTask
      };

      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      setTasks([...tasks, newTask]);
    }

    setTask('');
    setPriority('Medium');
    setDueDate('');
  };

  // Delete Task
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));

    if (editIndex === index) {
      setEditIndex(null);
      setTask('');
      setPriority('Medium');
      setDueDate('');
    }
  };

  // Edit Task
  const editTask = (index) => {
    setTask(tasks[index].task);
    setPriority(tasks[index].priority);
    setDueDate(tasks[index].dueDate);
    setEditIndex(index);
  };

  // Complete Task
  const toggleTask = (index) => {
    setTasks(tasks.map((item, i) =>
      i === index
        ? { ...item, completed: !item.completed }
        : item
    ));
  };

  // Get Due Date Status
  const getDueStatus = (item) => {
    if (item.completed) return 'Completed';
    if (!item.dueDate) return 'Pending';

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const due = new Date(item.dueDate + 'T00:00:00');

    if (due < today) return 'Overdue';
    if (due.getTime() === today.getTime()) return 'Due Today';

    return 'Upcoming';
  };

  // Search, Filter and Sort
  const filteredTasks = tasks
    .map((item, index) => ({ ...item, originalIndex: index }))
    .filter((item) =>
      item.task.toLowerCase().includes((search || '').toLowerCase())
    )
    .filter((item) => {
      if (filter === 'All') return true;
      if (filter === 'Completed') return item.completed;
      if (filter === 'Pending') return !item.completed;

      return item.priority === filter;
    })
    .sort((a, b) => {
      if (sortOrder === 'Newest') {
        return b.originalIndex - a.originalIndex;
      }
      return a.originalIndex - b.originalIndex;
    });

  return (
    <div className="tasks-page">

      <h2>Task Management</h2>
      <p>Organize your daily activities.</p>

      <div className="task-form">

        <input
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="High">High Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="Low">Low Priority</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button onClick={addTask}>
          {editIndex !== null ? 'Update Task' : 'Add Task'}
        </button>

      </div>

      {/* Filter and Sort */}
      <div className="task-filters">

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Tasks</option>
          <option value="High">High Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="Low">Low Priority</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="Newest">Newest First</option>
          <option value="Oldest">Oldest First</option>
        </select>

      </div>

      <div className="task-list">

        {filteredTasks.length === 0 ? (
          <p className="no-tasks">
            No matching tasks found!
          </p>
        ) : (

          filteredTasks.map((item) => {
            const index = item.originalIndex;
            const status = getDueStatus(item);

            return (
              <div className="task-card" key={index}>

                <h3>{item.task}</h3>

                <p>Priority: {item.priority}</p>

                <p>Due Date: {item.dueDate || 'Not set'}</p>

                <p className={`task-status ${status.toLowerCase().replace(' ', '-')}`}>
                  Status: {status}
                </p>

                <button onClick={() => toggleTask(index)}>
                  {item.completed ? 'Undo' : 'Complete'}
                </button>

                <button onClick={() => editTask(index)}>
                  Edit
                </button>

                <button onClick={() => deleteTask(index)}>
                  Delete
                </button>

              </div>
            );
          })

        )}

      </div>
    </div>
  );
}

export default Tasks;
