import { Watermark } from "antd";

export default function WatermarkDemo() {
  return (
    <div className="demo-section">
      <h2>Watermark 範例</h2>
      <Watermark content="Ant Design Demo">
        <div style={{ height: 200, background: "#fafafa" }}>
          這裡有浮水印
        </div>
      </Watermark>
    </div>
  );
}
