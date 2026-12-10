-- =====================================================
-- SEED DATA FOR BENXERE - VIETNAM BUS BOOKING SYSTEM
-- Date: April 20, 2026
-- =====================================================

SET FOREIGN_KEY_CHECKS = 0;

-- Clear all existing data
TRUNCATE TABLE chat_messages;
TRUNCATE TABLE notifications;
TRUNCATE TABLE attendances;
TRUNCATE TABLE leave_requests;
TRUNCATE TABLE schedule_issues;
TRUNCATE TABLE booking_seats;
TRUNCATE TABLE bookings;
TRUNCATE TABLE payments;
TRUNCATE TABLE seats;
TRUNCATE TABLE schedules_locations;
TRUNCATE TABLE schedules;
TRUNCATE TABLE ratings;
TRUNCATE TABLE bus_images;
TRUNCATE TABLE buses;
TRUNCATE TABLE routes;
TRUNCATE TABLE locations;
TRUNCATE TABLE coupons;
TRUNCATE TABLE promo_codes;
TRUNCATE TABLE otp_tokens;
TRUNCATE TABLE statistics;
TRUNCATE TABLE users;
TRUNCATE TABLE permissions;
TRUNCATE TABLE roles;

SET FOREIGN_KEY_CHECKS = 1;

-- =====================================================
-- 1. ROLES
-- =====================================================
INSERT INTO roles (id, name, description) VALUES
(1, 'ADMIN', 'Quản trị viên hệ thống'),
(2, 'MANAGER', 'Quản lý'),
(3, 'BUS_OWNER', 'Chủ xe'),
(4, 'DRIVER', 'Tài xế'),
(5, 'ASSISTANT_DRIVER', 'Phụ xe'),
(6, 'CUSTOMER_CARE', 'Chăm sóc khách hàng'),
(7, 'STAFF', 'Nhân viên'),
(8, 'CUSTOMER', 'Khách hàng');

-- =====================================================
-- 2. USERS (password login disabled for seed accounts)
-- =====================================================

-- Admin & Manager
INSERT INTO users (user_id, first_name, last_name, email, phone_number, password_hash, role_id, status, created_at) VALUES
(1, 'Admin', 'Hệ thống', 'admin@benxere.vn', '0900000001', '!disabled', 1, 'ACTIVE', NOW()),
(2, 'Nguyễn Văn', 'Quản lý', 'manager@benxere.vn', '0900000002', '!disabled', 2, 'ACTIVE', NOW());

-- Bus Owners
INSERT INTO users (user_id, first_name, last_name, email, phone_number, password_hash, role_id, status, created_at) VALUES
(3, 'Trần Minh', 'Tuấn', 'owner.phuongtrang@benxere.vn', '0911111111', '!disabled', 3, 'ACTIVE', NOW()),
(4, 'Lê Thị', 'Hương', 'owner.mailinh@benxere.vn', '0922222222', '!disabled', 3, 'ACTIVE', NOW()),
(5, 'Phạm Văn', 'Cường', 'owner.thanhbuoi@benxere.vn', '0933333333', '!disabled', 3, 'ACTIVE', NOW());

-- Drivers
INSERT INTO users (user_id, first_name, last_name, email, phone_number, password_hash, role_id, status, manager_id, created_at) VALUES
(10, 'Nguyễn Văn', 'Tài', 'driver.nguyentai@benxere.vn', '0940000001', '!disabled', 4, 'ACTIVE', 3, NOW()),
(11, 'Trần Văn', 'Minh', 'driver.tranminh@benxere.vn', '0940000002', '!disabled', 4, 'ACTIVE', 3, NOW()),
(12, 'Phạm Quốc', 'Dũng', 'driver.phamdung@benxere.vn', '0940000003', '!disabled', 4, 'ACTIVE', 3, NOW()),
(13, 'Hoàng Văn', 'Sơn', 'driver.hoangson@benxere.vn', '0940000004', '!disabled', 4, 'ACTIVE', 4, NOW()),
(14, 'Lê Minh', 'Tuấn', 'driver.letuan@benxere.vn', '0940000005', '!disabled', 4, 'ACTIVE', 4, NOW()),
(15, 'Võ Văn', 'Hùng', 'driver.vohung@benxere.vn', '0940000006', '!disabled', 4, 'ACTIVE', 5, NOW()),
(16, 'Đặng Minh', 'Khánh', 'driver.dangkhanh@benxere.vn', '0940000007', '!disabled', 4, 'ACTIVE', 5, NOW());

