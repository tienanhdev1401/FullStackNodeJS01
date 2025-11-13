import React from 'react';
import { Button, Col, Divider, Form, Input, notification, Row } from 'antd';
import { forgotPasswordApi } from '../../util/api';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeftOutlined } from '@ant-design/icons';

const ForgotPasswordPage = () => {
  const navigate = useNavigate();

  const onFinish = async (values) => {
    const { email, newPassword } = values;

    const res = await forgotPasswordApi(email, newPassword);

    if (res && res.EC === 0) {
      notification.success({
        message: "FORGOT PASSWORD",
        description: res.EM
      });
      navigate("/login");
    } else {
      notification.error({
        message: "FORGOT PASSWORD",
        description: res?.EM ?? "error"
      })
    }
  };

  return (
    <Row justify={"center"} style={{ marginTop: "30px" }}>
      <Col xs={24} md={16} lg={8}>
        <fieldset style={{
          padding: "15px",
          margin: "5px",
          border: "1px solid #ccc",
          borderRadius: "5px"
        }}>
          <legend>Quên Mật Khẩu</legend>
          <Form
            name="basic"
            onFinish={onFinish}
            autoComplete="off"
            layout="vertical"
          >
            <Form.Item
              label="Email"
              name="email"
              rules={[
                {
                  required: true,
                  message: 'Please input your email!',
                },
              ]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Mật Khẩu Mới"
              name="newPassword"
              rules={[
                {
                  required: true,
                  message: 'Please input your new password!',
                },
              ]}
            >
              <Input.Password />
            </Form.Item>

            <Form.Item
            >
              <Button type="primary" htmlType="submit">
                Đặt Lại Mật Khẩu
              </Button>
            </Form.Item>
          </Form>
          <Link to={"/"}><ArrowLeftOutlined /> Quay lại trang chủ</Link>
          <Divider />
          <div style={{ textAlign: "center" }}>
            Nhớ mật khẩu? <Link to={"/login"}>Đăng nhập</Link>
          </div>
        </fieldset>
      </Col>
    </Row>
  )
}

export default ForgotPasswordPage;
