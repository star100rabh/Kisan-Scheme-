import { useState } from "react";
import FarmerForm from "./components/FarmerForm";
import Recommendations from "./components/Recommendations";
import CallPlanPanel from "./components/CallPlanPanel";
import { createFarmer, getCallPlan, getRecommendations } from "./services/api";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [farmer, setFarmer] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [callPlan, setCallPlan] = useState(null);
  const [error, setError] = useState("");

  const handleCreateFarmer = async (payload) => {
    setLoading(true);
    setError("");
    setCallPlan(null);
    try {
      const created = await createFarmer(payload);
      setFarmer(created);

      const recs = await getRecommendations(created._id);
      setRecommendations(recs);

      if (created.channelPreference === "voice") {
        const plan = await getCallPlan(created._id);
        setCallPlan(plan);
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setRecommendations([]);
      setFarmer(null);
      setCallPlan(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">
      <header className="card">
        <h1>Kisan Scheme Platform (MERN MVP)</h1>
        <p>
          Survey-based scheme filtering, prioritized recommendation, application guidance, and AI call
          assistant planning for low-digital farmers.
        </p>
      </header>

      <FarmerForm onSubmit={handleCreateFarmer} loading={loading} />

      {error ? <div className="card error">{error}</div> : null}

      {farmer ? (
        <section className="card">
          <h2>Farmer Profile Snapshot</h2>
          <p>
            <strong>ID:</strong> {farmer._id}
          </p>
          <p>
            <strong>Channel preference:</strong> {farmer.channelPreference}
          </p>
          <p>
            <strong>Aadhaar (masked):</strong> {farmer.aadhaarMasked || "Not provided"}
          </p>
        </section>
      ) : null}

      <Recommendations items={recommendations} />
      <CallPlanPanel data={callPlan} />
    </main>
  );
}
