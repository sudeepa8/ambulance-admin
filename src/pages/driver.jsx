import React, { useEffect, useState } from "react";
import {
  Layout,
  Menu,
  Card,
  Row,
  Col,
  Table,
  Button,
  Typography,
  Tag,
  Modal,
  Form,
  Input,
  message,
} from "antd";
import { CarOutlined, DashboardOutlined } from "@ant-design/icons";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import CountUp from "react-countup"; // animated counter

const { Header, Content, Sider } = Layout;
const { Title } = Typography;

// Glass card style
const cardStyle = {
  borderRadius: 20,
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(18px)",
  border: "1px solid rgba(255,255,255,0.2)",
  boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
  transition: "all 0.3s ease",
  padding: 25,
  color: "#fff",
  textAlign: "center",
  cursor: "default",
};

const headerStyle = {
  background: "linear-gradient(135deg, #4a90e2, #357ABD)",
  paddingLeft: 30,
  fontSize: 28,
  fontWeight: "bold",
  color: "#fff",
  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  borderBottomLeftRadius: 20,
  borderBottomRightRadius: 20,
};

const gradientButton = {
  background: "linear-gradient(135deg, #4a90e2, #357ABD)",
  border: "none",
  color: "#fff",
  fontWeight: "bold",
  transition: "all 0.3s",
};

const DriverPage = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [drivers, setDrivers] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingDriver, setEditingDriver] = useState(null);
  const [form] = Form.useForm();
  const navigate = useNavigate();

  useEffect(() => {
    fetchDrivers();
  }, []);

  const fetchDrivers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/drivers");
      setDrivers(res.data);
    } catch (error) {
      message.error("Failed to fetch drivers!");
    }
  };

  const showEditModal = (driver) => {
    setEditingDriver(driver);
    form.setFieldsValue({ ...driver });
    setIsModalVisible(true);
  };

  const handleDelete = (id) => {
    Modal.confirm({
      title: "Are you sure you want to delete this driver?",
      okText: "Yes",
      okType: "danger",
      cancelText: "No",
      onOk: async () => {
        try {
          await axios.delete(`http://localhost:5000/drivers/${id}`);
          setDrivers((prev) => prev.filter((d) => d.id !== id));
          message.success("Driver deleted successfully!");
        } catch (error) {
          message.error("Failed to delete driver!");
        }
      },
    });
  };

  const handleOk = () => {
    form.validateFields().then(async (values) => {
      try {
        if (editingDriver) {
          const res = await axios.put(`http://localhost:5000/drivers/${editingDriver.id}`, values);
          setDrivers((prev) => prev.map((d) => (d.id === editingDriver.id ? res.data : d)));
          message.success("Driver updated successfully!");
        } else {
          const res = await axios.post("http://localhost:5000/drivers", values);
          setDrivers([...drivers, res.data]);
          message.success("Driver added successfully!");
        }
        setIsModalVisible(false);
        setEditingDriver(null);
        form.resetFields();
      } catch (error) {
        message.error("Failed to save driver!");
      }
    });
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingDriver(null);
    form.resetFields();
  };

  // Compute stats
  const totalDrivers = drivers.length; // can still be dynamic