-- Assistant Drivers
INSERT INTO users (user_id, first_name, last_name, email, phone_number, password_hash, role_id, status, manager_id, created_at) VALUES
(20, 'Nguyễn Thị', 'Lan', 'assistant.nguyenlan@benxere.vn', '0950000001', '!disabled', 5, 'ACTIVE', 3, NOW()),
(21, 'Trần Văn', 'Hùng', 'assistant.tranhung@benxere.vn', '0950000002', '!disabled', 5, 'ACTIVE', 3, NOW()),
(22, 'Phạm Thị', 'Mai', 'assistant.phammai@benxere.vn', '0950000003', '!disabled', 5, 'ACTIVE', 4, NOW()),
(23, 'Lê Văn', 'Đức', 'assistant.leduc@benxere.vn', '0950000004', '!disabled', 5, 'ACTIVE', 5, NOW());

-- Customer Care
INSERT INTO users (user_id, first_name, last_name, email, phone_number, password_hash, role_id, status, manager_id, work_start_time, work_end_time, created_at) VALUES
(30, 'Nguyễn Thị', 'Hương', 'cskh.huong@benxere.vn', '0960000001', '!disabled', 6, 'ACTIVE', 3, '07:00:00', '15:00:00', NOW()),
(31, 'Trần Minh', 'Thảo', 'cskh.thao@benxere.vn', '0960000002', '!disabled', 6, 'ACTIVE', 3, '15:00:00', '23:00:00', NOW()),
(32, 'Phạm Văn', 'Nam', 'cskh.nam@benxere.vn', '0960000003', '!disabled', 6, 'ACTIVE', 4, '07:00:00', '15:00:00', NOW()),
(33, 'Lê Thị', 'Yến', 'cskh.yen@benxere.vn', '0960000004', '!disabled', 6, 'ACTIVE', 5, '07:00:00', '15:00:00', NOW());

-- Staff
INSERT INTO users (user_id, first_name, last_name, email, phone_number, password_hash, role_id, status, created_at) VALUES
(40, 'Hoàng Thị', 'Bình', 'staff.binh@benxere.vn', '0970000001', '!disabled', 7, 'ACTIVE', NOW());

-- Customers
INSERT INTO users (user_id, first_name, last_name, email, phone_number, password_hash, role_id, status, created_at) VALUES
(100, 'Nguyễn Văn', 'An', 'customer.an@gmail.com', '0981000001', '!disabled', 8, 'ACTIVE', NOW()),
(101, 'Trần Thị', 'Bình', 'customer.binh@gmail.com', '0981000002', '!disabled', 8, 'ACTIVE', NOW()),
(102, 'Phạm Minh', 'Châu', 'customer.chau@gmail.com', '0981000003', '!disabled', 8, 'ACTIVE', NOW()),
(103, 'Lê Văn', 'Dũng', 'customer.dung@gmail.com', '0981000004', '!disabled', 8, 'ACTIVE', NOW()),
(104, 'Võ Thị', 'Hà', 'customer.ha@gmail.com', '0981000005', '!disabled', 8, 'ACTIVE', NOW());

-- =====================================================
-- 3. LOCATIONS
-- =====================================================
INSERT INTO locations (location_id, name, created_at) VALUES
(1, 'Bến xe Miền Đông - TP.HCM', NOW()),
(2, 'Bến xe Miền Tây - TP.HCM', NOW()),
(3, 'Sân bay Tân Sơn Nhất - TP.HCM', NOW()),
(4, 'Ngã tư Ga - Q.3, TP.HCM', NOW()),
(5, 'Cầu Rạch Miễu - TP.HCM', NOW()),
(10, 'Bến xe Mỹ Đình - Hà Nội', NOW()),
(11, 'Bến xe Giáp Bát - Hà Nội', NOW()),
(12, 'Sân bay Nội Bài - Hà Nội', NOW()),
(13, 'Hồ Gươm - Hà Nội', NOW()),
(20, 'Bến xe Đà Lạt', NOW()),
(21, 'Chợ Đà Lạt', NOW()),
(22, 'Quảng trường Lâm Viên - Đà Lạt', NOW()),
(30, 'Bến xe Nha Trang', NOW()),
(31, 'Bãi biển Nha Trang', NOW()),
(32, 'Vinpearl Nha Trang', NOW()),
(40, 'Bến xe Phú Quốc', NOW()),
(41, 'Sân bay Phú Quốc', NOW()),
(42, 'Bãi Sao - Phú Quốc', NOW()),
(50, 'Bến xe Vũng Tàu', NOW()),
(51, 'Bãi Sau - Vũng Tàu', NOW()),
(60, 'Bến xe Cần Thơ', NOW()),
(61, 'Bến Ninh Kiều - Cần Thơ', NOW()),
(70, 'Bến xe Huế', NOW()),
(71, 'Đại nội Huế', NOW()),
(80, 'Bến xe Đà Nẵng', NOW()),
(81, 'Bãi biển Mỹ Khê - Đà Nẵng', NOW()),
(82, 'Sân bay Đà Nẵng', NOW()),
(90, 'Bến xe Sapa', NOW()),
(91, 'Nhà thờ Đá Sapa', NOW());

