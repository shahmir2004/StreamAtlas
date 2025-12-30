-- =============================================
-- Movie Streaming Database - Sample Data
-- SQL Server / SSMS Compatible
-- =============================================

USE MovieStreamingDB;
GO

-- =============================================
-- Insert Subscription Plans
-- =============================================
INSERT INTO SubscriptionPlans (PlanName, Price, DurationDays, MaxDevices, VideoQuality, Description) VALUES
('Basic', 4.99, 30, 1, 'SD', 'Basic plan with SD quality streaming on 1 device'),
('Standard', 9.99, 30, 2, 'HD', 'Standard plan with HD quality streaming on 2 devices'),
('Premium', 14.99, 30, 4, 'FHD', 'Premium plan with Full HD streaming on 4 devices'),
('Ultra', 19.99, 30, 6, '4K', 'Ultimate plan with 4K quality streaming on 6 devices'),
('Annual Basic', 49.99, 365, 1, 'SD', 'Annual basic plan - Save 2 months!'),
('Annual Premium', 149.99, 365, 4, 'FHD', 'Annual premium plan - Save 2 months!');
GO

-- =============================================
-- Insert Sample Users (passwords are hashed - use bcrypt in production)
-- =============================================
INSERT INTO Users (Email, PasswordHash, FirstName, LastName, DateOfBirth, PhoneNumber, IsActive, IsAdmin) VALUES
('admin@moviestream.com', '$2b$10$examplehash1234567890', 'Admin', 'User', '1990-01-01', '1234567890', 1, 1),
('john.doe@email.com', '$2b$10$examplehash1234567890', 'John', 'Doe', '1985-05-15', '1234567891', 1, 0),
('jane.smith@email.com', '$2b$10$examplehash1234567890', 'Jane', 'Smith', '1992-08-22', '1234567892', 1, 0),
('mike.wilson@email.com', '$2b$10$examplehash1234567890', 'Mike', 'Wilson', '1988-03-10', '1234567893', 1, 0),
('sarah.johnson@email.com', '$2b$10$examplehash1234567890', 'Sarah', 'Johnson', '1995-11-30', '1234567894', 1, 0),
('david.brown@email.com', '$2b$10$examplehash1234567890', 'David', 'Brown', '1982-07-18', '1234567895', 1, 0),
('emily.davis@email.com', '$2b$10$examplehash1234567890', 'Emily', 'Davis', '1998-02-25', '1234567896', 1, 0),
('chris.miller@email.com', '$2b$10$examplehash1234567890', 'Chris', 'Miller', '1991-09-05', '1234567897', 1, 0);
GO

-- =============================================
-- Insert Directors
-- =============================================
INSERT INTO Directors (Name, Bio, BirthDate, Nationality) VALUES
('Christopher Nolan', 'British-American filmmaker known for his cerebral, often nonlinear storytelling.', '1970-07-30', 'British'),
('Steven Spielberg', 'American filmmaker, considered one of the founding pioneers of the New Hollywood era.', '1946-12-18', 'American'),
('Martin Scorsese', 'American filmmaker known for his work in crime drama and biographical films.', '1942-11-17', 'American'),
('Quentin Tarantino', 'American filmmaker known for his stylized violence and sharp dialogue.', '1963-03-27', 'American'),
('Denis Villeneuve', 'Canadian filmmaker known for his atmospheric sci-fi films.', '1967-10-03', 'Canadian'),
('Ridley Scott', 'English filmmaker known for his visual style in sci-fi and historical dramas.', '1937-11-30', 'British'),
('James Cameron', 'Canadian filmmaker known for his epic sci-fi and action films.', '1954-08-16', 'Canadian'),
('David Fincher', 'American filmmaker known for his dark and stylish thrillers.', '1962-08-28', 'American'),
('Greta Gerwig', 'American actress and filmmaker known for her coming-of-age films.', '1983-08-04', 'American'),
('Jordan Peele', 'American filmmaker known for his horror films with social commentary.', '1979-02-21', 'American');
GO

