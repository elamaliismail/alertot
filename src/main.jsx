import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import PageSkeleton from './components/PageSkeleton.jsx';
import './index.css';

const Dashboard = React.lazy(() => import('./pages/Dashboard.jsx'));
const Products = React.lazy(() => import('./pages/Products.jsx'));
const AddProduct = React.lazy(() => import('./pages/AddProduct.jsx'));
const Alerts = React.lazy(() => import('./pages/Alerts.jsx'));
const Supplier = React.lazy(() => import('./pages/Supplier.jsx'));

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorBoundary />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'products', element: <Products /> },
      { path: 'products/new', element: <AddProduct /> },
      { path: 'alerts', element: <Alerts /> },
      { path: 'supplier', element: <Supplier /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Suspense fallback={<PageSkeleton />}>
      <RouterProvider router={router} />
    </Suspense>
  </React.StrictMode>,
);
