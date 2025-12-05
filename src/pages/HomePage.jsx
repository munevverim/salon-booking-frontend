import React, { useEffect, useState } from "react";
import api from "../api/apiClient";
import ServiceCard from "../components/ServiceCard";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        const res = await api.get("/services");
        setServices(res.data);
      } catch (err) {
        setError("Hizmetler yüklenirken bir hata oluştu.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const handleSelectService = (service) => {
    navigate(`/book?serviceId=${service.id}`);
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Salon Hizmetleri</h1>
        <p className="page-subtitle">
          Pembe & sarı tonlarında, modern bir kuaför deneyimi. Aşağıdan size uygun işlemi seçip
          birkaç tıkla randevu oluşturabilirsiniz.
        </p>
      </header>

      {loading && <p className="text-muted">Hizmetler yükleniyor...</p>}
      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && services.length === 0 && (
        <p className="text-muted">Henüz tanımlı hizmet bulunmuyor.</p>
      )}

      <div style={{ display: "grid", gap: "0.9rem" }}>
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onSelect={handleSelectService}
          />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
