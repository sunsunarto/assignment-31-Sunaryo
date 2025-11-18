import React from "react";
import { Typography, Card } from "antd";
import Link from "next/link";

const { Title, Paragraph } = Typography;

export default function Home() {
  return (
    <div style={{ padding: 24 }}>
      <Title level={2}>Welcome to Next.js SSG vs SSR Demo</Title>
      <Paragraph>
        This demo shows how to fetch and render student data using:
      </Paragraph>
      <ul>
        <li><b>SSG (Static Site Generation)</b> — data fetched at build time.</li>
        <li><b>SSR (Server Side Rendering)</b> — data fetched on every request.</li>
      </ul>

      <div style={{ display: "flex", gap: "16px", marginTop: 24 }}>
        <Card title="SSG Students" bordered={true} style={{ flex: 1 }}>
          <Paragraph>
            Data is pre-rendered at build time. Best for content that doesn’t change often.
          </Paragraph>
          <Link href="/ssg-students">Go to SSG Students →</Link>
        </Card>

        <Card title="SSR Students" bordered={true} style={{ flex: 1 }}>
          <Paragraph>
            Data is fetched on each request. Best for dynamic or personalized content.
          </Paragraph>
          <Link href="/ssr-students">Go to SSR Students →</Link>
        </Card>
      </div>
    </div>
  );
}
