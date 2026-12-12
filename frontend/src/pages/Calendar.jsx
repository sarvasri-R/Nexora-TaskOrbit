
import React from 'react';

function Calendar({ tasks = [] }) {
  const [month, setMonth] = React.useState(new Date());
  const [selectedDate, setSelectedDate] = React.useState(
    new Date().toISOString().slice(0, 10)
  );

  const year = month.getFullYear();
  const currentMonth = month.getMonth();

  const days = new Date(year, currentMonth + 1, 0).getDate();
  const firstDay = new Date(year, currentMonth, 1).getDay();

  const monthName = month.toLocaleString('default', {
    month: 'long'
  });

  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0')
  ].join('-');

  function changeMonth(value) {
    setMonth(new Date(year, currentMonth + value, 1));
  }

  function getTasks(date) {
    const formattedDate =
      `${year}-${String(currentMonth + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;

    return tasks.filter(task => task.dueDate === formattedDate);
  }

  const selectedTasks = tasks.filter(
    task => task.dueDate === selectedDate
  );

  return (
    <div className="content">

      <h1>Task Calendar</h1>
      <p>View and manage your tasks by date.</p>

      {/* Calendar Header */}
      <div className="calendar-header">

        <button onClick={() => changeMonth(-1)}>
          Previous
        </button>

        <h2>{monthName} {year}</h2>

        <button onClick={() => changeMonth(1)}>
          Next
        </button>

      </div>

      {/* Calendar Grid */}
      <div className="calendar-grid">

        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div className="calendar-day" key={day}>
            {day}
          </div>
        ))}

        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`}></div>
        ))}

        {Array.from({ length: days }, (_, i) => i + 1).map(date => {

          const formattedDate =
            `${year}-${String(currentMonth + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;

          const dateTasks = getTasks(date);

          return (
            <div
              className={`calendar-date
                ${formattedDate === todayString ? 'today-date' : ''}
                ${formattedDate === selectedDate ? 'selected-date' : ''}
              `}
              key={date}
              onClick={() => setSelectedDate(formattedDate)}
            >

              <strong>{date}</strong>

              {dateTasks.length > 0 && (
                <span className="calendar-task-count">
                  {dateTasks.length} Tasks
                </span>
              )}

              {dateTasks.slice(0, 2).map((task, index) => (
                <div
                  className={`calendar-task ${task.completed ? 'calendar-completed' : 'calendar-pending'}`}
                  key={index}
                >
                  {task.task}
                </div>
              ))}

              {dateTasks.length > 2 && (
                <small>+{dateTasks.length - 2} more</small>
              )}

            </div>
          );
        })}

      </div>

      {/* Selected Date Tasks */}
      <div className="selected-date-tasks">

        <h2>Tasks on {selectedDate}</h2>

        {selectedTasks.length === 0 ? (
          <p>No tasks scheduled for this date.</p>
        ) : (

          selectedTasks.map((task, index) => (
            <div className="selected-task-item" key={index}>

              <div>
                <h3>{task.task}</h3>
                <p>Priority: {task.priority}</p>
              </div>

              <span className={
                task.completed ? 'completed-status' : 'pending-status'
              }>
                {task.completed ? 'Completed' : 'Pending'}
              </span>

            </div>
          ))

        )}

      </div>

    </div>
  );
}

export default Calendar;
