import React from "react";
import Head from "next/head";
import Link from "next/link";
import { Layout, Menu } from "antd";
import "./globals.css";

const { Header, Content, Footer } = Layout;

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Next.js SSG vs SSR Demo</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Layout style={{ minHeight: "100vh" }}>
        <Header style={{ position: "sticky", top: 0, zIndex: 10 }}>
          <div style={{ float: "left", color: "#fff", fontWeight: 700, marginRight: 24 }}>
            SSG / SSR Demo
          </div>
          <Menu theme="dark" mode="horizontal" selectable={false}>
            <Menu.Item key="home">
              <Link href="/">Home</Link>
            </Menu.Item>
            <Menu.Item key="ssg">
              <Link href="/ssg-students">SSG Students</Link>
            </Menu.Item>
            <Menu.Item key="ssr">
              <Link href="/ssr-students">SSR Students</Link>
            </Menu.Item>
          </Menu>
        </Header>

        <Content style={{ padding: "24px", maxWidth: 1100, margin: "0 auto", width: "100%" }}>
          <Component {...pageProps} />
        </Content>

        <Footer style={{ textAlign: "center" }}>
          sunaryo demo — Static Site Generation vs Server Side Rendering
        </Footer>
      </Layout>
    </>
  );
}
