-- =============================================
-- Movie Streaming Database Schema
-- SQL Server / SSMS Compatible
-- =============================================

-- Create Database
IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = 'MovieStreamingDB')
BEGIN
    CREATE DATABASE MovieStreamingDB;
END
GO

USE MovieStreamingDB;
GO

-- =============================================
-- Drop existing tables (in correct order due to FK constraints)
-- =============================================
IF OBJECT_ID('dbo.WatchHistory', 'U') IS NOT NULL DROP TABLE dbo.WatchHistory;
IF OBJECT_ID('dbo.Reviews', 'U') IS NOT NULL DROP TABLE dbo.Reviews;
IF OBJECT_ID('dbo.MovieGenres', 'U') IS NOT NULL DROP TABLE dbo.MovieGenres;
IF OBJECT_ID('dbo.MovieActors', 'U') IS NOT NULL DROP TABLE dbo.MovieActors;
IF OBJECT_ID('dbo.Favorites', 'U') IS NOT NULL DROP TABLE dbo.Favorites;
IF OBJECT_ID('dbo.Subscriptions', 'U') IS NOT NULL DROP TABLE dbo.Subscriptions;
IF OBJECT_ID('dbo.Movies', 'U') IS NOT NULL DROP TABLE dbo.Movies;
IF OBJECT_ID('dbo.Genres', 'U') IS NOT NULL DROP TABLE dbo.Genres;
IF OBJECT_ID('dbo.Actors', 'U') IS NOT NULL DROP TABLE dbo.Actors;
IF OBJECT_ID('dbo.Directors', 'U') IS NOT NULL DROP TABLE dbo.Directors;
IF OBJECT_ID('dbo.Users', 'U') IS NOT NULL DROP TABLE dbo.Users;
IF OBJECT_ID('dbo.SubscriptionPlans', 'U') IS NOT NULL DROP TABLE dbo.SubscriptionPlans;
GO

-- =============================================
-- Table: SubscriptionPlans
-- =============================================
CREATE TABLE SubscriptionPlans (
    PlanID INT IDENTITY(1,1) PRIMARY KEY,
    PlanName NVARCHAR(50) NOT NULL,
    Price DECIMAL(10, 2) NOT NULL,
    DurationDays INT NOT NULL,
    MaxDevices INT DEFAULT 1,
    VideoQuality NVARCHAR(20) DEFAULT 'HD', -- SD, HD, FHD, 4K
    Description NVARCHAR(255),
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME DEFAULT GETDATE()
);
GO

-- =============================================
-- Table: Users
-- =============================================
CREATE TABLE Users (
    UserID INT IDENTITY(1,1) PRIMARY KEY,
    Email NVARCHAR(100) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(255) NOT NULL,
    FirstName NVARCHAR(50) NOT NULL,
    LastName NVARCHAR(50) NOT NULL,
    DateOfBirth DATE,
    ProfilePicture NVARCHAR(255),
    PhoneNumber NVARCHAR(20),
    IsActive BIT DEFAULT 1,
    IsAdmin BIT DEFAULT 0,
    CreatedAt DATETIME DEFAULT GETDATE(),
    UpdatedAt DATETIME DEFAULT GETDATE()
);
GO

-- =============================================
-- Table: Directors
-- =============================================
CREATE TABLE Directors (
    DirectorID INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    Bio NVARCHAR(MAX),
    BirthDate DATE,
    Nationality NVARCHAR(50),
    ProfileImage NVARCHAR(255),
    CreatedAt DATETIME DEFAULT GETDATE()
);
GO

-- =============================================
-- Table: Actors
-- =============================================
CREATE TABLE Actors (
    ActorID INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    Bio NVARCHAR(MAX),
    BirthDate DATE,
    Nationality NVARCHAR(50),
    ProfileImage NVARCHAR(255),
    CreatedAt DATETIME DEFAULT GETDATE()
);
GO

-- =============================================
-- Table: Genres
-- =============================================
CREATE TABLE Genres (
    GenreID INT IDENTITY(1,1) PRIMARY KEY,
    GenreName NVARCHAR(50) NOT NULL UNIQUE,
    Description NVARCHAR(255),
    IconUrl NVARCHAR(255),
    CreatedAt DATETIME DEFAULT GETDATE()
);
GO

