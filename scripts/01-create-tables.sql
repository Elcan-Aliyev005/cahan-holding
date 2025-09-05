-- AzMedical Database Setup Script
-- This script creates all necessary tables for the medical appointment system

-- Users table
CREATE TABLE IF NOT EXISTS User (
    id TEXT PRIMARY KEY,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    role TEXT DEFAULT 'PATIENT' CHECK (role IN ('PATIENT', 'ADMIN', 'SUPER_ADMIN', 'DOCTOR', 'STAFF')),
    firstName TEXT NOT NULL,
    lastName TEXT NOT NULL,
    fin TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    passwordHash TEXT NOT NULL,
    phone TEXT,
    birthDate DATETIME,
    isQazi BOOLEAN DEFAULT 0,
    hasDisability BOOLEAN DEFAULT 0,
    hasSocialAid BOOLEAN DEFAULT 0
);

-- Doctors table
CREATE TABLE IF NOT EXISTS Doctor (
    id TEXT PRIMARY KEY,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    fullName TEXT NOT NULL,
    specialty TEXT NOT NULL,
    bio TEXT,
    photoUrl TEXT,
    certificates TEXT, -- JSON array as text
    foreignWork TEXT,  -- JSON array as text
    isOnDuty BOOLEAN DEFAULT 0
);

-- Services table
CREATE TABLE IF NOT EXISTS Service (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10,2) DEFAULT 0,
    analyses TEXT -- JSON array as text
);

-- Doctor-Service relationship table
CREATE TABLE IF NOT EXISTS _DoctorToService (
    A TEXT NOT NULL, -- Doctor ID
    B TEXT NOT NULL, -- Service ID
    PRIMARY KEY (A, B),
    FOREIGN KEY (A) REFERENCES Doctor(id) ON DELETE CASCADE,
    FOREIGN KEY (B) REFERENCES Service(id) ON DELETE CASCADE
);

-- Slots table
CREATE TABLE IF NOT EXISTS Slot (
    id TEXT PRIMARY KEY,
    doctorId TEXT NOT NULL,
    start DATETIME NOT NULL,
    end DATETIME NOT NULL,
    isBooked BOOLEAN DEFAULT 0,
    FOREIGN KEY (doctorId) REFERENCES Doctor(id) ON DELETE CASCADE
);

-- Appointments table
CREATE TABLE IF NOT EXISTS Appointment (
    id TEXT PRIMARY KEY,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    userId TEXT NOT NULL,
    doctorId TEXT NOT NULL,
    serviceId TEXT,
    start DATETIME NOT NULL,
    end DATETIME NOT NULL,
    status TEXT DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED')),
    notes TEXT,
    paymentId TEXT,
    FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
    FOREIGN KEY (doctorId) REFERENCES Doctor(id) ON DELETE CASCADE,
    FOREIGN KEY (serviceId) REFERENCES Service(id) ON DELETE SET NULL
);

-- Payments table
CREATE TABLE IF NOT EXISTS Payment (
    id TEXT PRIMARY KEY,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    userId TEXT NOT NULL,
    appointmentId TEXT,
    amount DECIMAL(10,2) NOT NULL,
    currency TEXT DEFAULT 'AZN',
    method TEXT DEFAULT 'card',
    status TEXT DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'COMPLETED', 'FAILED', 'REFUNDED')),
    stripePaymentIntentId TEXT,
    FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE,
    FOREIGN KEY (appointmentId) REFERENCES Appointment(id) ON DELETE SET NULL
);

-- Document Types table
CREATE TABLE IF NOT EXISTS DocumentType (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    price DECIMAL(10,2) DEFAULT 0,
    isActive BOOLEAN DEFAULT 1
);

-- News table
CREATE TABLE IF NOT EXISTS News (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    isActive BOOLEAN DEFAULT 1,
    tags TEXT, -- JSON array as text
    publishedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_user_email ON User(email);
CREATE INDEX IF NOT EXISTS idx_user_fin ON User(fin);
CREATE INDEX IF NOT EXISTS idx_appointment_user ON Appointment(userId);
CREATE INDEX IF NOT EXISTS idx_appointment_doctor ON Appointment(doctorId);
CREATE INDEX IF NOT EXISTS idx_appointment_date ON Appointment(start);
CREATE INDEX IF NOT EXISTS idx_slot_doctor ON Slot(doctorId);
CREATE INDEX IF NOT EXISTS idx_slot_date ON Slot(start);
CREATE INDEX IF NOT EXISTS idx_payment_user ON Payment(userId);
CREATE INDEX IF NOT EXISTS idx_news_slug ON News(slug);
CREATE INDEX IF NOT EXISTS idx_news_published ON News(publishedAt);
