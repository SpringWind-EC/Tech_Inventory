import axios from "axios";


export function getErrorMessage(error: unknown): string {
    if (axios.isAxiosError<{ message?: string }>(error)) {
        // No response
        if (!error.response) {
            return "Unable to reach the server. Check internet connection."
        }

        // Prefer a message sent by the server
        const data = error.response.data;
        if (data && typeof data.message === "string") {
            return data.message;
        }

        switch (error.response.status) {
            case 401:
                return "Please log in to continue."
            case 403:
                return "You do not have permission to perform this action."
            case 404:
                return "The requested resource was not found."
            default:
                // Other Axios errors
                return error.message || "An unknown error occurred."
        }
    }

    if (error instanceof Error) {
        return error.message;
    }

    return "An unknown error occurred.";
}
