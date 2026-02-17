import { CVProvider } from './context/CVContext'
import MainLayout from './components/Layout/MainLayout'
import { ConfigProvider } from 'antd'

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1890ff',
          borderRadius: 6,
          fontFamily: 'Inter, sans-serif',
        },
      }}
    >
      <CVProvider>
        <MainLayout />
      </CVProvider>
    </ConfigProvider>
  )
}

export default App
