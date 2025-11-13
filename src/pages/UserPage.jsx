import React, { useEffect, useState } from "react";
import {
  Layout,
  Menu,
  Card,
  Table,
  Typography,
  Button,
  Modal,
  Form,
  Input,
  message,
  Popconfirm,
} from "antd";
import {
  UserOutlined,
  DashboardOutlined,
  CarOutlined,
  DollarOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import backgroundImage from "../assets/background.jpg"; // optional background image

const { Header, Content, Sider } = Layout;
const { Title } = Typography;

const Users = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [users, setUsers] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form] = Form.useForm();
  const navigate = useNavigate();

  // Fetch all users
  const fetchUsers = () => {
    fetch("http://localhost:5000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch(console.error);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const cardStyle = {
    borderRadius: 20,
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.2)",
    boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
  };

  const gradientButton = {
    background: "linear-gradient(135deg,#4a90e2,#357ABD)",
    border: "none",
    color: "#fff",
    fontWeight: "bold",
    transition: "all 0.3s",
  };

  const handleAdd = () => {
    setEditingUser(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    form.setFieldsValue(user);
    setIsModalVisible(true);
  };

  const handleDelete = (phone_number) => {
    fetch(`http://localhost:5000/users/phone/${phone_number}`, { method: "DELETE" })
      .then((res) => res.json())
      .then((data) => {
        message.success(data.message);
        fetchUsers();
      })
      .catch(() => message.error("Failed to delete user"));
  };

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      if (editingUser) {
        fetch(`http://localhost:5000/users/phone/${editingUser.phone_number}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        })
          .then(() => {
            message.success("User updated successfully");
            fetchUsers();
            setIsModalVisible(false);
          })
          .catch(() => message.error("Failed to update user"));
      } else {
        fetch("http://localhost:5000/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        })
          .then((res) => res.json())
          .then((data) => {
            message.success(data.message);
            fetchUsers();
            setIsModalVisible(false);
          })
          .catch(() => message.error("Failed to add user"));
      }
    });
  };

  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Phone", dataIndex: "phone_number", key: "phone_number" },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <div style={{ display: "flex", gap: "8px" }}>
          <Button
            style={{ ...gradientButton }}
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1.1)")}
            onMouseLeave={(e) => (e.currentTarget.style.filter = "brightness(1)")}
          />
          <Popconfirm
            title="Are you sure to delete this user?"
            onConfirm={() => handleDelete(record.phone_number)}
            okText="Yes"
            cancelText="No"
          >
            <Button icon={<DeleteOutlined />} danger />
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh", background: "#f0f2f5" }}>
      {/* Sidebar */}
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        theme="dark"
        style={{
          backgroundColor: "#0f172a",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            textAlign: "center",
            padding: "20px 0",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <img
            src={logo}
            alt="Logo"
            style={{
              width: collapsed ? 40 : 120,
              transition: "width 0.3s",
            }}
          />
        </div>
        <Menu
          theme="dark"
          defaultSelectedKeys={["3"]}
          mode="inline"
          style={{ fontWeight: 600, fontSize: 16, flex: 1 }}
        >
          <Menu.Item key="1" icon={<DashboardOutlined />} onClick={() => navigate("/dashboard")}>
            Dashboard
          </Menu.Item>
          <Menu.Item key="2" icon={<CarOutlined />} onClick={() => navigate("/driver")}>
            Drivers
          </Menu.Item>
          <Menu.Item key="3" icon={<UserOutlined />} onClick={() => navigate("/users")}>
            Users
          </Menu.Item>
          <Menu.Item key="4" icon={<DollarOutlined />} onClick={() => navigate("/booking")}>
            Bookings
          </Menu.Item>
        </Menu>
      </Sider>

      <Layout>
        <Header
          style={{
            background: "linear-gradient(135deg,#4a90e2,#357ABD)",
            paddingLeft: 30,
            fontSize: 28,
            fontWeight: "bold",
            color: "#fff",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
          }}
        >
          Users Management
        </Header>

        <Content
          style={{
            margin: "30px 40px",
            background: `url(${backgroundImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: 20,
            padding: "20px",
            backdropFilter: "blur(8px)",
          }}
        >
          <Card
            title={
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Title level={4} style={{ color: "#fff" }}>All Users</Title>
                <Button
                  style={{ ...gradientButton }}
                  icon={<PlusOutlined />}
                  onClick={handleAdd}
                  onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1.1)")}
                  onMouseLeave={(e) => (e.currentTarget.style.filter = "brightness(1)")}
                >
                  Add User
                </Button>
              </div>
            }
            bordered={false}
            style={cardStyle}
            bodyStyle={{ padding: 20 }}
          >
            <Table
              dataSource={users}
              rowKey="id"
              pagination={{ pageSize: 10 }}
              columns={columns}
              rowClassName={() => "hover-row"}
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: 12,
                overflow: "hidden",
              }}
              onRow={(record) => ({
                style: { transition: "all 0.3s" },
                onMouseEnter: (e) => (e.currentTarget.style.background = "rgba(74,144,226,0.1)"),
                onMouseLeave: (e) => (e.currentTarget.style.background = "transparent"),
              })}
            />
          </Card>

          <Modal
            title={<span style={{ background: "linear-gradient(135deg,#4a90e2,#357ABD)", padding: "6px 14px", borderRadius: 8, color: "#fff" }}>{editingUser ? "Edit User" : "Add User"}</span>}
            open={isModalVisible}
            onOk={handleSubmit}
            onCancel={() => setIsModalVisible(false)}
            okText={editingUser ? "Update" : "Add"}
            bodyStyle={{ backdropFilter: "blur(15px)", background: "rgba(255,255,255,0.05)", borderRadius: 12 }}
          >
            <Form form={form} layout="vertical">
              <Form.Item label="Name" name="name" rules={[{ required: true, message: "Please enter name" }]}>
                <Input />
              </Form.Item>
              <Form.Item label="Email" name="email" rules={[{ required: true, message: "Please enter email" }]}>
                <Input />
              </Form.Item>
              <Form.Item label="Phone Number" name="phone_number" rules={[{ required: true, message: "Please enter phone" }]}>
                <Input />
              </Form.Item>
            </Form>
          </Modal>
        </Content>

        <style>{`
          .hover-row:hover {
            cursor: pointer;
            transition: background 0.3s;
          }
        `}</style>
      </Layout>
    </Layout>
  );
};

export default Users;
