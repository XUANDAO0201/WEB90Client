import React, { useState, useEffect } from 'react';
import { Card, Avatar, Typography, Upload, message, Button } from 'antd';
import { UserOutlined, UploadOutlined } from '@ant-design/icons';
import fileService from './api-services/file-service.js'
import userService from './api-services/user-service.js'
const { Text, Title } = Typography;
const defaultAvatar = "https://ui-avatars.com/api/?name=User&background=random";
const UserProfile = () => {
  const [user, setUser] = useState({
    name: 'Trịnh Xuân Đào',
    email: 'dao@example.com',
    avatar: defaultAvatar,
  });

  useEffect(() => {
    let user = JSON.parse(localStorage.getItem("userInfo"));
    if (user) {
      let userInfo = user;
      setUser({
        name: userInfo.username,
        email: userInfo.email,
        avatar: userInfo.avatar,
        id: userInfo._id
      })
    }
  }, [])

  const beforeUpload = (file) => {
    const isImg = file.type.startsWith('image/');
    if (!isImg) {
      message.error('Chỉ chấp nhận file hình ảnh!');
    }
    return isImg;
  };
  const handleChange = async (info) => {
    const file = info.file.originFileObj;
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUser((prev) => ({ ...prev, avatar: e.target.result }));
      };
      reader.readAsDataURL(file);

      let uploadResult = await fileService.uploadSingleFileAsync(file);
      if (uploadResult) {
        await userService.updateAvatarAsync(uploadResult.url, user.id);
      }
    }
  };
  return (
    <Card
      style={{ width: 350, margin: '50px auto', borderRadius: 12 }}
      actions={[
        <Upload
          showUploadList={false}
          beforeUpload={beforeUpload}
          onChange={handleChange}
        >
          <Button icon={<UploadOutlined />}>Đổi Avatar</Button>
        </Upload>,
      ]}
    >
      <div style={{ textAlign: 'center', paddingBottom: 16 }}>
        <Avatar
          size={96}
          src={user.avatar}
          icon={<UserOutlined />}
          style={{ marginBottom: 16 }}
        />
        <Title level={4} style={{ marginBottom: 8 }}>{user.name}</Title>
        <Text type="secondary">{user.email}</Text>
      </div>
    </Card>
  );
};
export default UserProfile;
