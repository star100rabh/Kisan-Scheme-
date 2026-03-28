export default function CallPlanPanel({ data }) {
  if (!data) {
    return null;
  }

  return (
    <section className="card">
      <h2>AI Call Assistant Plan</h2>
      <p>
        <strong>Channel:</strong> {data.channel} | <strong>Phone:</strong> {data.phoneNumber}
      </p>
      <ol className="call-task-list">
        {data.tasks.map((task, idx) => (
          <li key={`${task.action}-${idx}`}>
            <strong>{task.action}</strong> (after {task.scheduleAfterDays} day(s)): {task.scriptHint}
          </li>
        ))}
      </ol>
    </section>
  );
}
