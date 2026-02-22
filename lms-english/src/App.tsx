import { RouterProvider } from 'react-router-dom';
import { ConfigProvider, Spin } from 'antd';
import { router } from '@/routes';
import { useLoadingState } from '@/lib/store/loading';

function App() {
  const spinning = useLoadingState();

  return (
    <ConfigProvider>
      <Spin spinning={spinning} fullscreen tip="Đang xử lý..." />

      <RouterProvider router={router} />
    </ConfigProvider>
  );
}

export default App;
