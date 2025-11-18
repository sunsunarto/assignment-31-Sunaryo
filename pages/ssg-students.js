import React from "react";
import { List, Avatar } from "antd";

/*
  Static Site Generation (SSG) with getStaticProps:
  - Data is fetched at build time.
  - Best for content that changes infrequently or can be updated on a schedule (blogs, marketing pages, product catalogs).
  - Very fast for end users because HTML is pre-rendered and can be served from CDN.
  - Not suitable when each request needs up-to-the-moment data or user-specific data.
*/

export async function getStaticProps() {
  const res = await fetch("https://dummyjson.com/users?limit=20");
  const json = await res.json();
  const students = (json?.users || []).map((u) => ({
    id: u.id,
    name: `${u.firstName} ${u.lastName}`,
    email: u.email,
    avatar: u.image,
  }));

  return {
    props: { students },
    // optional: re-generate the page in the background at most once every 60s
    // revalidate: 60,
  };
}

export default function SsgStudents({ students }) {
  return (
    <div style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <h3>Students (SSG — getStaticProps)</h3>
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
