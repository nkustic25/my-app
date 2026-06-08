import React from "react";
import { Watermark, Space, Button, Card } from "antd";
import ProductDemo from "./components/ProductDemo";
import FloatButtonDemo from "./components/FloatButtonDemo";

function App() {
  return (
    <Watermark content="Ant Design Demo">
      <div style={{ padding: 20 }}>
        <Card style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h1 style={{ margin: 0 }}>React Ant Design 簡易範例</h1>
              <p style={{ margin: 0, color: "#888" }}>
                Button、Space、Card、Form、Input、Select、Table、Watermark 與 FloatButton
              </p>
            </div>
            <Space>
              <Button type="primary">新增商品</Button>
              <Button danger>刪除商品</Button>
              <Button onClick={() => window.location.reload()}>還原商品</Button>
            </Space>
          </div>
        </Card>
        <ProductDemo />
        <FloatButtonDemo />
      </div>
    </Watermark>
  );
}

export default App;
