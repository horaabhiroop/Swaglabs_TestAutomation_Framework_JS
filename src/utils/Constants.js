require('dotenv').config();

/**
 * Class to hold constant values used across the application.
 * Timeout is configurable via environment variables.
 */
class Constants {
    static getTimeout() {
        const timeout = process.env.TIMEOUT || '20000';
        const timeoutMs = parseInt(timeout, 10);
        return timeoutMs > 0 ? timeoutMs : 20000; // Default 20 seconds
    }

    static CONFIRMATION_MESSAGE = "Thank you for your order!";
}

module.exports = Constants;