-- =====================================================
-- 4. ROUTES
-- =====================================================
INSERT INTO routes (route_id, origin, destination, distance_km, created_at) VALUES
(1, 'TP.HCM', 'Đà Lạt', 310, NOW()),
(2, 'TP.HCM', 'Nha Trang', 450, NOW()),
(3, 'TP.HCM', 'Phú Quốc', 380, NOW()),
(4, 'TP.HCM', 'Vũng Tàu', 125, NOW()),
(5, 'TP.HCM', 'Cần Thơ', 170, NOW()),
(6, 'TP.HCM', 'Hà Nội', 1720, NOW()),
(10, 'Hà Nội', 'Đà Lạt', 1550, NOW()),
(11, 'Hà Nội', 'Sapa', 315, NOW()),
(12, 'Hà Nội', 'Đà Nẵng', 760, NOW()),
(13, 'Hà Nội', 'Huế', 660, NOW()),
(20, 'Đà Lạt', 'TP.HCM', 310, NOW()),
(21, 'Đà Lạt', 'Nha Trang', 210, NOW()),
(30, 'Nha Trang', 'TP.HCM', 450, NOW()),
(31, 'Nha Trang', 'Đà Lạt', 210, NOW()),
(40, 'Đà Nẵng', 'Huế', 100, NOW()),
(41, 'Đà Nẵng', 'Hà Nội', 760, NOW()),
(42, 'Huế', 'Hà Nội', 660, NOW()),
(43, 'Sapa', 'Hà Nội', 315, NOW());

-- =====================================================
-- 5. BUSES
-- =====================================================
INSERT INTO buses (bus_id, bus_number, bus_type, capacity, company_name, owner_id, created_at) VALUES
(1, '51B-12345', 'Sleeper', 40, 'Phương Trang', 3, NOW()),
(2, '51B-12346', 'Sleeper', 40, 'Phương Trang', 3, NOW()),
(3, '51B-12347', 'Seater', 45, 'Phương Trang', 3, NOW()),
(4, '51B-12348', 'AC', 40, 'Phương Trang', 3, NOW()),
(5, '51B-12349', 'Sleeper', 40, 'Phương Trang', 3, NOW()),
(6, '51B-23456', 'Sleeper', 40, 'Mai Linh Express', 4, NOW()),
(7, '51B-23457', 'Sleeper', 40, 'Mai Linh Express', 4, NOW()),
(8, '51B-23458', 'Seater', 45, 'Mai Linh Express', 4, NOW()),
(9, '51B-34567', 'Sleeper', 40, 'Thành Bưởi', 5, NOW()),
(10, '51B-34568', 'Sleeper', 40, 'Thành Bưởi', 5, NOW()),
(11, '51B-34569', 'AC', 40, 'Thành Bưởi', 5, NOW());

-- =====================================================
-- 6. SCHEDULES
-- =====================================================

-- TP.HCM -> Đà Lạt
INSERT INTO schedules (schedule_id, bus_id, driver_id, second_driver_id, assistant_id, route_id, departure_time, arrival_time, price_per_seat, status, created_at) VALUES
(1, 1, 10, NULL, 20, 1, '2026-04-20 07:00:00', '2026-04-20 13:00:00', 280000, 'SCHEDULED', NOW()),
(2, 1, 10, NULL, 20, 1, '2026-04-20 21:00:00', '2026-04-21 03:00:00', 320000, 'SCHEDULED', NOW()),
(3, 2, 11, NULL, 21, 1, '2026-04-20 08:00:00', '2026-04-20 14:00:00', 280000, 'SCHEDULED', NOW()),
(4, 2, 11, NULL, 21, 1, '2026-04-20 22:00:00', '2026-04-21 04:00:00', 320000, 'SCHEDULED', NOW()),
(5, 1, 10, NULL, 20, 1, '2026-04-21 07:00:00', '2026-04-21 13:00:00', 280000, 'SCHEDULED', NOW()),
(6, 1, 10, NULL, 20, 1, '2026-04-21 21:00:00', '2026-04-22 03:00:00', 320000, 'SCHEDULED', NOW()),
(7, 2, 11, NULL, 21, 1, '2026-04-22 07:00:00', '2026-04-22 13:00:00', 280000, 'SCHEDULED', NOW()),
(8, 2, 11, NULL, 21, 1, '2026-04-22 22:00:00', '2026-04-23 04:00:00', 320000, 'SCHEDULED', NOW());

