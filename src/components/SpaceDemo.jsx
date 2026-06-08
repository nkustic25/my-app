import { Space, Button } from "antd";

export default function SpaceDemo() {
  return (
    <div className="demo-section">
      <h2>Space 範例</h2>
      <Space direction="vertical">
        <Button type="primary">按鈕一</Button>
        <Button type="primary">按鈕二</Button>
        <Button type="primary">按鈕三</Button>
      </Space>
    </div>
  );
}
