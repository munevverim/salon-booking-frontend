import React, { useEffect, useState } from "react";
import api from "../api/apiClient";

const statusClass = (status) => {
  if (!status) return "chip chip-status chip-status-pending";
  switch (status) {
    case "APPROVED":
      return "chip chip-status chip-status-approved";
    case "COMPLETED":
      return "chip chip-status chip-status-completed";
    case "CANCELLED":
      return "chip chip-status chip-status-cancelled";
    case "NO_SHOW":
      return "chip chip-status chip-status-no_show";
    case "PENDING":
    default:
      return "chip chip-status chip-status-pending";
  }
};

const AdminAppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await api.get("/appointments");
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Randevular yüklenirken hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const updateStatus = async (id, newStatus) => {
    setMessage("");
    try {
      await api.patch(`/appointments/${id}/status`, { status: newStatus });
      setMessage("Randevu durumu güncellendi.");
      fetchAppointments();
    } catch (err) {
      console.error(err);
      setMessage("Durum güncellenirken hata oluştu.");
    }
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Admin – Randevu Listesi</h1>
        <p className="page-subtitle">
          Gün içindeki randevuları görüntüleyin, durumlarını güncelleyin ve salon akışını kontrol edin.
        </p>
      </header>

      {message && <div className="alert alert-success">{message}</div>}
      {loading && <p className="text-muted">Randevular yükleniyor...</p>}

      {!loading && appointments.length === 0 && (
        <p className="text-muted">Henüz randevu bulunmuyor.</p>
      )}

      {!loading && appointments.length > 0 && (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Müşteri</th>
                <th>Çalışan</th>
                <th>Hizmet</th>
                <th>Başlangıç</th>
                <th>Süre</th>
                <th>Durum</th>
                <th>İşlem</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>{a.customer?.fullName}</td>
                  <td>
                    {a.employee?.firstName} {a.employee?.lastName}
                  </td>
                  <td>{a.service?.name}</td>
                  <td>{a.startTime}</td>
                  <td>{a.durationMinutes} dk</td>
                  <td>
                    <span className={statusClass(a.status)}>
                      {a.status || "PENDING"}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="btn btn-outline"
                        onClick={() => updateStatus(a.id, "APPROVED")}
                      >
                        Onayla
                      </button>
                      <button
                        className="btn btn-outline"
                        onClick={() => updateStatus(a.id, "COMPLETED")}
                      >
                        Tamamlandı
                      </button>
                      <button
                        className="btn btn-outline"
                        onClick={() => updateStatus(a.id, "CANCELLED")}
                      >
                        İptal
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminAppointmentsPage;
