import { Routes, Route, Navigate } from 'react-router-dom';

import LoginPage from '../pages/auth/LoginPage';
import SignupPage from '../pages/auth/SignupPage';

import HomePage from '../pages/guest/HomePage';
import HotelListPage from '../pages/guest/HotelListPage';
import HotelDetailPage from '../pages/guest/HotelDetailPage';
import CartPage from '../pages/guest/CartPage';
import CheckoutPage from '../pages/guest/CheckoutPage';
import BookingConfirmationPage from '../pages/guest/BookingConfirmationPage';
import BookingHistoryPage from '../pages/guest/BookingHistoryPage';
import ItineraryPage from '../pages/guest/ItineraryPage';

import DashboardPage from '../pages/admin/DashboardPage';
import HotelsManagementPage from '../pages/admin/HotelsManagementPage';
import AddHotelPage from '../pages/admin/AddHotelPage';
import BookingsManagementPage from '../pages/admin/BookingsManagementPage';
import ReportsPage from '../pages/admin/ReportsPage';
import UsersManagementPage from '../pages/admin/UsersManagementPage';

import ProtectedRoute from '../guards/ProtectedRoute';
import AdminRoute from '../guards/AdminRoute';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/guest/home" />} />

      <Route path="/auth/login" element={<LoginPage />} />
      <Route path="/auth/signup" element={<SignupPage />} />

      <Route path="/guest/home" element={<HomePage />} />
      <Route path="/guest/search" element={<HotelListPage />} />
      <Route
        path="/guest/hotels/:id"
        element={
          <ProtectedRoute>
            <HotelDetailPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/guest/cart"
        element={
          <ProtectedRoute>
            <CartPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/guest/checkout"
        element={
          <ProtectedRoute>
            <CheckoutPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/guest/booking-confirmation/:id"
        element={
          <ProtectedRoute>
            <BookingConfirmationPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/guest/bookings"
        element={
          <ProtectedRoute>
            <BookingHistoryPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/guest/itinerary"
        element={
          <ProtectedRoute>
            <ItineraryPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/dashboard"
        element={
          <AdminRoute>
            <DashboardPage />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/hotels"
        element={
          <AdminRoute>
            <HotelsManagementPage />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/add-hotel"
        element={
          <AdminRoute>
            <AddHotelPage />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/bookings"
        element={
          <AdminRoute>
            <BookingsManagementPage />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/reports"
        element={
          <AdminRoute>
            <ReportsPage />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <AdminRoute>
            <UsersManagementPage />
          </AdminRoute>
        }
      />

      <Route path="*" element={<Navigate to="/guest/home" />} />
    </Routes>
  );
}