-- TP.HCM -> Nha Trang
INSERT INTO schedules (schedule_id, bus_id, driver_id, second_driver_id, assistant_id, route_id, departure_time, arrival_time, price_per_seat, status, created_at) VALUES
(10, 3, 12, NULL, 20, 2, '2026-04-20 07:00:00', '2026-04-20 14:00:00', 350000, 'SCHEDULED', NOW()),
(11, 3, 12, NULL, 20, 2, '2026-04-20 20:00:00', '2026-04-21 03:00:00', 380000, 'SCHEDULED', NOW()),
(12, 4, 10, NULL, 21, 2, '2026-04-21 07:00:00', '2026-04-21 14:00:00', 350000, 'SCHEDULED', NOW()),
(13, 4, 10, NULL, 21, 2, '2026-04-21 20:00:00', '2026-04-22 03:00:00', 380000, 'SCHEDULED', NOW());

-- TP.HCM -> Vũng Tàu
INSERT INTO schedules (schedule_id, bus_id, driver_id, second_driver_id, assistant_id, route_id, departure_time, arrival_time, price_per_seat, status, created_at) VALUES
(20, 5, 11, NULL, 20, 4, '2026-04-20 06:00:00', '2026-04-20 09:00:00', 120000, 'SCHEDULED', NOW()),
(21, 5, 11, NULL, 20, 4, '2026-04-20 08:00:00', '2026-04-20 11:00:00', 120000, 'SCHEDULED', NOW()),
(22, 5, 11, NULL, 20, 4, '2026-04-20 10:00:00', '2026-04-20 13:00:00', 120000, 'SCHEDULED', NOW()),
(23, 5, 11, NULL, 20, 4, '2026-04-20 14:00:00', '2026-04-20 17:00:00', 120000, 'SCHEDULED', NOW()),
(24, 5, 11, NULL, 20, 4, '2026-04-20 16:00:00', '2026-04-20 19:00:00', 120000, 'SCHEDULED', NOW()),
(25, 5, 11, NULL, 20, 4, '2026-04-21 06:00:00', '2026-04-21 09:00:00', 120000, 'SCHEDULED', NOW());

-- TP.HCM -> Cần Thơ
INSERT INTO schedules (schedule_id, bus_id, driver_id, second_driver_id, assistant_id, route_id, departure_time, arrival_time, price_per_seat, status, created_at) VALUES
(30, 6, 13, NULL, 22, 5, '2026-04-20 05:00:00', '2026-04-20 09:00:00', 180000, 'SCHEDULED', NOW()),
(31, 6, 13, NULL, 22, 5, '2026-04-20 07:00:00', '2026-04-20 11:00:00', 180000, 'SCHEDULED', NOW()),
(32, 7, 14, NULL, 22, 5, '2026-04-20 13:00:00', '2026-04-20 17:00:00', 180000, 'SCHEDULED', NOW()),
(33, 7, 14, NULL, 22, 5, '2026-04-20 15:00:00', '2026-04-20 19:00:00', 180000, 'SCHEDULED', NOW());

-- TP.HCM -> Hà Nội
INSERT INTO schedules (schedule_id, bus_id, driver_id, second_driver_id, assistant_id, route_id, departure_time, arrival_time, price_per_seat, status, created_at) VALUES
(40, 9, 15, 16, 23, 6, '2026-04-20 12:00:00', '2026-04-21 12:00:00', 1200000, 'SCHEDULED', NOW()),
(41, 9, 15, 16, 23, 6, '2026-04-21 12:00:00', '2026-04-22 12:00:00', 1200000, 'SCHEDULED', NOW()),
(42, 10, 16, 15, 23, 6, '2026-04-20 18:00:00', '2026-04-21 18:00:00', 1100000, 'SCHEDULED', NOW());

-- Hà Nội -> Sapa
INSERT INTO schedules (schedule_id, bus_id, driver_id, second_driver_id, assistant_id, route_id, departure_time, arrival_time, price_per_seat, status, created_at) VALUES
(50, 11, 15, NULL, 23, 11, '2026-04-20 06:00:00', '2026-04-20 12:00:00', 320000, 'SCHEDULED', NOW()),
(51, 11, 15, NULL, 23, 11, '2026-04-20 22:00:00', '2026-04-21 04:00:00', 350000, 'SCHEDULED', NOW()),
(52, 11, 16, NULL, 23, 11, '2026-04-21 06:00:00', '2026-04-21 12:00:00', 320000, 'SCHEDULED', NOW());

-- Đà Lạt -> TP.HCM
INSERT INTO schedules (schedule_id, bus_id, driver_id, second_driver_id, assistant_id, route_id, departure_time, arrival_time, price_per_seat, status, created_at) VALUES
(60, 1, 10, NULL, 20, 20, '2026-04-20 06:00:00', '2026-04-20 12:00:00', 280000, 'SCHEDULED', NOW()),
(61, 1, 10, NULL, 20, 20, '2026-04-20 14:00:00', '2026-04-20 20:00:00', 280000, 'SCHEDULED', NOW()),
(62, 2, 11, NULL, 21, 20, '2026-04-21 06:00:00', '2026-04-21 12:00:00', 280000, 'SCHEDULED', NOW());

