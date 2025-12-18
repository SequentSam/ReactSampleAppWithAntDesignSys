import { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Button, Layout, Menu, Splitter } from 'antd';
import { HomeOutlined, InfoCircleOutlined, AppstoreOutlined } from '@ant-design/icons';
import { HelloLibrary } from 'component-library';
import * as React from 'react';
import 'antd/dist/reset.css';
import './App.css';

const { Footer } = Layout;
const { Panel } = Splitter;

function Home() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ padding: 24 }}>
      <h2>Home</h2>
      <Button type="primary" onClick={() => setCount(count + 1)}>
        AntD Button: count is {count}
      </Button>
      <HelloLibrary />
    </div>
  );
}


function LibraryDemo() {
  return (
    <div style={{ padding: 24 }}>
      <h2>Component Library Demo</h2>
      <HelloLibrary />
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
      <Splitter style={{ height: '100vh' }} >
        <Panel min={180} max={320} defaultSize={220} collapsible={{ start: true, end: true, showCollapsibleIcon: true }}>
          <Menu
            mode="inline"
            defaultSelectedKeys={['home']}
            style={{ height: '100%', borderRight: 0 }}
          >
            <Menu.Item key="home" icon={<HomeOutlined />}>
              <Link to="/">Home</Link>
            </Menu.Item>
            <Menu.Item key="about" icon={<InfoCircleOutlined />}>
              <Link to="/about">About</Link>
            </Menu.Item>
            <Menu.Item key="library" icon={<AppstoreOutlined />}>
              <Link to="/library">Library Demo</Link>
            </Menu.Item>
          </Menu>
        </Panel>
        <Panel min={200} style={{ padding: '24px 48px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/library" element={<LibraryDemo />} />
          </Routes>
        </Panel>
      </Splitter>
      <Footer style={{ textAlign: 'center' }}>
        React + Ant Design v6 + React Router v6
      </Footer>
    </Layout>
  );
}

export default App;
