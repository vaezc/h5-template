import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div style={{
      padding: '40px 20px',
      textAlign: 'center',
      minHeight: '50vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <h1 style={{ fontSize: '6rem', margin: '0', color: '#ccc' }}>404</h1>
      <h2 style={{ margin: '20px 0' }}>页面未找到</h2>
      <p style={{ color: '#666', marginBottom: '30px' }}>
        抱歉，您访问的页面不存在。
      </p>

      <Link
        to="/"
        style={{
          display: 'inline-block',
          backgroundColor: '#1890ff',
          color: 'white',
          textDecoration: 'none',
          padding: '12px 24px',
          borderRadius: '4px',
          transition: 'background-color 0.3s'
        }}
      >
        返回首页
      </Link>
    </div>
  );
};

export default NotFound;