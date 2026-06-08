import { FloatButton } from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";

export default function FloatButtonDemo() {
  return (
    <FloatButton.Group shape="circle">
      <FloatButton icon={<QuestionCircleOutlined />} tooltip="Help" />
      <FloatButton.BackTop visibilityHeight={0} />
    </FloatButton.Group>
  );
}
