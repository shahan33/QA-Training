-- Session 8 - SQL practice data. Paste this whole file into https://sqliteonline.com and click Run.
DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS customers;

CREATE TABLE customers (
  id INTEGER PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT,
  city TEXT
);

CREATE TABLE bookings (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER REFERENCES customers(id),
  checkin TEXT,
  checkout TEXT,
  total_price INTEGER,
  status TEXT
);

CREATE TABLE payments (
  id INTEGER PRIMARY KEY,
  booking_id INTEGER REFERENCES bookings(id),
  amount INTEGER,
  paid_on TEXT
);

INSERT INTO customers VALUES
 (1,'Ayesha','Khan','ayesha@shop.com','Lahore'),
 (2,'Bilal','Raza','bilal@shop.com','Karachi'),
 (3,'Hina','Malik','hina@shop.com','Islamabad'),
 (4,'Omar','Butt','ayesha@shop.com','Rawalpindi'),
 (5,'Sana','Qureshi',NULL,'Lahore'),
 (6,'Usman','Sheikh','usman@shop.com','Multan');

INSERT INTO bookings VALUES
 (101,1,'2027-01-10','2027-01-15',500,'CONFIRMED'),
 (102,1,'2027-02-01','2027-02-03',200,'CONFIRMED'),
 (103,2,'2027-01-20',NULL,300,'CONFIRMED'),
 (104,3,'2027-03-05','2027-03-01',450,'CONFIRMED'),
 (105,4,'2027-04-10','2027-04-12',-50,'CONFIRMED'),
 (106,5,'2027-05-01','2027-05-04',350,'CANCELLED'),
 (107,6,'2027-06-01','2027-06-02',120,'CONFIRMED'),
 (108,9,'2027-06-10','2027-06-11',100,'CONFIRMED');

INSERT INTO payments VALUES
 (1,101,500,'2026-12-01'),
 (2,102,200,'2026-12-02'),
 (3,103,300,'2026-12-03'),
 (4,104,400,'2026-12-03'),
 (5,106,350,'2026-12-05');
