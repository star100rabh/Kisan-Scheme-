import { useMemo, useState } from "react";

const initialState = {
  name: "Demo Farmer",
  phoneNumber: "9999999999",
  aadhaar: "",
  landAreaAcres: 1.2,
  state: "Madhya Pradesh",
  district: "Sehore",
  caste: "OBC",
  crops: "wheat, soybean",
  annualIncomeInr: 180000,
  previouslyAllottedSchemes: "pm-kisan",
  smartphoneUsage: "good",
};

function toCsvList(value) {
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function toPhoneInput(value) {
  return String(value).replace(/[^\d+]/g, "");
}

export default function FarmerForm({ onSubmit, loading }) {
  const [formState, setFormState] = useState(initialState);

  const canSubmit = useMemo(() => {
    return (
      formState.name.trim() &&
      formState.phoneNumber.trim() &&
      formState.state.trim() &&
      formState.district.trim() &&
      formState.caste.trim()
    );
  }, [formState]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (name === "phoneNumber") {
      setFormState((prev) => ({ ...prev, [name]: toPhoneInput(value) }));
      return;
    }
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      name: formState.name.trim(),
      phoneNumber: formState.phoneNumber.trim(),
      aadhaar: formState.aadhaar.trim() || null,
      landAreaAcres: Number(formState.landAreaAcres),
      state: formState.state.trim(),
      district: formState.district.trim(),
      caste: formState.caste.trim(),
      crops: toCsvList(formState.crops),
      annualIncomeInr: Number(formState.annualIncomeInr),
      previouslyAllottedSchemes: toCsvList(formState.previouslyAllottedSchemes),
      smartphoneUsage: formState.smartphoneUsage,
    });
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Create Farmer Profile</h2>
      <div className="grid">
        <Field label="Name">
          <input name="name" value={formState.name} onChange={handleChange} />
        </Field>
        <Field label="Phone Number">
          <input name="phoneNumber" value={formState.phoneNumber} onChange={handleChange} />
        </Field>
        <Field label="Aadhaar (optional)">
          <input name="aadhaar" value={formState.aadhaar} onChange={handleChange} />
        </Field>
        <Field label="Land Area (acres)">
          <input
            type="number"
            step="0.1"
            name="landAreaAcres"
            value={formState.landAreaAcres}
            onChange={handleChange}
          />
        </Field>
        <Field label="State">
          <input name="state" value={formState.state} onChange={handleChange} />
        </Field>
        <Field label="District">
          <input name="district" value={formState.district} onChange={handleChange} />
        </Field>
        <Field label="Caste">
          <input name="caste" value={formState.caste} onChange={handleChange} />
        </Field>
        <Field label="Annual Income (INR)">
          <input
            type="number"
            name="annualIncomeInr"
            value={formState.annualIncomeInr}
            onChange={handleChange}
          />
        </Field>
        <Field label="Crops (comma separated)">
          <input name="crops" value={formState.crops} onChange={handleChange} />
        </Field>
        <Field label="Previously allotted schemes (comma separated)">
          <input
            name="previouslyAllottedSchemes"
            value={formState.previouslyAllottedSchemes}
            onChange={handleChange}
          />
        </Field>
        <Field label="Smartphone Usage">
          <select
            name="smartphoneUsage"
            value={formState.smartphoneUsage}
            onChange={handleChange}
          >
            <option value="good">good</option>
            <option value="basic">basic</option>
            <option value="low">low</option>
            <option value="keypad_only">keypad_only</option>
          </select>
        </Field>
      </div>

      <button type="submit" disabled={!canSubmit || loading}>
        {loading ? "Saving..." : "Create + Fetch Recommendations"}
      </button>
    </form>
  );
}

function Field({ label, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}
