import { Layout } from "antd";

const { Header, Sider, Content, Footer } = Layout;

function LayoutDemo() {
  return (
    <div className="demo-section">
      <h2>Layout 範例</h2>
      <Layout>
        <Sider>Sider 區塊</Sider>
        <Layout>
          <Header style={{ background: "#1677ff", color: "#fff" }}>Ant Design Demo</Header>
          <Content style={{ background: "#fff", padding: 20 }}>Page Content</Content>
          <Footer style={{ background: "#f0f2f5" }}>NKUST</Footer>
        </Layout>
      </Layout>
    </div>
  );
}

export default LayoutDemo;
