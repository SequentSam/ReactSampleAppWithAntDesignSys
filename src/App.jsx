
import { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Button, Layout, Menu } from 'antd';
import { HomeOutlined, InfoCircleOutlined } from '@ant-design/icons';
import 'antd/dist/reset.css';
import './App.css';

const { Header, Content, Footer } = Layout;

function Home() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ padding: 24 }}>
      <h2>Home</h2>
      <Button type="primary" onClick={() => setCount(count + 1)}>
        AntD Button: count is {count}
      </Button>
    </div>
  );
}

function About() {
  return (
    <div style={{ padding: 24 }}>
      <h2>About</h2>
      <p>This is a sample page using Ant Design v6 and React Router v6.</p>
    </div>
  );
}

function App() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header>
        <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['home']}>
          <Menu.Item key="home" icon={<HomeOutlined />}>
            <Link to="/">Home</Link>
          </Menu.Item>
          <Menu.Item key="about" icon={<InfoCircleOutlined />}>
            <Link to="/about">About</Link>
          </Menu.Item>
        </Menu>
      </Header>
      <Content style={{ padding: '24px 48px', flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        React + Ant Design v6 + React Router v6
      </Footer>
    </Layout>
  );
}

export default App;
