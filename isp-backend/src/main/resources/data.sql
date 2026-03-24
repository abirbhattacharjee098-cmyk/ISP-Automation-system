-- Initial Plans
INSERT INTO plans (name, speed_mbps, price, validity_days, active) VALUES ('Starter Fiber', 100, 39.99, 30, true);
INSERT INTO plans (name, speed_mbps, price, validity_days, active) VALUES ('Pro Fiber', 500, 59.99, 30, true);
INSERT INTO plans (name, speed_mbps, price, validity_days, active) VALUES ('Gigabit Max', 1000, 89.99, 30, true);

-- Initial Admin
INSERT INTO admins (username, password, email, role) VALUES ('admin', 'admin123', 'admin@isp.com', 'ADMIN');
