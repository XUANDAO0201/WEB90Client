import React from 'react';
import { Card, Tabs, Typography } from 'antd';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import './auth.css';
const { Title } = Typography;
const AuthPage = (props) => {
  return (
    <div className="auth-wrapper">
      <Card className="auth-card" bordered>
        <Title level={3} style={{ textAlign: 'center', marginBottom: 24 }}>
          🔐 Xác thực tài khoản
        </Title>
        <Tabs
          defaultActiveKey="login"
          items={[
            {
              key: 'login',
              label: 'Đăng nhập',
              children: <LoginForm setIsLogged={props.setIsLogged}/>,
            },
            {
              key: 'register',
              label: 'Đăng ký',
              children: <RegisterForm />,
            },
          ]}
        />
      </Card>
    </div>
  );
};
export default AuthPage;