-- =====================================================
-- 7. SCHEDULES_LOCATIONS
-- =====================================================
INSERT INTO schedules_locations (id, schedule_id, location_id, detail, created_at) VALUES
(1, 1, 1, 'Điểm đón chính - Bến xe Miền Đông', NOW()),
(2, 1, 3, 'Đón tại sân bay Tân Sơn Nhất', NOW()),
(3, 1, 20, 'Điểm trả chính - Bến xe Đà Lạt', NOW()),
(4, 1, 22, 'Trả tại Quảng trường Lâm Viên', NOW()),
(5, 2, 1, 'Điểm đón chính', NOW()),
(6, 2, 20, 'Điểm trả chính', NOW()),
(7, 3, 1, 'Điểm đón chính', NOW()),
(8, 3, 20, 'Điểm trả chính', NOW()),
(9, 4, 1, 'Điểm đón chính', NOW()),
(10, 4, 20, 'Điểm trả chính', NOW()),
(11, 10, 1, 'Điểm đón chính', NOW()),
(12, 10, 30, 'Điểm trả chính - Bến xe Nha Trang', NOW()),
(13, 10, 31, 'Trả gần bãi biển Nha Trang', NOW()),
(14, 11, 1, 'Điểm đón chính', NOW()),
(15, 11, 30, 'Điểm trả chính', NOW()),
(20, 20, 1, 'Điểm đón chính', NOW()),
(21, 20, 50, 'Điểm trả chính - Bến xe Vũng Tàu', NOW()),
(22, 21, 1, 'Điểm đón chính', NOW()),
(23, 21, 50, 'Điểm trả chính', NOW()),
(24, 22, 1, 'Điểm đón chính', NOW()),
(25, 22, 51, 'Trả tại Bãi Sau', NOW()),
(26, 23, 1, 'Điểm đón chính', NOW()),
(27, 23, 50, 'Điểm trả chính', NOW()),
(28, 24, 1, 'Điểm đón chính', NOW()),
(29, 24, 50, 'Điểm trả chính', NOW()),
(30, 25, 1, 'Điểm đón chính', NOW()),
(31, 25, 50, 'Điểm trả chính', NOW()),
(40, 30, 2, 'Đón tại bến xe Miền Tây', NOW()),
(41, 30, 60, 'Điểm trả chính - Bến xe Cần Thơ', NOW()),
(42, 30, 61, 'Trả tại bến Ninh Kiều', NOW()),
(43, 31, 2, 'Đón tại bến xe Miền Tây', NOW()),
(44, 31, 60, 'Điểm trả chính', NOW()),
(45, 32, 2, 'Đón tại bến xe Miền Tây', NOW()),
(46, 32, 60, 'Điểm trả chính', NOW()),
(47, 33, 2, 'Đón tại bến xe Miền Tây', NOW()),
(48, 33, 60, 'Điểm trả chính', NOW()),
(50, 40, 1, 'Điểm đón chính - Bến xe Miền Đông', NOW()),
(51, 40, 10, 'Trả tại bến Mỹ Đình', NOW()),
(52, 40, 12, 'Trả tại sân bay Nội Bài (+50.000đ)', NOW()),
(53, 41, 1, 'Điểm đón chính', NOW()),
(54, 41, 10, 'Trả tại bến Mỹ Đình', NOW()),
(55, 42, 1, 'Điểm đón chính', NOW()),
(56, 42, 10, 'Trả tại bến Mỹ Đình', NOW()),
(60, 50, 10, 'Đón tại bến Mỹ Đình', NOW()),
(61, 50, 90, 'Trả tại bến xe Sapa', NOW()),
(62, 50, 91, 'Trả tại Nhà thờ Đá', NOW()),
(63, 51, 10, 'Đón tại bến Mỹ Đình', NOW()),
(64, 51, 90, 'Trả tại bến xe Sapa', NOW()),
(65, 52, 10, 'Đón tại bến Mỹ Đình', NOW()),
(66, 52, 90, 'Trả tại bến xe Sapa', NOW()),
(70, 60, 20, 'Đón tại bến xe Đà Lạt', NOW()),
(71, 60, 1, 'Trả tại bến xe Miền Đông', NOW()),
(72, 61, 20, 'Đón tại bến xe Đà Lạt', NOW()),
(73, 61, 1, 'Trả tại bến xe Miền Đông', NOW()),
(74, 62, 20, 'Đón tại bến xe Đà Lạt', NOW()),
(75, 62, 1, 'Trả tại bến xe Miền Đông', NOW());

-- =====================================================
-- 8. SEATS - Generated for all schedules
-- =====================================================

