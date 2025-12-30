/**
 * SQL Server Database Configuration
 * Supports both Windows Authentication and SQL Server Authentication
 */

require('dotenv').config();
const sql = require('mssql');

// SQL Server Configuration
const config = {
    server: process.env.DB_SERVER || 'localhost',
    database: process.env.DB_DATABASE || 'MovieStreamingDB',
    port: parseInt(process.env.DB_PORT) || 1433,
    options: {
        encrypt: process.env.DB_ENCRYPT === 'true',
        trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE === 'true',
        enableArithAbort: true,
    },
    pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000
    }
};

// Add authentication based on configuration
if (process.env.DB_TRUSTED_CONNECTION === 'true') {
    // Windows Authentication (Trusted Connection)
    config.options.trustedConnection = true;
    config.authentication = {
        type: 'ntlm',
        options: {
            domain: process.env.DB_DOMAIN || '',
            userName: process.env.DB_WINDOWS_USER || '',
            password: process.env.DB_WINDOWS_PASSWORD || ''
        }
    };
} else {
    // SQL Server Authentication
    config.user = process.env.DB_USER;
    config.password = process.env.DB_PASSWORD;
}

// Global connection pool
let pool = null;

/**
 * Initialize database connection pool
 * @returns {Promise<sql.ConnectionPool>}
 */
async function connectToDatabase() {
    try {
        if (pool) {
            return pool;
        }

        console.log('Connecting to SQL Server...');
        console.log(`Server: ${config.server}`);
        console.log(`Database: ${config.database}`);
        console.log(`Port: ${config.port}`);
        console.log(`Using Trusted Connection: ${process.env.DB_TRUSTED_CONNECTION === 'true'}`);

        pool = await sql.connect(config);
        
        console.log('✅ Connected to SQL Server successfully!');
        
        // Test the connection
        const result = await pool.request().query('SELECT 1 as test');
        console.log('✅ Database connection test passed!');
        
        return pool;
    } catch (error) {
        console.error('❌ Database connection failed:', error.message);
        throw error;
    }
}

/**
 * Get the current connection pool
 * @returns {sql.ConnectionPool}
 */
function getPool() {
    if (!pool) {
        throw new Error('Database not connected. Call connectToDatabase() first.');
    }
    return pool;
}

/**
 * Execute a query with parameters
 * @param {string} query - SQL query string
 * @param {Object} params - Query parameters
 * @returns {Promise<sql.IResult>}
 */
async function executeQuery(query, params = {}) {
    try {
        const poolConnection = getPool();
        const request = poolConnection.request();
        
        // Add parameters to the request
        for (const [key, value] of Object.entries(params)) {
            request.input(key, value);
        }
        
        const result = await request.query(query);
        return result;
    } catch (error) {
        console.error('Query execution error:', error.message);
        throw error;
    }
}

/**
 * Execute a stored procedure
 * @param {string} procedureName - Name of the stored procedure
 * @param {Object} params - Procedure parameters
 * @returns {Promise<sql.IResult>}
 */
async function executeStoredProcedure(procedureName, params = {}) {
    try {
        const poolConnection = getPool();
        const request = poolConnection.request();
        
        // Add parameters to the request
        for (const [key, value] of Object.entries(params)) {
            request.input(key, value);
        }
        
        const result = await request.execute(procedureName);
        return result;
    } catch (error) {
        console.error('Stored procedure execution error:', error.message);
        throw error;
    }
}

/**
 * Close the database connection
 */
async function closeConnection() {
    try {
        if (pool) {
            await pool.close();
            pool = null;
            console.log('Database connection closed.');
        }
    } catch (error) {
        console.error('Error closing database connection:', error.message);
        throw error;
    }
}

// Export SQL types for parameterized queries
module.exports = {
    sql,
    config,
    connectToDatabase,
    getPool,
    executeQuery,
    executeStoredProcedure,
    closeConnection
};