-- =============================================
-- Table: Movies
-- =============================================
CREATE TABLE Movies (
    MovieID INT IDENTITY(1,1) PRIMARY KEY,
    Title NVARCHAR(200) NOT NULL,
    Description NVARCHAR(MAX),
    ReleaseYear INT,
    Duration INT, -- Duration in minutes
    Rating DECIMAL(3, 1) DEFAULT 0, -- Average rating out of 10
    TotalRatings INT DEFAULT 0,
    PosterUrl NVARCHAR(255),
    TrailerUrl NVARCHAR(255),
    VideoUrl NVARCHAR(255),
    DirectorID INT FOREIGN KEY REFERENCES Directors(DirectorID),
    Language NVARCHAR(50),
    Country NVARCHAR(50),
    AgeRating NVARCHAR(10), -- G, PG, PG-13, R, NC-17
    IsFeatured BIT DEFAULT 0,
    IsActive BIT DEFAULT 1,
    ViewCount INT DEFAULT 0,
    CreatedAt DATETIME DEFAULT GETDATE(),
    UpdatedAt DATETIME DEFAULT GETDATE()
);
GO

-- =============================================
-- Table: MovieGenres (Many-to-Many)
-- =============================================
CREATE TABLE MovieGenres (
    MovieID INT NOT NULL,
    GenreID INT NOT NULL,
    PRIMARY KEY (MovieID, GenreID),
    FOREIGN KEY (MovieID) REFERENCES Movies(MovieID) ON DELETE CASCADE,
    FOREIGN KEY (GenreID) REFERENCES Genres(GenreID) ON DELETE CASCADE
);
GO

-- =============================================
-- Table: MovieActors (Many-to-Many)
-- =============================================
CREATE TABLE MovieActors (
    MovieID INT NOT NULL,
    ActorID INT NOT NULL,
    CharacterName NVARCHAR(100),
    Role NVARCHAR(50) DEFAULT 'Supporting', -- Lead, Supporting, Cameo
    PRIMARY KEY (MovieID, ActorID),
    FOREIGN KEY (MovieID) REFERENCES Movies(MovieID) ON DELETE CASCADE,
    FOREIGN KEY (ActorID) REFERENCES Actors(ActorID) ON DELETE CASCADE
);
GO

-- =============================================
-- Table: Subscriptions
-- =============================================
CREATE TABLE Subscriptions (
    SubscriptionID INT IDENTITY(1,1) PRIMARY KEY,
    UserID INT NOT NULL,
    PlanID INT NOT NULL,
    StartDate DATETIME NOT NULL,
    EndDate DATETIME NOT NULL,
    PaymentStatus NVARCHAR(20) DEFAULT 'Pending', -- Pending, Completed, Failed, Refunded
    PaymentMethod NVARCHAR(50),
    TransactionID NVARCHAR(100),
    IsActive BIT DEFAULT 1,
    AutoRenew BIT DEFAULT 0,
    CreatedAt DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE,
    FOREIGN KEY (PlanID) REFERENCES SubscriptionPlans(PlanID)
);
GO

-- =============================================
-- Table: Favorites
-- =============================================
CREATE TABLE Favorites (
    FavoriteID INT IDENTITY(1,1) PRIMARY KEY,
    UserID INT NOT NULL,
    MovieID INT NOT NULL,
    AddedAt DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE,
    FOREIGN KEY (MovieID) REFERENCES Movies(MovieID) ON DELETE CASCADE,
    CONSTRAINT UC_UserMovie_Favorite UNIQUE (UserID, MovieID)
);
GO

-- =============================================
-- Table: WatchHistory
-- =============================================
CREATE TABLE WatchHistory (
    WatchID INT IDENTITY(1,1) PRIMARY KEY,
    UserID INT NOT NULL,
    MovieID INT NOT NULL,
    WatchedAt DATETIME DEFAULT GETDATE(),
    WatchDuration INT DEFAULT 0, -- Duration watched in seconds
    ProgressPercent DECIMAL(5, 2) DEFAULT 0, -- Percentage completed
    IsCompleted BIT DEFAULT 0,
    DeviceType NVARCHAR(50), -- Mobile, Tablet, Desktop, TV
    FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE,
    FOREIGN KEY (MovieID) REFERENCES Movies(MovieID) ON DELETE CASCADE
);
GO

-- =============================================
-- Table: Reviews
-- =============================================
CREATE TABLE Reviews (
    ReviewID INT IDENTITY(1,1) PRIMARY KEY,
    UserID INT NOT NULL,
    MovieID INT NOT NULL,
    Rating INT CHECK (Rating >= 1 AND Rating <= 10),
    ReviewText NVARCHAR(MAX),
    IsApproved BIT DEFAULT 1,
    HelpfulCount INT DEFAULT 0,
    CreatedAt DATETIME DEFAULT GETDATE(),
    UpdatedAt DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE,
    FOREIGN KEY (MovieID) REFERENCES Movies(MovieID) ON DELETE CASCADE,
    CONSTRAINT UC_UserMovie_Review UNIQUE (UserID, MovieID)
);
GO