-- Schedule 1-8: Sleeper 40 seats each
INSERT INTO seats (schedule_id, seat_number, is_booked, passenger_status)
SELECT s.schedule_id, 
       CASE 
         WHEN n < 10 THEN CONCAT('A', n)
         WHEN n < 20 THEN CONCAT('B', n-9)
         WHEN n < 30 THEN CONCAT('C', n-19)
         ELSE CONCAT('D', n-29)
       END,
       FALSE, 'AVAILABLE'
FROM (SELECT 1 as n UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9 UNION SELECT 10
      UNION SELECT 11 UNION SELECT 12 UNION SELECT 13 UNION SELECT 14 UNION SELECT 15 UNION SELECT 16 UNION SELECT 17 UNION SELECT 18 UNION SELECT 19 UNION SELECT 20
      UNION SELECT 21 UNION SELECT 22 UNION SELECT 23 UNION SELECT 24 UNION SELECT 25 UNION SELECT 26 UNION SELECT 27 UNION SELECT 28 UNION SELECT 29 UNION SELECT 30
      UNION SELECT 31 UNION SELECT 32 UNION SELECT 33 UNION SELECT 34 UNION SELECT 35 UNION SELECT 36 UNION SELECT 37 UNION SELECT 38 UNION SELECT 39 UNION SELECT 40) nums
CROSS JOIN (SELECT 1 as schedule_id UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8) s;

-- Schedule 10-13: Seater 45 seats each
INSERT INTO seats (schedule_id, seat_number, is_booked, passenger_status)
SELECT s.schedule_id,
       CONCAT(FLOOR((n-1)/4)+1, 
              CASE (n-1)%4 WHEN 0 THEN 'A' WHEN 1 THEN 'B' WHEN 2 THEN 'C' ELSE 'D' END),
       FALSE, 'AVAILABLE'
FROM (SELECT 1 as n UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9 UNION SELECT 10
      UNION SELECT 11 UNION SELECT 12 UNION SELECT 13 UNION SELECT 14 UNION SELECT 15 UNION SELECT 16 UNION SELECT 17 UNION SELECT 18 UNION SELECT 19 UNION SELECT 20
      UNION SELECT 21 UNION SELECT 22 UNION SELECT 23 UNION SELECT 24 UNION SELECT 25 UNION SELECT 26 UNION SELECT 27 UNION SELECT 28 UNION SELECT 29 UNION SELECT 30
      UNION SELECT 31 UNION SELECT 32 UNION SELECT 33 UNION SELECT 34 UNION SELECT 35 UNION SELECT 36 UNION SELECT 37 UNION SELECT 38 UNION SELECT 39 UNION SELECT 40
      UNION SELECT 41 UNION SELECT 42 UNION SELECT 43 UNION SELECT 44 UNION SELECT 45) nums
CROSS JOIN (SELECT 10 as schedule_id UNION SELECT 11 UNION SELECT 12 UNION SELECT 13) s;

-- Schedule 20-25: Sleeper 40 seats each
INSERT INTO seats (schedule_id, seat_number, is_booked, passenger_status)
SELECT s.schedule_id, 
       CASE 
         WHEN n < 10 THEN CONCAT('A', n)
         WHEN n < 20 THEN CONCAT('B', n-9)
         WHEN n < 30 THEN CONCAT('C', n-19)
         ELSE CONCAT('D', n-29)
       END,
       FALSE, 'AVAILABLE'
FROM (SELECT 1 as n UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9 UNION SELECT 10
      UNION SELECT 11 UNION SELECT 12 UNION SELECT 13 UNION SELECT 14 UNION SELECT 15 UNION SELECT 16 UNION SELECT 17 UNION SELECT 18 UNION SELECT 19 UNION SELECT 20
      UNION SELECT 21 UNION SELECT 22 UNION SELECT 23 UNION SELECT 24 UNION SELECT 25 UNION SELECT{}
 26 UNION SELECT 27 UNION SELECT 28 UNION SELECT 29 UNION SELECT 30
      UNION SELECT 31 UNION SELECT 32 UNION SELECT 33 UNION SELECT 34 UNION SELECT 35 UNION SELECT 36 UNION SELECT 37 UNION SELECT 38 UNION SELECT 39 UNION SELECT 40) nums
CROSS JOIN (SELECT 20 as schedule_id UNION SELECT 21 UNION SELECT 22 UNION SELECT 23 UNION SELECT 24 UNION SELECT 25) s;

-- Schedule 30-33: Sleeper 40 seats each
INSERT INTO seats (schedule_id, seat_number, is_booked, passenger_status)
SELECT s.schedule_id, 
       CASE 
         WHEN n < 10 THEN CONCAT('A', n)
         WHEN n < 20 THEN CONCAT('B', n-9)
         WHEN n < 30 THEN CONCAT('C', n-19)
         ELSE CONCAT('D', n-29)
       END,
       FALSE, 'AVAILABLE'
