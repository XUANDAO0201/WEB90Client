import React, { useState } from 'react';
import { Form, Input, Button, Checkbox, Typography, Divider } from 'antd';
import { MailOutlined, LockOutlined, GoogleOutlined, GithubOutlined } from '@ant-design/icons';
import userService from './api-services/user-service';
const { Text, Link } = Typography;
const LoginForm = (props) => {
  const [loading, setLoading] = useState(false);
  const onFinish = async (values) => {
    setLoading(true);
    try {
      // TODO: Gọi API đăng nhập tại đây
      // await api.login(values.email, values.password, values.remember);
      console.log('Login values:', values);
      let res = await userService.login(values.username, values.password);
      console.log('Login result:', res);
      localStorage.setItem("userInfo", JSON.stringify(res.data));
      alert("Đăng nhập thành công");
      props.setIsLogged(true);
      // Ví dụ: điều hướng sau khi login
      // navigate('/dashboard');
    } catch (err) {
      // Xử lý lỗi
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <Form
        layout="vertical"
        name="loginForm"
        onFinish={onFinish}
        requiredMark={false}
      >
        <Form.Item
          label="Username"
          name="username"
          rules={[
            { required: true, message: 'Vui lòng nhập username' }
          ]}
        >
          <Input prefix={<MailOutlined />} placeholder="Username" />
        </Form.Item>
        <Form.Item
          label="Mật khẩu"
          name="password"
          rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}
        >
          <Input.Password prefix={<LockOutlined />} placeholder="••••••••" />
        </Form.Item>
        <Form.Item>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>Ghi nhớ đăng nhập</Checkbox>
            </Form.Item>
            <Link href="#" onClick={(e) => e.preventDefault()}>
              Quên mật khẩu?
            </Link>
          </div>
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            Đăng nhập
          </Button>
        </Form.Item>
        <Divider plain>hoặc</Divider>
        <div style={{ display: 'flex', gap: 12 }}>
          <Button icon={<GoogleOutlined />} block>
            Google
          </Button>
          <Button icon={<GithubOutlined />} block>
            GitHub
          </Button>
        </div>
      </Form>
      <div style={{ marginTop: 16 }}>
        <Text type="secondary">
          Chưa có tài khoản? Chuyển sang tab <Text strong>Đăng ký</Text> nhé!
        </Text>
      </div>
    </>
  );
};
export default LoginForm;
