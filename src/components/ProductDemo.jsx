import React, { useState } from "react";
import { Form, Input, Select, Button, Table, Card, Space, Row, Col, Typography, Tag } from "antd";

const { Text } = Typography;

function ProductDemo() {
  const [products, setProducts] = useState([
    { name: "無線滑鼠", category: "3C", price: 590 },
    { name: "機械鍵盤", category: "3C", price: 1890 },
    { name: "筆記本", category: "文具", price: 80 },
  ]);

  const [form] = Form.useForm();

  const handleAdd = (values) => {
    setProducts([...products, values]);
    form.resetFields();
  };

  const handleClear = () => form.resetFields();

  const totalPrice = products.reduce((sum, p) => sum + Number(p.price), 0);

  const columns = [
    { title: "商品名稱", dataIndex: "name", key: "name" },
    {
      title: "分類",
      dataIndex: "category",
      key: "category",
      render: (c) => <Tag color="blue">{c}</Tag>, // 藍色框 + 藍字
    },
    {
      title: "價格",
      dataIndex: "price",
      key: "price",
      align: "right", // 靠右對齊
      render: (p) => `NT$ ${p}`,
    },
  ];

  return (
    <Row gutter={16}>
      {/* 左邊新增商品框 */}
      <Col span={8}>
        <Card title="新增商品">
          <Form form={form} layout="vertical" onFinish={handleAdd}>
            <Form.Item name="name" label="商品名稱" rules={[{ required: true }]}>
              <Input placeholder="例如：藍牙耳機" />
            </Form.Item>
            <Form.Item name="category" label="商品分類" rules={[{ required: true }]}>
              <Select>
                <Select.Option value="3C">3C</Select.Option>
                <Select.Option value="文具">文具</Select.Option>
                <Select.Option value="生活">生活</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item
                name="price"
                label="價格"
                rules={[
                    { required: true, message: "請輸入價格" },
                    { type: "number", min: 0, transform: (value) => Number(value), message: "價格不能為負數" }
                ]}
                >
            <Input type="number" />
            </Form.Item>

            <Form.Item>
              <Space>
                <Button type="primary" htmlType="submit">新增商品</Button>
                <Button onClick={handleClear}>清除</Button>
              </Space>
            </Form.Item>
          </Form>
        </Card>
      </Col>

      {/* 右邊商品列表框 */}
      <Col span={16}>
        <Card title="商品列表">
          <div style={{ display: "flex", justifyContent: "flex-start", gap: "470px", marginBottom: 20 }}>
            <div>
              <Text type="secondary">商品筆數</Text>
              <div style={{ fontSize: 22, fontWeight: 600 }}>{products.length} 筆</div>
            </div>
            <div>
              <Text type="secondary">價格合計</Text>
              <div style={{ fontSize: 22, fontWeight: 600 }}>NT$ {totalPrice}</div>
            </div>
          </div>
          <Table
            dataSource={products}
            columns={columns}
            rowKey="name"
            pagination={false}
            bordered // 表格加上分隔線
          />
        </Card>
      </Col>
    </Row>
  );
}

export default ProductDemo;
