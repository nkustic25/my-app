import { ConfigProvider, DatePicker, Space } from "antd";
import zhTW from "antd/locale/zh_TW";
import enUS from "antd/locale/en_US";

export default function LocaleDemo() {
  return (
    <div className="demo-section">
      <h2>Locale 範例</h2>
      <Space>
        <ConfigProvider locale={zhTW}>
          <DatePicker />
        </ConfigProvider>
        <ConfigProvider locale={enUS}>
          <DatePicker />
        </ConfigProvider>
      </Space>
    </div>
  );
}