-- =============================================
-- Insert Actors
-- =============================================
INSERT INTO Actors (Name, Bio, BirthDate, Nationality) VALUES
('Leonardo DiCaprio', 'American actor and film producer known for his work in biopics and period films.', '1974-11-11', 'American'),
('Tom Hanks', 'American actor and filmmaker known for his comedic and dramatic roles.', '1956-07-09', 'American'),
('Scarlett Johansson', 'American actress known for her roles in action films and indie cinema.', '1984-11-22', 'American'),
('Robert Downey Jr.', 'American actor known for his role as Iron Man in the MCU.', '1965-04-04', 'American'),
('Margot Robbie', 'Australian actress and producer known for her roles in action and drama films.', '1990-07-02', 'Australian'),
('Denzel Washington', 'American actor, director, and producer known for his dramatic roles.', '1954-12-28', 'American'),
('Emma Stone', 'American actress known for her comedic and dramatic performances.', '1988-11-06', 'American'),
('Christian Bale', 'English actor known for his physical transformations for roles.', '1974-01-30', 'British'),
('Natalie Portman', 'Israeli-American actress known for her roles in action and drama films.', '1981-06-09', 'Israeli-American'),
('Brad Pitt', 'American actor and film producer known for his leading roles.', '1963-12-18', 'American'),
('Timothée Chalamet', 'American actor known for his roles in coming-of-age and sci-fi films.', '1995-12-27', 'American'),
('Zendaya', 'American actress and singer known for her roles in blockbuster films.', '1996-09-01', 'American'),
('Cate Blanchett', 'Australian actress known for her versatile performances.', '1969-05-14', 'Australian'),
('Joaquin Phoenix', 'American actor known for his intense portrayals.', '1974-10-28', 'American'),
('Florence Pugh', 'English actress known for her breakthrough performances.', '1996-01-03', 'British');
GO

-- =============================================
-- Insert Genres
-- =============================================
INSERT INTO Genres (GenreName, Description) VALUES
('Action', 'High-energy films with physical stunts and chases'),
('Adventure', 'Exciting journeys and explorations'),
('Animation', 'Animated films for all ages'),
('Comedy', 'Films designed to make audiences laugh'),
('Crime', 'Films about criminal activities and investigations'),
('Documentary', 'Non-fiction films about real events'),
('Drama', 'Serious narrative films'),
('Fantasy', 'Films with magical and supernatural elements'),
('Horror', 'Films designed to frighten and thrill'),
('Mystery', 'Films with puzzles and secrets to solve'),
('Romance', 'Films about love and relationships'),
('Sci-Fi', 'Films about futuristic science and technology'),
('Thriller', 'Suspenseful films with tension and excitement'),
('War', 'Films about military conflicts'),
('Western', 'Films set in the American Old West');
GO

