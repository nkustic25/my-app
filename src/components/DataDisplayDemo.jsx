<Form layout="vertical" onFinish={onFinish}>
    <Form.Item label="姓名" name="name" 
rules={[{ required: true }]}>
        <Input placeholder="請輸入姓名" />
    </Form.Item>
    <Form.Item>
        <Button type="primary" 
htmlType="submit">送出</Button>
    </Form.Item>
</Form>