FROM (SELECT 1 as n UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9 UNION SELECT 10
      UNION SELECT 11 UNION SELECT 12 UNION SELECT 13 UNION SELECT 14 UNION SELECT 15 UNION SELECT 16 UNION SELECT 17 UNION SELECT 18 UNION SELECT 19 UNION SELECT 20
      UNION SELECT 21 UNION SELECT 22 UNION SELECT 23 UNION SELECT 24 UNION SELECT 25 UNION SELECT 26 UNION SELECT 27 UNION SELECT 28 UNION SELECT 29 UNION SELECT 30
      UNION SELECT 31 UNION SELECT 32 UNION SELECT 33 UNION SELECT 34 UNION SELECT 35 UNION SELECT 36 UNION SELECT 37 UNION SELECT 38 UNION SELECT 39 UNION SELECT 40) nums
CROSS JOIN (SELECT 30 as schedule_id UNION SELECT 31 UNION SELECT 32 UNION SELECT 33) s;

-- Schedule 40-42: Sleeper 40 seats each
INSERT INTO seats (schedule_id, seat_number, is_booked, passenger_status)
SELECT s.schedule_id, 
       CASE 
         WHEN n < 10 THEN CONCAT('A', n)
         WHEN n < 20 THEN CONCAT('B', n-9)
         WHEN n < 30 THEN CONCAT('C', n-19)
         ELSE CONCAT('D', n-29)
       END,
       FALSE, 'AVAILABLE'
FROM (SELECT 1 as n UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9 UNION SELECT 10
      UNION SELECT 11 UNION SELECT 12 UNION SELECT 13 UNION SELECT 14 UNION SELECT 15 UNION SELECT 16 UNION SELECT 17 UNION SELECT 18 UNION SELECT 19 UNION SELECT 20
      UNION SELECT 21 UNION SELECT 22 UNION SELECT 23 UNION SELECT 24 UNION SELECT 25 UNION SELECT 26 UNION SELECT 27 UNION SELECT 28 UNION SELECT 29 UNION SELECT 30
      UNION SELECT 31 UNION SELECT 32 UNION SELECT 33 UNION SELECT 34 UNION SELECT 35 UNION SELECT 36 UNION SELECT 37 UNION SELECT 38 UNION SELECT 39 UNION SELECT 40) nums
CROSS JOIN (SELECT 40 as schedule_id UNION SELECT 41 UNION SELECT 42) s;

-- Schedule 50-52: AC 40 seats each
INSERT INTO seats (schedule_id, seat_number, is_booked, passenger_status)
SELECT s.schedule_id, 
       CASE 
         WHEN n < 10 THEN CONCAT('A', n)
         WHEN n < 20 THEN CONCAT('B', n-9)
         WHEN n < 30 THEN CONCAT('C', n-19)
         ELSE CONCAT('D', n-29)
       END,
       FALSE, 'AVAILABLE'
FROM (SELECT 1 as n UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9 UNION SELECT 10
      UNION SELECT 11 UNION SELECT 12 UNION SELECT 13 UNION SELECT 14 UNION SELECT 15 UNION SELECT 16 UNION SELECT 17 UNION SELECT 18 UNION SELECT 19 UNION SELECT 20
      UNION SELECT 21 UNION SELECT 22 UNION SELECT 23 UNION SELECT 24 UNION SELECT 25 UNION SELECT 26 UNION SELECT 27 UNION SELECT 28 UNION SELECT 29 UNION SELECT 30
      UNION SELECT 31 UNION SELECT 32 UNION SELECT 33 UNION SELECT 34 UNION SELECT 35 UNION SELECT 36 UNION SELECT 37 UNION SELECT 38 UNION SELECT 39 UNION SELECT 40) nums
CROSS JOIN (SELECT 50 as schedule_id UNION SELECT 51 UNION SELECT 52) s;

-- Schedule 60-62: Sleeper 40 seats each
INSERT INTO seats (schedule_id, seat_number, is_booked, passenger_status)
SELECT s.schedule_id, 
       CASE 
         WHEN n < 10 THEN CONCAT('A', n)
         WHEN n < 20 THEN CONCAT('B', n-9)
         WHEN n < 30 THEN CONCAT('C', n-19)
         ELSE CONCAT('D', n-29)
       END,
       FALSE, 'AVAILABLE'
FROM (SELECT 1 as n UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9 UNION SELECT 10
      UNION SELECT 11 UNION SELECT 12 UNION SELECT 13 UNION SELECT 14 UNION SELECT 15 UNION SELECT 16 UNION SELECT 17 UNION SELECT 18 UNION SELECT 19 UNION SELECT 20
      UNION SELECT 21 UNION SELECT 22 UNION SELECT 23 UNION SELECT 24 UNION SELECT 25 UNION SELECT 26 UNION SELECT 27 UNION SELECT 28 UNION SELECT 29 UNION SELECT 30
      UNION SELECT 31 UNION SELECT 32 UNION SELECT 33 UNION SELECT 34 UNION SELECT 35 UNION SELECT 36 UNION SELECT 37 UNION SELECT 38 UNION SELECT 39 UNION SELECT 40) nums
