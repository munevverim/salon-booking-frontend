import React from "react";

const ServiceCard = ({ service, onSelect }) => {
  return (
    <div className="card">
      <h3 className="card-title">{service.name}</h3>
      <p className="card-meta">
        {service.description || "Açıklama yok"}
      </p>

      <div className="card-chip-row">
        <span className="chip chip-soft-primary">
          ⏱ {service.durationMinutes} dk
        </span>
        <span className="chip chip-soft-secondary">
          💸 {service.price} ₺
        </span>
      </div>

      {onSelect && (
        <button
          onClick={() => onSelect(service)}
          className="btn btn-primary"
          style={{ marginTop: "0.7rem" }}
        >
          Randevu Al
        </button>
      )}
    </div>
  );
};

export default ServiceCard;
