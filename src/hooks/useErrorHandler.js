import { useState, useCallback } from 'react';

/**
 * Custom hook for error handling
 * Manages error state and provides methods to handle errors
 */
const useErrorHandler = () => {
    const [error, setError] = useState(null);

    /**
     * Handle error and set error state
     */
    const handleError = useCallback((error) => {
        console.error('Kanban Board Error:', error);
        setError({
            message: error.message || 'An unexpected error occurred',
            timestamp: new Date().toISOString(),
        });
    }, []);

    /**
     * Clear current error
     */
    const clearError = useCallback(() => {
        setError(null);
    }, []);

    /**
     * Execute a function with error handling
     */
    const executeWithErrorHandling = useCallback(
        async (fn, onSuccess, onError) => {
            try {
                const result = await fn();
                if (onSuccess) onSuccess(result);
                return result;
            } catch (err) {
                handleError(err);
                if (onError) onError(err);
                throw err;
            }
        },
        [handleError]
    );

    /**
     * Wrap a synchronous function with error handling
     */
    const wrapWithErrorHandling = useCallback(
        (fn) => {
            return (...args) => {
                try {
                    return fn(...args);
                } catch (err) {
                    handleError(err);
                    throw err;
                }
            };
        },
        [handleError]
    );

    return {
        error,
        handleError,
        clearError,
        executeWithErrorHandling,
        wrapWithErrorHandling,
    };
};

export default useErrorHandler;
