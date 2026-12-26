package com.tech_indentory.server.Exceptions;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockHttpServletRequest;

import com.tech_indentory.server.DTO.ApiError;

class GlobalExceptionHandlerTest {

    private GlobalExceptionHandler handler;
    private MockHttpServletRequest request;

    // Runs before EACH test
    @BeforeEach
    void setUp() {
        handler = new GlobalExceptionHandler();
        request = new MockHttpServletRequest("GET", "/api/warehouses/7");
    }

    @Test
    void handleNotFound_returns404WithMessageAndPath() {
        // Arrange: set up the input
        ResourceNotFoundException ex = new ResourceNotFoundException("Warehouse 7 not found");

        // Act: 
        ResponseEntity<ApiError> response = handler.handleNotFound(ex, request);

        // Assert: 
        assertEquals(404, response.getStatusCode().value());

        ApiError body = response.getBody();
        assertNotNull(body);
        assertEquals(404, body.status());
        assertEquals("Not Found", body.error());
        assertEquals("Warehouse 7 not found", body.message());
        assertEquals("/api/warehouses/7", body.path());
        assertNotNull(body.timestamp());
        assertNull(body.validationErrors());
    }


    @Test
    void handleConflict_retruns409WithMessageAndPath() {
        //Assert
        ConflictException ex = new ConflictException("Conflict occurred");

        // Act:
        ResponseEntity<ApiError> response = handler.handleConflict(ex, request);

        // Assert:
        assertEquals(409, response.getStatusCode().value());

        ApiError body = response.getBody();
        assertNotNull(body);
        assertEquals(409, body.status());
        assertEquals("Conflict", body.error());
        assertEquals("Conflict occurred", body.message());
        assertEquals("/api/warehouses/7", body.path());
        assertNotNull(body.timestamp());
        assertNull(body.validationErrors());
    }
}