import React, { useEffect, useState } from "react";
import { Layout, Card, Table, Typography, message } from "antd";

const { Content } = Layout;
const { Title } = Typography;

// Hardcoded sample data for demo
const randomDrivers = [
  { name: "Ravi Perera", contact: "0771234567" },
  { name: "Amal Jayasinghe", contact: "0719876543" },
  { name: "Nimal Silva", contact: "0724567890" },
  { name: "Jane Smith", contact: "0721456880" },
  { name: "John D", contact: "0714567890" },
];

const randomUsers = [
  { name: "Sudeepa Lakmali" },
  { name: "Sunil Perera" },
  { name: "John Doe" },
  { name: "Jane Smith" },
  { name: "Kasun Fernando" },
];

const randomPrices = [375, 645, 257, 300];
const randomETAs = ["5 mins", "20 mins", "10 mins", "25 mins", "6 mins"];
const randomTimestamps = [
  new Date().toISOString(),
  new Date(Date.now() - 3600 * 1000).toISOString(),
  new Date(Date.now() - 7200 * 1000).toISOString(),
];

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await fetch("http://localhost:5000/rides");
      const data = await res.json();

      if (Array.isArray(data.rides)) {
        const formatted = data.rides.map((ride) => ({
          ...ride,
          driver: {
            name:
              ride.driverName ||
              randomDrivers[Math.floor(Math.random() * randomDrivers.length)].name,
            contact:
              ride.driverContact ||
              randomDrivers[Math.floor(Math.random() * randomDrivers.length)].contact,
          },
          user: {
            name:
              ride.userName ||
              randomUsers[Math.floor(Math.random() * randomUsers.length)].name,
          },
          price: ride.price || randomPrices[Math.floor(Math.random() * randomPrices.length)],
          eta: ride.eta || randomETAs[Math.floor(Math.random() * randomETAs.length)],
          timestamp:
            ride.timestamp ||
            randomTimestamps[Math.floor(Math.random() * randomTimestamps.length)],
        }));

        setBookings(formatted);
      } else {
        message.error("Failed to fetch rides!");
      }
    } catch (error) {
      console.error(error);
      message.error("Error fetching rides!");
    } finally {
      setLoading(false);
    }
  };

  const cardStyle = {
    borderRadius: 20,
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.2)",
    boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
  };

  const columns = [
    {
      title: "Driver Name",
      key: "driver_name",
      render: (_, record) => record.driver.name,
    },
    {
      title: "Driver Contact",
      key: "driver_contact",
      render: (_, record) => record.driver.contact,
    },
    {
      title: "User Name",
      key: "user_name",
      render: (_, record) => record.user.name,
    },
    {
      title: "Price (Rs.)",
      dataIndex: "price",
      key: "price",
      render: (text) => text || "N/A",
    },
    { title: "Pickup", dataIndex: "currentLocationName", key: "pickup" },
    { title: "Drop-off", dataIndex: "destinationLocationName", key: "dropoff" },
    // { title: "ETA", dataIndex: "eta", key: "eta" },
    { title: "Payment Method", dataIndex: "paymentMethod", key: "paymentMethod" },
    {
      title: "Timestamp",
      dataIndex: "timestamp",
      key: "timestamp",
      render: (text) => (text ? new Date(text).toLocaleString() : "N/A"),
    },
  ];

  return (
    <Content style={{ margin: "30px 40px" }}>
      <Card
        title={<Title level={4} style={{ color: "#357ABD" }}>Ride Bookings</Title>}
        bordered={false}
        style={cardStyle}
      >
        {loading ? (
          <p style={{ textAlign: "center" }}>Loading...</p>
        ) : bookings.length === 0 ? (
          <p style={{ textAlign: "center", fontSize: 16, marginTop: 20 }}>No rides available</p>
        ) : (
          <Table
            dataSource={bookings}
            columns={columns}
            rowKey={(record) => record._id || Math.random()}
            pagination={{ pageSize: 10 }}
            bordered={false}
            rowClassName={() => "hover-row"}
            style={{
              borderRadius: 12,
              overflow: "hidden",
              background: "rgba(255,255,255,0.05)",
            }}
            onRow={(record) => ({
              style: { transition: "all 0.3s" },
              onMouseEnter: (e) => (e.currentTarget.style.background = "rgba(74,144,226,0.1)"),
              onMouseLeave: (e) => (e.currentTarget.style.background = "transparent"),
            })}
          />
        )}
      </Card>

      <style>{`
        .hover-row:hover {
          cursor: pointer;
          transition: background 0.3s;
        }
      `}</style>
    </Content>
  );
};

export default Bookings;
