import React, { useEffect, useState } from "react";
import { Layout, Menu, Card, Row, Col, Statistic, Typography } from "antd";
import {
  UserOutlined,
  CarOutlined,
  DollarOutlined,
  DashboardOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import logo from "../assets/logi10.png";
import { useNavigate } from "react-router-dom";

const { Header, Content, Sider } = Layout;
const { Title } = Typography;

// Ambulance Icon
const AmbulanceIcon = (props) => (
  <svg viewBox="0 0 64 64" width={props.size || 24} height={props.size || 24} fill="currentColor" {...props}>
    <rect x="4" y="24" width="40" height="20" rx="2" ry="2" fill="#4a90e2" />
    <rect x="44" y="28" width="12" height="16" rx="2" ry="2" fill="#50c878" />
    <circle cx="14" cy="48" r="6" fill="#333" />
    <circle cx="46" cy="48" r="6" fill="#333" />
    <rect x="20" y="32" width="8" height="4" fill="#fff" />
    <rect x="26" y="26" width="4" height="16" fill="#fff" />
    <path d="M54 32v-4h4v4h4v4h-4v4h-4v-4h-4v-4h-4v-4z" fill="#fff" />
  </svg>
);

const Dashboard = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [drivers, setDrivers] = useState([]);
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const AVAIL_COLORS = ["#50c878", "#ff4d4f"];
  const BOOKING_COLORS = ["#4a90e2", "#6866edff", "#3729c9ff"];

  const ambulanceAvailability = [{ name: "Available", value: 8 }, { name: "Booked", value: 2 }];
  const hardcodedBookingStats = { daily: 4, weekly: 10, monthly: 35 };

  useEffect(() => {
    fetch("http://localhost:5000/users").then((res) => res.json()).then(setUsers).catch(console.error);
    fetch("http://localhost:5000/drivers").then((res) => res.json()).then(setDrivers).catch(console.error);
  }, []);

  const glassCardStyle = {
    borderRadius: 20,
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)", // Safari
    boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
    transition: "all 0.3s ease",
    cursor: "pointer",
    padding: 25,
    color: "#fff",
    background: "rgba(255,255,255,0.05)",
    textAlign: "center",
    alignItems: "center",
    border: "1px solid rgba(255,255,255,0.2)",
  };

  const statsCards = [
    {
      title: "Ambulance Services",
      value: 12,
      prefix: <AmbulanceIcon size={28} />,
      bgGradient: "linear-gradient(135deg, #4a90e2, #357ABD)",
    },
    {
      title: "Total Drivers",
      value: drivers.length,
      prefix: <CarOutlined style={{ fontSize: 28, color: "#fff" }} />,
      bgGradient: "linear-gradient(135deg, #1E3A8A, #3B82F6)",
      onClick: () => navigate("/driver"),
    },
    {
      title: "Total Users",
      value: users.length,
      prefix: <UserOutlined style={{ fontSize: 28, color: "#fff" }} />,
      bgGradient: "linear-gradient(135deg, #2563EB, #60A5FA)",
      onClick: () => navigate("/users"),
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh", background: "#0a0f27" }}>
      <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed} theme="dark" style={{ backgroundColor: "#0f172a" }}>
        <div style={{ textAlign: "center", padding: 20 }}>
          <img src={logo} alt="Logo" style={{ width: collapsed ? 40 : 120, transition: "width 0.3s" }} />
        </div>
        <Menu theme="dark" defaultSelectedKeys={["1"]} mode="inline" style={{ fontWeight: 600, fontSize: 16 }}>
          <Menu.Item key="1" icon={<DashboardOutlined />}>Dashboard</Menu.Item>
          <Menu.Item key="2" icon={<CarOutlined />} onClick={() => navigate("/driver")}>Drivers</Menu.Item>
          <Menu.Item key="3" icon={<UserOutlined />} onClick={() => navigate("/users")}>Users</Menu.Item>
          <Menu.Item key="4" icon={<DollarOutlined />} onClick={() => navigate("/booking")}>Bookings</Menu.Item>
          <Menu.Item
            key="logout"
            icon={<LogoutOutlined style={{ color: "#ff4d4f" }} />}
            onClick={() => {
              localStorage.clear();
              sessionStorage.clear();
              navigate("/login");
            }}
          >
            Logout
          </Menu.Item>
        </Menu>
      </Sider>

      <Layout>
        <Header style={{ background: "transparent", color: "#2e40e1ff", textAlign: "center", fontSize: 28, fontWeight: "bold", padding: 20 }}>
          Admin Dashboard
        </Header>

        <Content style={{ margin: "30px 40px" }}>
          {/* Stats Cards */}
          <Row gutter={[24, 24]} justify="center" align="middle">
            {statsCards.map((card, idx) => (
              <Col xs={24} sm={12} md={6} key={idx}>
                <Card
                  bordered={false}
                  style={{ ...glassCardStyle, background: card.bgGradient }}
                  onClick={card.onClick}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.08)";
                    e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.25)";
                  }}
                >
                  <Statistic
                    title={<span style={{ fontSize: 16, color: "#fff" }}>{card.title}</span>}
                    value={card.value}
                    prefix={card.prefix}
                    valueStyle={{ fontSize: 30, fontWeight: 700, color: "#fff" }}
                  />
                </Card>
              </Col>
            ))}
          </Row>

          {/* Pie Charts */}
          <Row gutter={[24, 24]} style={{ marginTop: 40 }}>
            {/* Ambulance Availability */}
            <Col xs={24} md={12}>
              <Card title={<Title level={4} style={{ color: "#201d1dff", textAlign: "center" }}>Ambulance Availability</Title>} bordered={false} style={glassCardStyle}>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={ambulanceAvailability}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {ambulanceAvailability.map((entry, index) => <Cell key={index} fill={AVAIL_COLORS[index]} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ textAlign: "center", marginTop: 15, color: "#fff", fontWeight: 600 }}>
                  <span style={{ color: AVAIL_COLORS[0], marginRight: 20 }}>✅ Available: {ambulanceAvailability[0].value}</span>
                  <span style={{ color: AVAIL_COLORS[1] }}>🚑 Booked: {ambulanceAvailability[1].value}</span>
                </div>
              </Card>
            </Col>

            {/* Bookings Summary */}
            <Col xs={24} md={12}>
              <Card title={<Title level={4} style={{ color: "#201d1dff", textAlign: "center" }}>Bookings Summary</Title>} bordered={false} style={glassCardStyle}>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: "Daily", value: hardcodedBookingStats.daily },
                        { name: "Weekly", value: hardcodedBookingStats.weekly },
                        { name: "Monthly", value: hardcodedBookingStats.monthly },
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {[hardcodedBookingStats.daily, hardcodedBookingStats.weekly, hardcodedBookingStats.monthly].map((_, i) => (
                        <Cell key={i} fill={BOOKING_COLORS[i]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ textAlign: "center", marginTop: 15, color: "#fff", fontWeight: 600 }}>
                  <span style={{ color: BOOKING_COLORS[0], marginRight: 15 }}>📅 Daily: {hardcodedBookingStats.daily}</span>
                  <span style={{ color: BOOKING_COLORS[1], marginRight: 15 }}>📆 Weekly: {hardcodedBookingStats.weekly}</span>
                  <span style={{ color: BOOKING_COLORS[2] }}>🗓️ Monthly: {hardcodedBookingStats.monthly}</span>
                </div>
              </Card>
            </Col>
          </Row>
        </Content>
      </Layout>
    </Layout>
  );
};

export default Dashboard;
