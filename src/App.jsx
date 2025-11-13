import React from "react";
import { Layout, Menu } from "antd";
import {
  UserOutlined,
  CarOutlined,
  DashboardOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import BookingTable from "./components/BookingTable";

const { Header, Sider, Content } = Layout;

export default function App() {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <Sider theme="dark">
        <div style={{ color: "white", padding: "16px", fontSize: "18px" }}>
          🚑 Ambulance Admin
        </div>
        <Menu theme="dark" mode="inline" defaultSelectedKeys={["1"]}>
          <Menu.Item key="1" icon={<DashboardOutlined />}>
            Dashboard
          </Menu.Item>
          <Menu.Item key="2" icon={<CarOutlined />}>
            Bookings
          </Menu.Item>
          <Menu.Item key="3" icon={<UserOutlined />}>
            Users
          </Menu.Item>
          <Menu.Item key="4" icon={<LogoutOutlined />}>
            Logout
          </Menu.Item>
        </Menu>
      </Sider>

      {/* Main Content */}
      <Layout>
        <Header style={{ background: "#fff", padding: "0 20px" }}>
          <h2>Admin Dashboard</h2>
        </Header>
        <Content style={{ margin: "16px", padding: "16px", background: "#fff" }}>
          <BookingTable />
        </Content>
      </Layout>
    </Layout>
  );
}
