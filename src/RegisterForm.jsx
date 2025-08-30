import React, { useState } from 'react';
import { Form, Input, Button, Typography, Progress } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined } from '@ant-design/icons';
import userService from './api-services/user-service';
const { Text } = Typography;
const passwordStrength = (pwd) => {
  if (!pwd) return 0;
  let score = 0;
  if (pwd.length >= 8) score += 25;
  if (/[A-Z]/.test(pwd)) score += 25;
  if (/[0-9]/.test(pwd)) score += 25;
  if (/[^A-Za-z0-9]/.test(pwd)) score += 25;
  return score;
};
const RegisterForm = () => {
  const [loading, setLoading] = useState(false);
  const [pwd, setPwd] = useState('');
  const onFinish = async (values) => {
    setLoading(true);
    try {
      // TODO: Gọi API đăng ký tại đây
      // await api.register(values);
      console.log('Register values:', values);
      let result = await userService.register(values);
      console.log('Register result:', result);
      // Thông báo/điều hướng sau đăng ký
      alert("Đăng ký thành công")
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <Form
        layout="vertical"
        name="registerForm"
        onFinish={onFinish}
        requiredMark={false}
      >
        <Form.Item
          label="Username"
          name="username"
          rules={[{ required: true, message: 'Vui lòng nhập username' }]}
        >
          <Input prefix={<UserOutlined />} placeholder="Nguyễn Văn A" />
        </Form.Item>
        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: 'Vui lòng nhập email' },
            { type: 'email', message: 'Email không hợp lệ' },
          ]}
        >
          <Input prefix={<MailOutlined />} placeholder="you@example.com" />
        </Form.Item>
        <Form.Item
          label="Mật khẩu"
          name="password"
          rules={[
            { required: true, message: 'Vui lòng nhập mật khẩu' },
            { min: 8, message: 'Ít nhất 8 ký tự' },
          ]}
          extra={
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text type="secondary">Độ mạnh mật khẩu</Text>
                <Text type="secondary">{passwordStrength(pwd)}%</Text>
              </div>
              <Progress
                showInfo={false}
                percent={passwordStrength(pwd)}
                strokeColor={{
                  '0%': '#ff4d4f',
                  '50%': '#faad14',
                  '100%': '#52c41a',
                }}
              />
            </div>
          }
        >
          <Input.Password
            prefix={<LockOutlined />}
            placeholder="Tối thiểu 8 ký tự, gồm chữ hoa, số, ký tự đặc biệt"
            onChange={(e) => setPwd(e.target.value)}
          />
        </Form.Item>
        <Form.Item
          label="Xác nhận mật khẩu"
          name="confirmPassword"
          dependencies={['password']}
          rules={[
            { required: true, message: 'Vui lòng xác nhận mật khẩu' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value ||

 getFieldValue('password') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('Mật khẩu xác nhận không khớp'));
              },
            }),
          ]}
        >
          <Input.Password prefix={<LockOutlined />} placeholder="Nhập lại mật khẩu" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            Tạo tài khoản
          </Button>
        </Form.Item>
      </Form>
    </>
  );
};
export default RegisterForm;
