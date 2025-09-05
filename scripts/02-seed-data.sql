-- AzMedical Seed Data Script
-- This script populates the database with initial data

-- Insert sample doctors
INSERT OR IGNORE INTO Doctor (id, fullName, specialty, bio, photoUrl, certificates, foreignWork, isOnDuty) VALUES
('doc1', 'Dr. Leyla Həsənova', 'Terapevt', 'Ümumi terapiya sahəsində 15 illik təcrübəyə malik həkim. Xəstələrin diaqnostikası və müalicəsi ilə məşğul olur.', '/images/doctors/leyla.jpg', '["Terapiya sertifikatı", "Kardioloji kurs"]', '["Türkiyə Həkim Mərkəzi", "Almaniya Klinikası"]', 1),
('doc2', 'Dr. Rəşad Quliyev', 'Pediatr', 'Uşaq xəstəlikləri üzrə mütəxəssis. 10 illik təcrübə və müasir müalicə metodları.', '/images/doctors/rashad.jpg', '["Pediatriya sertifikatı", "Uşaq nevrologiyası"]', '["İsrail Uşaq Xəstəxanası"]', 0),
('doc3', 'Dr. Səbinə Əliyeva', 'Kardioloq', 'Ürək xəstəlikləri üzrə mütəxəssis həkim. Müasir diaqnostika və müalicə metodları.', '/images/doctors/sabina.jpg', '["Kardioloji sertifikat", "Ürək cərrahiyyəsi kursu"]', '["ABŞ Kardioloji Mərkəzi", "Almaniya Ürək İnstitutu"]', 1),
('doc4', 'Dr. Elçin Məmmədov', 'Nevroloq', 'Sinir sistemi xəstəlikləri üzrə 12 illik təcrübəyə malik həkim.', '/images/doctors/elchin.jpg', '["Nevroloji sertifikat", "Beyin MRT kursu"]', '["Fransa Nevroloji Klinikası"]', 0),
('doc5', 'Dr. Aynur Həsənova', 'Ginekoloq', 'Qadın sağlamlığı və reproduktiv tibb üzrə mütəxəssis.', '/images/doctors/aynur.jpg', '["Ginekologiya sertifikatı", "Reproduktiv tibb kursu"]', '["İtaliya Qadın Klinikası"]', 1);

-- Insert sample services
INSERT OR IGNORE INTO Service (id, title, description, price, analyses) VALUES
('srv1', 'Ümumi Terapiya', 'Ümumi sağlamlıq yoxlaması, xəstəliklərin diaqnostikası və müalicəsi', 25.00, '["Qan analizi", "Sidik analizi", "EKQ"]'),
('srv2', 'Pediatriya', 'Uşaqların sağlamlıq yoxlaması və xəstəliklərinin müalicəsi', 20.00, '["Uşaq qan analizi", "Böyümə göstəriciləri", "Peyvənd qrafiki"]'),
('srv3', 'Kardiologiya', 'Ürək və damar xəstəliklərinin diaqnostikası və müalicəsi', 40.00, '["EKQ", "Exokardioqrafiya", "Stress test", "Holter monitoru"]'),
('srv4', 'Nevrologiya', 'Sinir sistemi xəstəliklərinin müalicəsi', 35.00, '["EEG", "MRT", "Nevroloji testlər"]'),
('srv5', 'Ginekologiya', 'Qadın reproduktiv sağlamlığı xidmətləri', 30.00, '["Sitoloji müayinə", "Ultrasəs", "Hormonal testlər"]'),
('srv6', 'Laboratoriya', 'Müxtəlif tibbi analizlər və testlər', 15.00, '["Qan analizi", "Sidik analizi", "Biokimyəvi testlər"]'),
('srv7', 'Rentgen', 'Rentgen müayinələri və görüntüləmə', 18.00, '["Döş qəfəsi rentgeni", "Sümük rentgeni", "Qarın boşluğu"]'),
('srv8', 'Ultrasəs', 'Ultrasəs diaqnostikası', 22.00, '["Qarın ultrasəsi", "Ürək ultrasəsi", "Qadın orqanları"]');

-- Link doctors to services
INSERT OR IGNORE INTO _DoctorToService (A, B) VALUES
('doc1', 'srv1'), ('doc1', 'srv6'), ('doc1', 'srv7'),
('doc2', 'srv2'), ('doc2', 'srv6'),
('doc3', 'srv3'), ('doc3', 'srv8'),
('doc4', 'srv4'), ('doc4', 'srv6'),
('doc5', 'srv5'), ('doc5', 'srv8');

-- Insert sample document types
INSERT OR IGNORE INTO DocumentType (id, title, description, price, isActive) VALUES
('dt1', 'Sağlamlıq Arayışı', 'İş yerləri və təhsil müəssisələri üçün ümumi sağlamlıq vəziyyəti haqqında arayış', 10.00, 1),
('dt2', 'İşə Qəbul Sənədləri', 'İşə qəbul zamanı tələb olunan tibbi sənədlər və müayinələr', 25.00, 1),
('dt3', 'Sürücülük Lisenziyası', 'Sürücülük vəsiqəsi almaq üçün tibbi arayış', 15.00, 1),
('dt4', 'Evlilik Müraciəti', 'Nikah qeydiyyatı üçün tələb olunan tibbi sənədlər', 20.00, 1),
('dt5', 'Məktəb/Bağça Arayışı', 'Uşaqların təhsil müəssisələrinə qəbulu üçün tibbi sənədlər', 12.00, 1),
('dt6', 'İdman Arayışı', 'İdman fəaliyyəti üçün sağlamlıq vəziyyəti arayışı', 18.00, 1),
('dt7', 'Xaricdə Təhsil', 'Xarici ölkələrdə təhsil almaq üçün tibbi sənədlər', 30.00, 1),
('dt8', 'Əlillik Müayinəsi', 'Əlillik dərəcəsinin müəyyən edilməsi üçün tibbi ekspertiza', 0.00, 1);

