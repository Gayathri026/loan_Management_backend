import AuthLayout from '../layouts/AuthLayout';
import AppLayout from '../layouts/AppLayout';
import ProtectedRoute from '../components/ProtectedRoute';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ForgotPasswordPage from '../pages/ForgotPasswordPage';
import UserDashboardPage from '../pages/UserDashboardPage';
import ApplyLoanPage from '../pages/ApplyLoanPage';
import MyLoansPage from '../pages/MyLoansPage';
import EmiSchedulePage from '../pages/EmiSchedulePage';
import PaymentPage from '../pages/PaymentPage';
import TransactionsPage from '../pages/TransactionsPage';
import ProfilePage from '../pages/ProfilePage';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import AdminUsersPage from '../pages/admin/AdminUsersPage';
import AdminLoansPage from '../pages/admin/AdminLoansPage';
import AdminApprovalsPage from '../pages/admin/AdminApprovalsPage';
import AdminRevenuePage from '../pages/admin/AdminRevenuePage';
import AdminEmiMonitoringPage from '../pages/admin/AdminEmiMonitoringPage';

export const appRoutes = [
  {
    path: '/',
    element: <AuthLayout />,
    children: [
      { index: true, element: <LoginPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'forgot-password', element: <ForgotPasswordPage /> }
    ]
  },
  {
    path: '/app',
    element: <ProtectedRoute><AppLayout /></ProtectedRoute>,
    children: [
      { path: 'dashboard', element: <UserDashboardPage /> },
      { path: 'apply-loan', element: <ApplyLoanPage /> },
      { path: 'my-loans', element: <MyLoansPage /> },
      { path: 'emi-schedule', element: <EmiSchedulePage /> },
      { path: 'make-payment', element: <PaymentPage /> },
      { path: 'transactions', element: <TransactionsPage /> },
      { path: 'profile', element: <ProfilePage /> }
    ]
  },
  {
    path: '/admin',
    element: <ProtectedRoute role="ADMIN"><AppLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <AdminDashboardPage /> },
      { path: 'users', element: <AdminUsersPage /> },
      { path: 'loans', element: <AdminLoansPage /> },
      { path: 'approvals', element: <AdminApprovalsPage /> },
      { path: 'revenue', element: <AdminRevenuePage /> },
      { path: 'emi-monitoring', element: <AdminEmiMonitoringPage /> }
    ]
  }
];
