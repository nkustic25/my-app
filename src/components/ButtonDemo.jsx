import { Button, Divider, Space, Typography } from "antd";
import { DownloadOutlined, PlusOutlined, SearchOutlined } from "@ant-design/icons";

const { Paragraph } = Typography;

export default function ButtonDemo() {
  return (
    <div className="demo-section">
      <h2>Button 範例</h2>
      <Paragraph>五種常用 Button：Primary、Default、Dashed、Text 和 Link。</Paragraph>
      <Space wrap>
        <Button type="primary">Primary 主按鈕</Button>
        <Button>Default 預設按鈕</Button>
        <Button type="dashed" icon={<PlusOutlined />}>Dashed 新增</Button>
        <Button type="text">Text 文字按鈕</Button>
        <Button type="link" href="https://ant.design" target="_blank">Link</Button>
      </Space>
      <Divider orientation="left">常用操作區</Divider>
      <Space wrap>
        <Button type="primary" icon={<SearchOutlined />}>查詢</Button>
        <Button icon={<DownloadOutlined />}>匯出</Button>
        <Button danger>刪除</Button>
      </Space>
    </div>
  );
}
