import React from "react";
import { Table, Tag } from "antd";

const data = [
  {
    key: "1",
    bookingId: "AMB123",
    patientName: "John Doe",
    location: "Colombo",
    status: "Pending",
  },
  {
    key: "2",
    bookingId: "AMB124",
    patientName: "Jane Smith",
    location: "Kandy",
    status: "Completed",
  },
];

export default function BookingTable() {
  const columns = [
    { title: "Booking ID", dataIndex: "bookingId", key: "bookingId" },
    { title: "Patient Name", dataIndex: "patientName", key: "patientName" },
    { title: "Location", dataIndex: "location", key: "location" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "Completed" ? "green" : "orange"}>{status}</Tag>
      ),
    },
  ];

  return <Table columns={columns} dataSource={data} />;
}
