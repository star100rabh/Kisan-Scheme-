function formatDeadline(value) {
  if (!value) {
    return "No fixed deadline";
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "No fixed deadline" : date.toISOString().slice(0, 10);
}

export default function Recommendations({ items }) {
  return (
    <section className="card">
      <h2>Recommended Schemes</h2>
      {items.length === 0 ? (
        <p>No eligible schemes found for this profile right now.</p>
      ) : (
        <div className="scheme-list">
          {items.map((item) => (
            <article className="scheme" key={item.schemeId}>
              <h3>
                {item.schemeName} <span className="priority">Priority: {item.priorityScore}</span>
              </h3>
              <p>
                <strong>Why eligible:</strong> {item.reasons.join(", ")}
              </p>
              <p>
                <strong>Documents:</strong> {item.requiredDocuments.join(", ")}
              </p>
              <p>
                <strong>Apply via:</strong> {item.applyVia.join(", ")}
              </p>
              <p>
                <strong>Typical charge:</strong> Rs {item.typicalServiceChargeInr ?? 0}
              </p>
              <p>
                <strong>Deadline:</strong> {formatDeadline(item.deadline)}
              </p>
              <p>
                <strong>Link:</strong>{" "}
                {item.applicationLink ? (
                  <a href={item.applicationLink} target="_blank" rel="noreferrer">
                    {item.applicationLink}
                  </a>
                ) : (
                  "Not available"
                )}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
