// components/StudentsList.js
import React from "react";
import { List, Avatar } from "antd";

/*
  StudentsList component:
  - Reusable Ant Design List for displaying student data.
  - Accepts `students` prop: array of { id, name, email, avatar }.
*/

export default function StudentsList({ students, title }) {
  return (
    <div style={{ padding: 24 }}>
      <h3>{title}</h3>
      <List
        itemLayout="horizontal"
        dataSource={students}
        renderItem={(item) => (
          <List.Item key={item.id}>
            <List.Item.Meta
              avatar={<Avatar src={item.avatar} />}
              title={item.name}
              description={item.email}
            />
          </List.Item>
        )}
      />
    </div>
  );
}
