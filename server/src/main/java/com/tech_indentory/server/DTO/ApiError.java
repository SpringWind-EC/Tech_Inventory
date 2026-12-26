package com.tech_indentory.server.DTO;

import java.time.LocalDateTime;
import java.util.Map;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record ApiError(
    LocalDateTime timestamp,
    String message,
    String error,
    int status,
    String path,
    Map<String, String> validationErrors
) {
    
}