-- Insert sample news articles
INSERT OR IGNORE INTO News (id, title, slug, excerpt, content, isActive, tags, publishedAt) VALUES
('news1', 'Yeni Kardioloji Şöbəmiz Açıldı', 'yeni-kardioloji-sobemiz-acildi', 'AzMedical klinikasında müasir avadanlıqlarla təchiz edilmiş yeni kardioloji şöbə fəaliyyətə başladı.', 
'AzMedical klinikasında müasir avadanlıqlarla təchiz edilmiş yeni kardioloji şöbə fəaliyyətə başladı. Şöbədə ən son texnologiyalar və təcrübəli həkimlər xidmətinizdədir.

Yeni şöbəmizdə aşağıdakı xidmətlər göstərilir:
- EKQ və Stress testləri
- Exokardioqrafiya
- Holter monitoru
- Ürək kateterizasiyası
- Kardioloji məsləhətlər

Həkimlərimiz xarici təcrübəyə malik olub, müasir müalicə metodlarını tətbiq edirlər.', 1, '["kardioloji", "yeni xidmət", "müasir avadanlıq"]', '2024-01-20 10:00:00'),

('news2', 'Pulsuz Sağlamlıq Yoxlaması Kampaniyası', 'pulsuz-saglamlik-yoxlamasi-kampaniyasi', 'Yanvarın 25-dən fevralın 5-dək veteranlar və əlillər üçün pulsuz sağlamlıq yoxlaması keçiriləcək.', 
'AzMedical klinikası olaraq veteranlarımıza və əlil vətəndaşlarımıza xidmət göstərməkdən qürur duyuruq.

Yanvarın 25-dən fevralın 5-dək aşağıdakı xidmətlər pulsuz təqdim ediləcək:
- Ümumi terapevt müayinəsi
- Qan və sidik analizləri
- EKQ müayinəsi
- Qan təzyiqi ölçülməsi
- Şəkər səviyyəsinin yoxlanılması

Qeydiyyat üçün əlaqə: (012) 555-0123', 1, '["kampaniya", "pulsuz xidmət", "veteranlar", "əlillər"]', '2024-01-22 09:00:00'),

('news3', 'COVID-19 Peyvəndləri Mövcuddur', 'covid-19-peyvəndləri-movcuddur', 'Klinikamızda COVID-19 əleyhinə peyvəndlər mövcuddur və həftənin hər günü aparılır.', 
'AzMedical klinikasında COVID-19 əleyhinə peyvəndlər mövcuddur.

Peyvənd xidməti haqqında məlumatlar:
- Həftənin hər günü 09:00-17:00 saatları arasında
- Əvvəlcədən qeydiyyat tələb olunur
- Peyvənd pulsuz təqdim edilir
- Peyvənd sertifikatı verilir

Qeydiyyat üçün: (012) 555-0123 və ya onlayn qeydiyyat sistemi vasitəsilə.', 1, '["covid-19", "peyvənd", "immunizasiya"]', '2024-01-18 14:30:00');

-- Insert sample time slots for doctors (next 7 days)
INSERT OR IGNORE INTO Slot (id, doctorId, start, end, isBooked) VALUES
-- Dr. Leyla Həsənova slots
('slot1', 'doc1', '2024-01-25 09:00:00', '2024-01-25 09:30:00', 0),
('slot2', 'doc1', '2024-01-25 09:30:00', '2024-01-25 10:00:00', 0),
('slot3', 'doc1', '2024-01-25 10:00:00', '2024-01-25 10:30:00', 0),
('slot4', 'doc1', '2024-01-25 14:00:00', '2024-01-25 14:30:00', 0),
('slot5', 'doc1', '2024-01-25 14:30:00', '2024-01-25 15:00:00', 0),

-- Dr. Rəşad Quliyev slots
('slot6', 'doc2', '2024-01-25 10:00:00', '2024-01-25 10:30:00', 0),
('slot7', 'doc2', '2024-01-25 10:30:00', '2024-01-25 11:00:00', 0),
('slot8', 'doc2', '2024-01-25 11:00:00', '2024-01-25 11:30:00', 0),
('slot9', 'doc2', '2024-01-25 15:00:00', '2024-01-25 15:30:00', 0),

-- Dr. Səbinə Əliyeva slots
('slot10', 'doc3', '2024-01-25 08:30:00', '2024-01-25 09:00:00', 0),
('slot11', 'doc3', '2024-01-25 09:00:00', '2024-01-25 09:30:00', 0),
('slot12', 'doc3', '2024-01-25 13:30:00', '2024-01-25 14:00:00', 0),
('slot13', 'doc3', '2024-01-25 14:00:00', '2024-01-25 14:30:00', 0);

-- Create admin user (password: admin123)
INSERT OR IGNORE INTO User (id, firstName, lastName, fin, email, passwordHash, role, phone) VALUES
('admin1', 'Admin', 'İstifadəçi', '0000000000', 'admin@azmedical.az', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'SUPER_ADMIN', '+994501234567');

-- Create sample patient (password: patient123)
INSERT OR IGNORE INTO User (id, firstName, lastName, fin, email, passwordHash, role, phone, isQazi, hasDisability) VALUES
('user1', 'Leyla', 'Məmmədova', '1234567890', 'leyla@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'PATIENT', '+994551234567', 1, 0);
