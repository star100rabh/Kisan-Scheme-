function buildCallPlan(farmer, recommendations) {
  const topSchemes = recommendations.slice(0, 3);

  const schemeBrief = topSchemes
    .map((scheme) => {
      const deadlineText = scheme.deadline
        ? new Date(scheme.deadline).toISOString().slice(0, 10)
        : "no fixed deadline";
      const docs = (scheme.requiredDocuments || []).slice(0, 4).join(", ");
      const applyVia = (scheme.applyVia || []).join(", ");
      const charge = scheme.typicalServiceChargeInr ?? 0;
      return `${scheme.schemeName}: deadline ${deadlineText}, docs ${docs}, apply via ${applyVia}, estimated charge Rs ${charge}.`;
    })
    .join(" ");

  return {
    farmerId: farmer._id,
    phoneNumber: farmer.phoneNumber,
    channel: "voice",
    tasks: [
      {
        action: "intro",
        scriptHint:
          "Introduce the assistance service in local language. Confirm identity and consent before continuing.",
        scheduleAfterDays: 0,
      },
      {
        action: "explain_schemes",
        scriptHint:
          "Explain top matching schemes, benefits, and deadlines simply. " +
          (schemeBrief || "No active scheme found today."),
        scheduleAfterDays: 0,
      },
      {
        action: "document_guidance",
        scriptHint:
          "List required documents and explain assisted options like CSC/cyber cafe with expected service charge.",
        scheduleAfterDays: 0,
      },
      {
        action: "application_support",
        scriptHint:
          "Ask if farmer can self-apply or needs assisted application. If needed, share nearest center details.",
        scheduleAfterDays: 0,
      },
      {
        action: "follow_up",
        scriptHint:
          "Follow up after a few days. If applied, collect application number. If not, capture reason and plan support.",
        scheduleAfterDays: 7,
      },
    ],
  };
}

module.exports = { buildCallPlan };
