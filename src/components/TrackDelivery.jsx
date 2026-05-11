import { useState } from "react";
import axios from "axios";


export default function TrackDelivery() {
  const [trackingId, setTrackingId] = useState("");
  const [delivery, setDelivery] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTrack = async () => {
    setError("");
    setDelivery(null);

    if (!trackingId.trim()) {
      setError("Please enter a tracking ID");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.get(
        `http://127.0.0.1:8000/api/track/${trackingId}/`
      );

      setDelivery(res.data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError("Tracking ID not found");
      } else {
        setError("Server error. Try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="tracking-page">
      <div className="tracking-container">
        <div className="tracking-header">
          <h1>Track Your Parcel</h1>
          <p>
            Enter your tracking ID to view the current shipment status,
            package details, route progress, and map location.
          </p>
        </div>

        <div className="tracking-search-card">
          <div className="tracking-search-box">
            <input
              type="text"
              placeholder="Enter Tracking ID"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              className="tracking-input"
            />
            <button onClick={handleTrack} className="tracking-button">
              {loading ? "Tracking..." : "Track Package"}
            </button>
          </div>

          {error && <p className="tracking-error">{error}</p>}
        </div>

        {delivery && (
          <div className="tracking-result-grid">
            <div className="tracking-main-card">
              <div className="tracking-card-header">
                <div>
                  <p className="tracking-label">Tracking ID</p>
                  <h2>{delivery.tracking_id}</h2>
                </div>

                <span className={`status-badge status-${delivery.current_status?.toLowerCase()}`}>
                  {formatStatus(delivery.current_status)}
                </span>
              </div>

              <div className="tracking-info-grid">
                <div className="info-card">
                  <span className="info-title">Recipient</span>
                  <p>{delivery.recipient_name}</p>
                </div>

                <div className="info-card">
                  <span className="info-title">Phone</span>
                  <p>{delivery.recipient_phone}</p>
                </div>

                <div className="info-card full-width">
                  <span className="info-title">Address</span>
                  <p>{delivery.recipient_address}</p>
                </div>

                <div className="info-card">
                  <span className="info-title">Package Name</span>
                  <p>{delivery.package_name || "N/A"}</p>
                </div>

                <div className="info-card">
                  <span className="info-title">Package Type</span>
                  <p>{delivery.package_type || "N/A"}</p>
                </div>

                <div className="info-card">
                  <span className="info-title">Current Location</span>
                  <p>{delivery.current_location || "Unavailable"}</p>
                </div>

                <div className="info-card">
                  <span className="info-title">Estimated Arrival</span>
                  <p>{formatDate(delivery.delivery_eta)}</p>
                </div>

                <div className="info-card">
                  <span className="info-title">Received By</span>
                  <p>{delivery.received_by || "Not yet delivered"}</p>
                </div>
              </div>

              {delivery.package_image_url && (
                <div className="tracking-image-section">
                  <h3>Parcel Image</h3>
                  <img
                    src={delivery.package_image_url}
                    alt="Parcel"
                    className="tracking-image"
                  />
                </div>
              )}

              {delivery.proof_of_delivery_url && (
                <div className="tracking-image-section">
                  <h3>Proof of Delivery</h3>
                  <img
                    src={delivery.proof_of_delivery_url}
                    alt="Proof of delivery"
                    className="tracking-image"
                  />
                </div>
              )}

              <StatusTimeline
                currentStatus={delivery.current_status}
                updates={delivery.updates || []}
              />
            </div>

            <div className="tracking-side-card">
              <div className="map-card">
                <h3>Shipment Location</h3>

                {delivery.current_latitude && delivery.current_longitude ? (
                  <iframe
                    title="Package Map"
                    className="tracking-map"
                    src={`https://www.google.com/maps?q=${delivery.current_latitude},${delivery.current_longitude}&z=14&output=embed`}
                    loading="lazy"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <div className="map-placeholder">
                    Map location is not available yet.
                  </div>
                )}
              </div>

              <div className="tracking-history-card">
                <h3>Tracking History</h3>

                {delivery.updates && delivery.updates.length > 0 ? (
                  <div className="tracking-history-list">
                    {delivery.updates.map((update) => (
                      <div key={update.id} className="history-item">
                        <div className="history-dot"></div>
                        <div className="history-content">
                          <h4>{formatStatus(update.status)}</h4>
                          <p>{update.location || "Location not specified"}</p>
                          {update.note && <p>{update.note}</p>}
                          <small>{formatDate(update.created_at)}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p>No tracking updates available yet.</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function formatStatus(status) {
  if (!status) return "Unknown";
  return status.replaceAll("_", " ");
}

function formatDate(dateString) {
  if (!dateString) return "Not available";

  const date = new Date(dateString);
  return date.toLocaleString();
}

function StatusTimeline({ currentStatus, updates }) {
  const steps = [
    "PENDING",
    "PROCESSING",
    "DISPATCHED",
    "IN_TRANSIT",
    "OUT_FOR_DELIVERY",
    "DELIVERED",
  ];

  const currentIndex = steps.indexOf(currentStatus);

  return (
    <div className="timeline-wrapper">
      <h3>Delivery Progress</h3>
      <div className="timeline-bar">
        {steps.map((step, index) => {
          const active = currentIndex >= index;

          return (
            <div className="timeline-step" key={step}>
              <div className={`timeline-circle ${active ? "active" : ""}`}>
                {index + 1}
              </div>
              <span className={`timeline-label ${active ? "active" : ""}`}>
                {formatStatus(step)}
              </span>
              {index !== steps.length - 1 && (
                <div className={`timeline-line ${currentIndex > index ? "active" : ""}`}></div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}