import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>About Page</h1>
      <p>这是关于页面，展示了 React Router 的使用。</p>

      <div style={{ margin: '20px 0' }}>
        <h2>技术栈</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li>✅ React 19.1.1</li>
          <li>✅ TypeScript</li>
          <li>✅ Vite</li>
          <li>✅ React Router</li>
          <li>✅ Less</li>
          <li>✅ CSS Modules</li>
        </ul>
      </div>

      <nav>
        <Link to="/">← Back to Home</Link> |{' '}
        <Link to="/contact">Go to Contact</Link>
      </nav>
    </div>
  );
};

export default About;