CROSS JOIN (SELECT 60 as schedule_id UNION SELECT 61 UNION SELECT 62) s;

-- =====================================================
-- 9. COUPONS
-- =====================================================
INSERT INTO coupons (coupon_id, code, description, discount_percentage, discount_fixed, min_booking_amount, max_discount_amount, valid_from, valid_to, is_active, usage_limit, usage_count, created_by, created_at) VALUES
(1, 'WELCOME2026', 'Giảm 10% cho khách hàng mới - Tối đa 50.000đ', 10, NULL, 200000, 50000, '2026-01-01 00:00:00', '2026-12-31 23:59:59', TRUE, 1000, 0, 1, NOW()),
(2, 'SUMMER20', 'Giảm 20% mùa hè - Tối đa 100.000đ', 20, NULL, 500000, 100000, '2026-04-01 00:00:00', '2026-08-31 23:59:59', TRUE, 500, 0, 1, NOW()),
(3, 'DALAT50K', 'Giảm 50.000đ cho tuyến Đà Lạt', NULL, 50000, 250000, 50000, '2026-04-01 00:00:00', '2026-06-30 23:59:59', TRUE, 200, 0, 3, NOW()),
(4, 'NHATRANG30', 'Giảm 30% tuyến Nha Trang - Tối đa 80.000đ', 30, NULL, 300000, 80000, '2026-04-15 00:00:00', '2026-05-31 23:59:59', TRUE, 300, 0, 3, NOW()),
(5, 'VIP15', 'Ưu đãi VIP - Giảm 15% mọi tuyến', 15, NULL, 100000, 70000, '2026-01-01 00:00:00', '2026-12-31 23:59:59', TRUE, 100, 0, 1, NOW());

-- =====================================================
-- 10. RATINGS
-- =====================================================
INSERT INTO ratings (rating_id, user_id, schedule_id, bus_id, rating, comment, created_at) VALUES
(1, 100, 1, 1, 5, 'Xe rất sạch sẽ, tài xế thân thiện. Giường nằm êm, có chăn gối đầy đủ. Đi đêm về sáng rất thoải mái.', NOW()),
(2, 101, 2, 1, 4, 'Xe đúng giờ, nhưng hơi lạnh điều hòa. Nhìn chung ổn.', NOW()),
(3, 102, 10, 3, 5, 'Tuyệt vời! Xe ghế ngồi nhưng rất thoải mái. Tài xế lái cẩn thận.', NOW()),
(4, 103, 20, 5, 4, 'Chuyến đi Vũng Tàu nhanh gọn. Xe sạch, giá hợp lý.', NOW()),
(5, 104, 30, 6, 5, 'Mai Linh Express không làm mình thất vọng. Dịch vụ tốt!', NOW());

-- =====================================================
-- 11. NOTIFICATIONS
-- =====================================================
INSERT INTO notifications (notification_id, user_id, title, message, is_read, created_at) VALUES
(1, 100, 'Chào mừng đến với BenXeRe', 'Cảm ơn bạn đã đăng ký tài khoản. Hãy đặt chuyến đi đầu tiên của bạn!', FALSE, NOW()),
(2, 100, 'Ưu đãi đặc biệt', 'Sử dụng mã WELCOME2026 để được giảm 10% cho chuyến đi đầu tiên!', FALSE, NOW()),
(3, 101, 'Xác nhận đặt vé', 'Vé của bạn đã được xác nhận. Chúc bạn có chuyến đi vui vẻ!', TRUE, NOW());

-- =====================================================
-- 12. STATISTICS
-- =====================================================
INSERT INTO statistics (stat_id, entity_type, entity_id, stat_date, count) VALUES
(1, 'BOOKING', 1, CURDATE(), 15),
(2, 'BOOKING', 2, CURDATE(), 12),
(3, 'BOOKING', 3, CURDATE(), 8),
(4, 'TICKET', 1, CURDATE(), 45),
(5, 'TICKET', 2, CURDATE(), 38);

-- =====================================================
-- SEED COMPLETED SUCCESSFULLY!
-- =====================================================
-- Summary:
-- - 8 Roles
-- - 25 Users (Admin, Manager, Bus Owners, Drivers, Assistants, CSKH, Staff, Customers)
-- - 29 Locations across Vietnam
-- - 18 Routes
-- - 11 Buses (Phương Trang, Mai Linh, Thành Bưởi)
-- - 25 Schedules from 20/04/2026
-- - ~1000 Seats across all schedules
-- - 5 Coupons with real discounts
-- - 5 Sample Ratings
-- - 3 Sample Notifications
-- - 5 Statistics records
-- =====================================================