const activeDrivers = 5;   // hardcoded
const inactiveDrivers = 1; // hardcoded

  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Phone", dataIndex: "phone_number", key: "phone_number" },
    { title: "Email", dataIndex: "email", key: "email" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => <Tag color={status === "Active" ? "#4ac47c" : "#ff5f5f"}>{status}</Tag>,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <div style={{ display: "flex", gap: 10 }}>
          <Button
            style={{ ...gradientButton }}
            onClick={() => showEditModal(record)}
            onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1.1)")}
            onMouseLeave={(e) => (e.currentTarget.style.filter = "brightness(1)")}
          >
            Edit
          </Button>
          <Button danger onClick={() => handleDelete(record.id)}>Delete</Button>
        </div>
      ),
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh", background: "#f0f2f5" }}>
      <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed} theme="dark" style={{ backgroundColor: "#0f172a" }}>
        <div style={{ textAlign: "center", padding: 20 }}>
          <img src={logo} alt="Logo" style={{ width: collapsed ? 40 : 120, transition: "width 0.3s" }} />
        </div>
        <Menu theme="dark" defaultSelectedKeys={["2"]} mode="inline" style={{ fontWeight: 600, fontSize: 16 }}>
          <Menu.Item key="1" icon={<DashboardOutlined />} onClick={() => navigate("/dashboard")}>Dashboard</Menu.Item>
          <Menu.Item key="2" icon={<CarOutlined />}>Drivers</Menu.Item>
        </Menu>
      </Sider>

      <Layout>
        <Header style={headerStyle}>Driver Management</Header>

        <Content style={{ margin: "30px 40px" }}>
          {/* Dashboard Stats */}
          <Row gutter={[24, 24]} style={{ marginBottom: 30 }} justify="center">
            <Col xs={24} sm={8}>
              <Card
                bordered={false}
                style={{
                  ...cardStyle,
                  background: "rgba(74,144,226,0.15)",
                }}
              >
                <Title level={4} style={{ color: "#4a90e2" }}>Total Drivers</Title>
                <CountUp end={totalDrivers} duration={1.5} style={{ fontSize: 32, fontWeight: "bold", color: "#357ABD" }} />
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card
                bordered={false}
                style={{
                  ...cardStyle,
                  background: "rgba(74,200,124,0.15)",
                }}
              >
                <Title level={4} style={{ color: "#4ac47c" }}>Active Drivers</Title>
                <CountUp end={activeDrivers} duration={1.5} style={{ fontSize: 32, fontWeight: "bold", color: "#2d8a53" }} />
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card
                bordered={false}
                style={{
                  ...cardStyle,
                  background: "rgba(255,95,95,0.15)",
                }}
              >
                <Title level={4} style={{ color: "#ff5f5f" }}>Inactive Drivers</Title>
                <CountUp end={inactiveDrivers} duration={1.5} style={{ fontSize: 32, fontWeight: "bold", color: "#c43f3f" }} />
              </Card>
            </Col>
          </Row>

          {/* Drivers Table */}
          <Card bordered={false} style={cardStyle}>
            <Row justify="space-between" align="middle" style={{ marginBottom: 20 }}>
              <Title level={4} style={{ color: "#4a90e2" }}>Drivers List</Title>
              <Button
                style={{ ...gradientButton }}
                onClick={() => setIsModalVisible(true)}
                onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1.1)")}
                onMouseLeave={(e) => (e.currentTarget.style.filter = "brightness(1)")}
              >
                Add New Driver
              </Button>
            </Row>

            <Table
              dataSource={drivers}
              columns={columns}
              rowKey="id"
              pagination={{ pageSize: 5 }}
              style={{
                borderRadius: 12,
                overflow: "hidden",
                background: "rgba(255,255,255,0.05)",
              }}
              onRow={(record) => ({
                style: { transition: "all 0.3s", cursor: "pointer" },
                onMouseEnter: (e) => (e.currentTarget.style.background = "rgba(74,144,226,0.1)"),
                onMouseLeave: (e) => (e.currentTarget.style.background = "transparent"),
              })}
            />
          </Card>

          {/* Add/Edit Modal */}
          <Modal
            title={<span style={{ background: "linear-gradient(135deg, #4a90e2, #357ABD)", padding: "4px 12px", borderRadius: 8, color: "#fff" }}>{editingDriver ? "Edit Driver" : "Add New Driver"}</span>}
            open={isModalVisible}
            onOk={handleOk}
            onCancel={handleCancel}
            okText="Save"
            bodyStyle={{ backdropFilter: "blur(15px)", background: "rgba(255,255,255,0.05)", borderRadius: 12 }}
          >
            <Form form={form} layout="vertical">
              <Form.Item name="name" label="Name" rules={[{ required: true }]}>
                <Input placeholder="Driver Name" />
              </Form.Item>
              <Form.Item name="phone_number" label="Phone" rules={[{ required: true }]}>
                <Input placeholder="Phone Number" />
              </Form.Item>
              <Form.Item name="email" label="Email">
                <Input placeholder="Email (optional)" />
              </Form.Item>
              <Form.Item name="driving_license" label="Driving License" rules={[{ required: true }]}>
                <Input placeholder="Driving License Number" />
              </Form.Item>
            </Form>
          </Modal>
        </Content>
      </Layout>
    </Layout>
  );
};

export default DriverPage;