-- =============================================
-- Create Indexes for Performance
-- =============================================
CREATE INDEX IX_Movies_Title ON Movies(Title);
CREATE INDEX IX_Movies_ReleaseYear ON Movies(ReleaseYear);
CREATE INDEX IX_Movies_Rating ON Movies(Rating);
CREATE INDEX IX_Movies_DirectorID ON Movies(DirectorID);
CREATE INDEX IX_Users_Email ON Users(Email);
CREATE INDEX IX_WatchHistory_UserID ON WatchHistory(UserID);
CREATE INDEX IX_WatchHistory_MovieID ON WatchHistory(MovieID);
CREATE INDEX IX_Reviews_MovieID ON Reviews(MovieID);
CREATE INDEX IX_Subscriptions_UserID ON Subscriptions(UserID);
GO

-- =============================================
-- Create Stored Procedures
-- =============================================

-- Get movie details with genres and actors
CREATE OR ALTER PROCEDURE sp_GetMovieDetails
    @MovieID INT
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Movie basic info
    SELECT 
        m.*,
        d.Name AS DirectorName
    FROM Movies m
    LEFT JOIN Directors d ON m.DirectorID = d.DirectorID
    WHERE m.MovieID = @MovieID;
    
    -- Movie genres
    SELECT g.GenreID, g.GenreName
    FROM Genres g
    INNER JOIN MovieGenres mg ON g.GenreID = mg.GenreID
    WHERE mg.MovieID = @MovieID;
    
    -- Movie actors
    SELECT a.ActorID, a.Name, ma.CharacterName, ma.Role
    FROM Actors a
    INNER JOIN MovieActors ma ON a.ActorID = ma.ActorID
    WHERE ma.MovieID = @MovieID;
END
GO

-- Search movies
CREATE OR ALTER PROCEDURE sp_SearchMovies
    @SearchTerm NVARCHAR(100) = NULL,
    @GenreID INT = NULL,
    @Year INT = NULL,
    @MinRating DECIMAL(3,1) = NULL,
    @PageNumber INT = 1,
    @PageSize INT = 20
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT 
        m.MovieID,
        m.Title,
        m.Description,
        m.ReleaseYear,
        m.Duration,
        m.Rating,
        m.PosterUrl,
        m.AgeRating,
        d.Name AS DirectorName
    FROM Movies m
    LEFT JOIN Directors d ON m.DirectorID = d.DirectorID
    LEFT JOIN MovieGenres mg ON m.MovieID = mg.MovieID
    WHERE m.IsActive = 1
        AND (@SearchTerm IS NULL OR m.Title LIKE '%' + @SearchTerm + '%')
        AND (@GenreID IS NULL OR mg.GenreID = @GenreID)
        AND (@Year IS NULL OR m.ReleaseYear = @Year)
        AND (@MinRating IS NULL OR m.Rating >= @MinRating)
    GROUP BY m.MovieID, m.Title, m.Description, m.ReleaseYear, 
             m.Duration, m.Rating, m.PosterUrl, m.AgeRating, d.Name
    ORDER BY m.Rating DESC, m.Title
    OFFSET (@PageNumber - 1) * @PageSize ROWS
    FETCH NEXT @PageSize ROWS ONLY;
END
GO

-- Get user watch history
CREATE OR ALTER PROCEDURE sp_GetUserWatchHistory
    @UserID INT,
    @PageNumber INT = 1,
    @PageSize INT = 20
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT 
        wh.WatchID,
        wh.WatchedAt,
        wh.ProgressPercent,
        wh.IsCompleted,
        m.MovieID,
        m.Title,
        m.PosterUrl,
        m.Duration
    FROM WatchHistory wh
    INNER JOIN Movies m ON wh.MovieID = m.MovieID
    WHERE wh.UserID = @UserID
    ORDER BY wh.WatchedAt DESC
    OFFSET (@PageNumber - 1) * @PageSize ROWS
    FETCH NEXT @PageSize ROWS ONLY;
END
GO

-- Update movie rating (trigger-like procedure)
CREATE OR ALTER PROCEDURE sp_UpdateMovieRating
    @MovieID INT
AS
BEGIN
    SET NOCOUNT ON;
    
    UPDATE Movies
    SET 
        Rating = (SELECT AVG(CAST(Rating AS DECIMAL(3,1))) FROM Reviews WHERE MovieID = @MovieID),
        TotalRatings = (SELECT COUNT(*) FROM Reviews WHERE MovieID = @MovieID)
    WHERE MovieID = @MovieID;
END
GO

PRINT 'Database schema created successfully!';
GO