-- =============================================
-- Insert Movies
-- =============================================
INSERT INTO Movies (Title, Description, ReleaseYear, Duration, Rating, PosterUrl, TrailerUrl, DirectorID, Language, Country, AgeRating, IsFeatured, ViewCount) VALUES
('Inception', 'A thief who steals corporate secrets through dream-sharing technology is given the task of planting an idea into the mind of a C.E.O.', 2010, 148, 8.8, '/posters/inception.jpg', '/trailers/inception.mp4', 1, 'English', 'USA', 'PG-13', 1, 1500000),
('The Dark Knight', 'When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest psychological tests of his ability to fight injustice.', 2008, 152, 9.0, '/posters/dark-knight.jpg', '/trailers/dark-knight.mp4', 1, 'English', 'USA', 'PG-13', 1, 2000000),
('Interstellar', 'A team of explorers travel through a wormhole in space in an attempt to ensure humanitys survival.', 2014, 169, 8.6, '/posters/interstellar.jpg', '/trailers/interstellar.mp4', 1, 'English', 'USA', 'PG-13', 1, 1800000),
('Schindlers List', 'In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce.', 1993, 195, 9.0, '/posters/schindlers-list.jpg', '/trailers/schindlers-list.mp4', 2, 'English', 'USA', 'R', 0, 900000),
('Jurassic Park', 'A pragmatic paleontologist touring an almost complete theme park is tasked with protecting a couple of kids after a power failure causes the parks cloned dinosaurs to run loose.', 1993, 127, 8.1, '/posters/jurassic-park.jpg', '/trailers/jurassic-park.mp4', 2, 'English', 'USA', 'PG-13', 0, 1200000),
('Goodfellas', 'The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners Jimmy Conway and Tommy DeVito.', 1990, 146, 8.7, '/posters/goodfellas.jpg', '/trailers/goodfellas.mp4', 3, 'English', 'USA', 'R', 0, 800000),
('The Wolf of Wall Street', 'Based on the true story of Jordan Belfort, from his rise to a wealthy stock-broker to his fall involving crime and corruption.', 2013, 180, 8.2, '/posters/wolf-wall-street.jpg', '/trailers/wolf-wall-street.mp4', 3, 'English', 'USA', 'R', 1, 1100000),
('Pulp Fiction', 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.', 1994, 154, 8.9, '/posters/pulp-fiction.jpg', '/trailers/pulp-fiction.mp4', 4, 'English', 'USA', 'R', 1, 1300000),
('Django Unchained', 'With the help of a German bounty-hunter, a freed slave sets out to rescue his wife from a brutal plantation owner.', 2012, 165, 8.4, '/posters/django.jpg', '/trailers/django.mp4', 4, 'English', 'USA', 'R', 0, 950000),
('Dune', 'Paul Atreides, a brilliant and gifted young man born into a great destiny, must travel to the most dangerous planet in the universe to ensure the future of his family.', 2021, 155, 8.0, '/posters/dune.jpg', '/trailers/dune.mp4', 5, 'English', 'USA', 'PG-13', 1, 1400000),
('Blade Runner 2049', 'Young Blade Runner Ks discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard.', 2017, 164, 8.0, '/posters/blade-runner-2049.jpg', '/trailers/blade-runner-2049.mp4', 5, 'English', 'USA', 'R', 0, 700000),
('Gladiator', 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.', 2000, 155, 8.5, '/posters/gladiator.jpg', '/trailers/gladiator.mp4', 6, 'English', 'USA', 'R', 0, 1000000),
('Avatar', 'A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following orders and protecting an alien civilization.', 2009, 162, 7.9, '/posters/avatar.jpg', '/trailers/avatar.mp4', 7, 'English', 'USA', 'PG-13', 1, 2500000),
('Titanic', 'A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.', 1997, 194, 7.9, '/posters/titanic.jpg', '/trailers/titanic.mp4', 7, 'English', 'USA', 'PG-13', 0, 2200000),
('Fight Club', 'An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.', 1999, 139, 8.8, '/posters/fight-club.jpg', '/trailers/fight-club.mp4', 8, 'English', 'USA', 'R', 1, 1600000),
('Se7en', 'Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motives.', 1995, 127, 8.6, '/posters/seven.jpg', '/trailers/seven.mp4', 8, 'English', 'USA', 'R', 0, 850000),
('Lady Bird', 'In 2002, an artistically inclined seventeen-year-old girl comes of age in Sacramento, California.', 2017, 94, 7.4, '/posters/lady-bird.jpg', '/trailers/lady-bird.mp4', 9, 'English', 'USA', 'R', 0, 400000),
('Little Women', 'Jo March reflects back and forth on her life, telling the beloved story of the March sisters.', 2019, 135, 7.8, '/posters/little-women.jpg', '/trailers/little-women.mp4', 9, 'English', 'USA', 'PG', 0, 450000),
('Get Out', 'A young African-American visits his white girlfriends parents for the weekend, where his simmering uneasiness about their reception of him eventually reaches a boiling point.', 2017, 104, 7.7, '/posters/get-out.jpg', '/trailers/get-out.mp4', 10, 'English', 'USA', 'R', 0, 600000),
('Us', 'A family vacation turns to chaos when their doppelgängers appear and begin to terrorize them.', 2019, 116, 6.8, '/posters/us.jpg', '/trailers/us.mp4', 10, 'English', 'USA', 'R', 0, 550000);
GO

-- =============================================
-- Insert Movie-Genre Relationships
-- =============================================
INSERT INTO MovieGenres (MovieID, GenreID) VALUES
-- Inception: Action, Sci-Fi, Thriller
(1, 1), (1, 12), (1, 13),
-- The Dark Knight: Action, Crime, Drama
(2, 1), (2, 5), (2, 7),
-- Interstellar: Adventure, Drama, Sci-Fi
(3, 2), (3, 7), (3, 12),
-- Schindler's List: Drama, War
(4, 7), (4, 14),
-- Jurassic Park: Action, Adventure, Sci-Fi
(5, 1), (5, 2), (5, 12),
-- Goodfellas: Crime, Drama
(6, 5), (6, 7),
-- Wolf of Wall Street: Comedy, Crime, Drama
(7, 4), (7, 5), (7, 7),
-- Pulp Fiction: Crime, Drama
(8, 5), (8, 7),
-- Django Unchained: Drama, Western
(9, 7), (9, 15),
-- Dune: Adventure, Drama, Sci-Fi
(10, 2), (10, 7), (10, 12),
-- Blade Runner 2049: Drama, Mystery, Sci-Fi
(11, 7), (11, 10), (11, 12),
-- Gladiator: Action, Adventure, Drama
(12, 1), (12, 2), (12, 7),
-- Avatar: Action, Adventure, Sci-Fi
(13, 1), (13, 2), (13, 12),
-- Titanic: Drama, Romance
(14, 7), (14, 11),
-- Fight Club: Drama, Thriller
(15, 7), (15, 13),
-- Se7en: Crime, Drama, Mystery
(16, 5), (16, 7), (16, 10),
-- Lady Bird: Comedy, Drama
(17, 4), (17, 7),
-- Little Women: Drama, Romance
(18, 7), (18, 11),
-- Get Out: Horror, Mystery, Thriller
(19, 9), (19, 10), (19, 13),
-- Us: Horror, Thriller
(20, 9), (20, 13);
GO

-- =============================================
-- Insert Movie-Actor Relationships
-- =============================================
INSERT INTO MovieActors (MovieID, ActorID, CharacterName, Role) VALUES
-- Inception
(1, 1, 'Dom Cobb', 'Lead'),
-- The Dark Knight
(2, 8, 'Bruce Wayne / Batman', 'Lead'),
-- Interstellar
(3, 1, 'N/A', 'Supporting'),
-- Wolf of Wall Street
(7, 1, 'Jordan Belfort', 'Lead'),
(7, 5, 'Naomi Lapaglia', 'Lead'),
-- Pulp Fiction
(8, 10, 'N/A', 'Supporting'),
-- Django Unchained
(9, 1, 'Calvin Candie', 'Supporting'),
-- Dune
(10, 11, 'Paul Atreides', 'Lead'),
(10, 12, 'Chani', 'Lead'),
-- Blade Runner 2049
(11, 1, 'N/A', 'Supporting'),
-- Gladiator
(12, 14, 'Commodus', 'Supporting'),
-- Titanic
(14, 1, 'Jack Dawson', 'Lead'),
-- Fight Club
(15, 10, 'Tyler Durden', 'Lead'),
-- Se7en
(16, 10, 'Detective David Mills', 'Lead'),
-- Lady Bird
(17, 11, 'N/A', 'Supporting'),
-- Little Women
(18, 7, 'N/A', 'Supporting'),
(18, 11, 'Laurie', 'Supporting'),
(18, 15, 'Amy March', 'Lead');
GO

-- =============================================
-- Insert Subscriptions
-- =============================================
INSERT INTO Subscriptions (UserID, PlanID, StartDate, EndDate, PaymentStatus, PaymentMethod, IsActive, AutoRenew) VALUES
(2, 3, '2025-12-01', '2025-12-31', 'Completed', 'Credit Card', 1, 1),
(3, 4, '2025-12-15', '2026-01-14', 'Completed', 'PayPal', 1, 1),
(4, 2, '2025-12-10', '2026-01-09', 'Completed', 'Credit Card', 1, 0),
(5, 3, '2025-11-20', '2025-12-20', 'Completed', 'Debit Card', 1, 1),
(6, 1, '2025-12-25', '2026-01-24', 'Completed', 'Credit Card', 1, 0),
(7, 4, '2025-12-05', '2026-01-04', 'Completed', 'PayPal', 1, 1),
(8, 6, '2025-06-01', '2026-06-01', 'Completed', 'Credit Card', 1, 1);
GO

-- =============================================
-- Insert Watch History
-- =============================================
INSERT INTO WatchHistory (UserID, MovieID, WatchedAt, WatchDuration, ProgressPercent, IsCompleted, DeviceType) VALUES
(2, 1, '2025-12-20 14:30:00', 8880, 100, 1, 'Desktop'),
(2, 2, '2025-12-21 20:00:00', 9120, 100, 1, 'TV'),
(2, 3, '2025-12-22 19:00:00', 5070, 50, 0, 'Desktop'),
(3, 1, '2025-12-18 21:00:00', 8880, 100, 1, 'Mobile'),
(3, 8, '2025-12-19 22:00:00', 9240, 100, 1, 'Tablet'),
(3, 10, '2025-12-20 20:30:00', 9300, 100, 1, 'TV'),
(4, 5, '2025-12-15 15:00:00', 7620, 100, 1, 'Desktop'),
(4, 13, '2025-12-16 18:00:00', 4860, 50, 0, 'Mobile'),
(5, 15, '2025-12-10 21:30:00', 8340, 100, 1, 'TV'),
(5, 16, '2025-12-11 20:00:00', 7620, 100, 1, 'Desktop'),
(6, 7, '2025-12-26 19:00:00', 10800, 100, 1, 'TV'),
(7, 10, '2025-12-05 20:00:00', 9300, 100, 1, 'Desktop'),
(7, 11, '2025-12-06 21:00:00', 9840, 100, 1, 'TV'),
(8, 19, '2025-12-28 22:00:00', 6240, 100, 1, 'Mobile'),
(8, 20, '2025-12-29 21:00:00', 6960, 100, 1, 'Desktop');
GO

-- =============================================
-- Insert Reviews
-- =============================================
INSERT INTO Reviews (UserID, MovieID, Rating, ReviewText, IsApproved, HelpfulCount) VALUES
(2, 1, 9, 'Mind-bending masterpiece! Nolan at his finest. The concept of dream within a dream is brilliantly executed.', 1, 45),
(2, 2, 10, 'The best superhero movie ever made. Heath Ledgers Joker is iconic and unforgettable.', 1, 120),
(3, 1, 8, 'Visually stunning and intellectually engaging. Required multiple viewings to fully appreciate.', 1, 32),
(3, 8, 9, 'Tarantinos masterpiece. The non-linear storytelling keeps you hooked throughout.', 1, 67),
(3, 10, 8, 'Epic in every sense. The visuals and score create an immersive experience.', 1, 28),
(4, 5, 8, 'A classic that still holds up. The dinosaurs still look amazing after all these years.', 1, 41),
(5, 15, 10, 'Dark, gritty, and absolutely brilliant. One of Finchers best works.', 1, 89),
(5, 16, 9, 'A disturbing yet captivating thriller. The ending is unforgettable.', 1, 56),
(6, 7, 8, 'DiCaprio delivers an electrifying performance. Entertaining from start to finish.', 1, 34),
(7, 10, 9, 'Villeneuve has created a sci-fi epic for the ages. Chalamet is perfect as Paul.', 1, 78),
(7, 11, 8, 'A worthy sequel to the original. Visually breathtaking with deep themes.', 1, 43),
(8, 19, 8, 'A horror film with important social commentary. Peele is a master of the genre.', 1, 51),
(8, 20, 7, 'Not as good as Get Out but still entertaining and thought-provoking.', 1, 22);
GO

-- =============================================
-- Insert Favorites
-- =============================================
INSERT INTO Favorites (UserID, MovieID) VALUES
(2, 1), (2, 2), (2, 3), (2, 15),
(3, 1), (3, 8), (3, 10), (3, 11),
(4, 5), (4, 13), (4, 14),
(5, 15), (5, 16), (5, 6),
(6, 7), (6, 8), (6, 9),
(7, 10), (7, 11), (7, 3),
(8, 19), (8, 20), (8, 15);
GO

-- =============================================
-- Update movie ratings based on reviews
-- =============================================
EXEC sp_UpdateMovieRating 1;
EXEC sp_UpdateMovieRating 2;
EXEC sp_UpdateMovieRating 5;
EXEC sp_UpdateMovieRating 7;
EXEC sp_UpdateMovieRating 8;
EXEC sp_UpdateMovieRating 10;
EXEC sp_UpdateMovieRating 11;
EXEC sp_UpdateMovieRating 15;
EXEC sp_UpdateMovieRating 16;
EXEC sp_UpdateMovieRating 19;
EXEC sp_UpdateMovieRating 20;
GO

PRINT 'Sample data inserted successfully!';
GO
