import React, { useEffect, useState } from "react";
import api from "../api/apiClient";
import { useLocation } from "react-router-dom";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const BookAppointmentPage = () => {
  const query = useQuery();
  const preselectedServiceId = query.get("serviceId");

  const [customers, setCustomers] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [services, setServices] = useState([]);

  const [form, setForm] = useState({
    customerId: "",
    employeeId: "",
    serviceId: preselectedServiceId || "",
    startTime: "",
    durationMinutes: "",
    note: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [custRes, empRes, servRes] = await Promise.all([
          api.get("/customers"),
          api.get("/employees/active"),
          api.get("/services"),
        ]);
        setCustomers(custRes.data);
        setEmployees(empRes.data);
        setServices(servRes.data);
      } catch (err) {
        console.error(err);
        setIsError(true);
        setMessage("Form verileri yüklenirken bir hata oluştu.");
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsError(false);
    setLoading(true);

    try {
      const payload = {
        customerId: Number(form.customerId),
        employeeId: Number(form.employeeId),
        serviceId: Number(form.serviceId),
        startTime: form.startTime,
        durationMinutes: form.durationMinutes
          ? Number(form.durationMinutes)
          : null,
        note: form.note || null,
      };

      const res = await api.post("/appointments", payload);
      setMessage("Randevu başarıyla oluşturuldu. Randevu ID: " + res.data.id);
    } catch (err) {
      console.error(err);
      setIsError(true);
      if (err.response && err.response.data) {
        setMessage("Hata: " + err.response.data);
      } else {
        setMessage("Randevu oluşturulurken bir hata oluştu.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Randevu Oluştur</h1>
        <p className="page-subtitle">
          Mevcut müşteri ve çalışanlar üzerinden hızlıca yeni bir randevu planlayın.
        </p>
      </header>

      {message && (
        <div className={`alert ${isError ? "alert-error" : "alert-success"}`}>
          {message}
        </div>
      )}

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Müşteri</label>
            <select
              name="customerId"
              value={form.customerId}
              onChange={handleChange}
              required
              className="form-select"
            >
              <option value="">Seçiniz</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.fullName} ({c.email})
                </option>
              ))}
            </select>
            <span className="form-help">
              Demo için H2 üzerinden eklenen müşteriler listelenir.
            </span>
          </div>

          <div className="form-group">
            <label className="form-label">Çalışan</label>
            <select
              name="employeeId"
              value={form.employeeId}
              onChange={handleChange}
              required
              className="form-select"
            >
              <option value="">Seçiniz</option>
              {employees.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.firstName} {e.lastName} ({e.specialization})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Hizmet</label>
            <select
              name="serviceId"
              value={form.serviceId}
              onChange={handleChange}
              required
              className="form-select"
            >
              <option value="">Seçiniz</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.durationMinutes} dk, {s.price} ₺)
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Tarih & Saat</label>
            <input
              type="datetime-local"
              name="startTime"
              value={form.startTime}
              onChange={handleChange}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Süre (dakika) <span className="text-muted">(opsiyonel)</span>
            </label>
            <input
              type="number"
              name="durationMinutes"
              value={form.durationMinutes}
              onChange={handleChange}
              className="form-input"
              placeholder="Boş bırakırsan hizmet süresi kullanılır"
            />
          </div>

          <div className="form-group" style={{ gridColumn: "1 / -1" }}>
            <label className="form-label">Not (isteğe bağlı)</label>
            <textarea
              name="note"
              value={form.note}
              onChange={handleChange}
              rows={3}
              className="form-textarea"
            />
          </div>
        </div>

        <div style={{ marginTop: "0.8rem" }}>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? "Gönderiliyor..." : "Randevu Oluştur"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookAppointmentPage;
