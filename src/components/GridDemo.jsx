import { Row, Col } from "antd";

export default function GridDemo() {
  return (
    <div className="demo-section">
      <h2>Grid 範例</h2>
      <Row>
        <Col span={12} style={{ background: "#f0f2f5", padding: 10 }}>Col-12</Col>
        <Col span={12} style={{ background: "#d9d9d9", padding: 10 }}>Col-12</Col>
      </Row>
      <Row>
        <Col span={8} style={{ background: "#f0f2f5", padding: 10 }}>Col-8</Col>
        <Col span={8} style={{ background: "#d9d9d9", padding: 10 }}>Col-8</Col>
        <Col span={8} style={{ background: "#f0f2f5", padding: 10 }}>Col-8</Col>
      </Row>
    </div>
  );
}
