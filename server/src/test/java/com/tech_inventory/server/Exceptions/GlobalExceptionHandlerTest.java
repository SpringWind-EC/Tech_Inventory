package com.tech_inventory.server.Exceptions;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.mock;
import org.springframework.core.MethodParameter;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.validation.BeanPropertyBindingResult;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;

import com.tech_inventory.server.DTO.ApiError;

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
    void handleConflict_returns409WithMessageAndPath() {
        //Arrange
        ConflictException ex = new ConflictException("SKU RTX-4070 already exists");

        // Act:
        ResponseEntity<ApiError> response = handler.handleConflict(ex, request);

        // Assert:
        assertEquals(409, response.getStatusCode().value());

        ApiError body = response.getBody();
        assertNotNull(body);
        assertEquals(409, body.status());
        assertEquals("Conflict", body.error());
        assertEquals("SKU RTX-4070 already exists", body.message());
        assertEquals("/api/warehouses/7", body.path());
        assertNotNull(body.timestamp());
        assertNull(body.validationErrors());
    }


    @Test
    void handleBadRequest_returns400WithMessageAndPath() {
        //Arrange
        IllegalArgumentException ex = new IllegalArgumentException("Quantity must be positive");

        //Act:
        ResponseEntity<ApiError> response = handler.handleBadRequest(ex, request);

        // Assert:
        assertEquals(400, response.getStatusCode().value());

        ApiError body = response.getBody();
        assertNotNull(body);
        assertEquals(400, body.status());
        assertEquals("Bad Request", body.error());
        assertEquals("Quantity must be positive", body.message());
        assertEquals("/api/warehouses/7", body.path());
        assertNotNull(body.timestamp());
        assertNull(body.validationErrors());
    }


    @Test
    void handleValidation_returns400WithEachInvalidField() {
        // Arrange:
        BeanPropertyBindingResult bindingResult = new BeanPropertyBindingResult(new Object(), "produceRequest");
        bindingResult.addError(new FieldError("productRequest", "name", "Name is required"));
        bindingResult.addError(new FieldError("productRequest", "price", "Price must be 0 or greater"));


        MethodParameter parameter = mock(MethodParameter.class);
        MethodArgumentNotValidException ex = new MethodArgumentNotValidException(parameter, bindingResult);

        //Act:
        ResponseEntity<ApiError> response = handler.handleValidation(ex, request);


        // Assert:
        assertEquals(400, response.getStatusCode().value());

        ApiError body = response.getBody();
        assertNotNull(body);
        assertEquals("Bad Request", body.error());
        assertEquals("Validation failed", body.message());

        Map<String, String> errors = body.validationErrors();
        assertNotNull(errors);
        assertEquals(2, errors.size());
        assertEquals("Name is required", errors.get("name"));
        assertEquals("Price must be 0 or greater", errors.get("price"));

    }
}