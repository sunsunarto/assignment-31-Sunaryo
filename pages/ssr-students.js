import React from "react";
import { List, Avatar } from "antd";

/*
  Server Side Rendering (SSR) with getServerSideProps:
  - Data is fetched on every request (server-side) before rendering the page.
  - Best for pages that require up-to-the-moment data, personalization, or request-time authentication.
  - Slower than SSG per request because server work happens on each visit, but ensures fresh data.
  - Use caching headers or edge/middleware to optimize where appropriate.
*/

export async function getServerSideProps(context) {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const json = await res.json();
  const students = (json || []).map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    avatar: `https://i.pravatar.cc/150?img=${u.id}`,
  }));

  return {
    props: { students },
  };
}

export default function SsrStudents({ students }) {
  return (
    <div style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <h3>Students (SSR — getServerSideProps)</h3>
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
