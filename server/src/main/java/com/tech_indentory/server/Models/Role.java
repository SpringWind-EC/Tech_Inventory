package com.tech_indentory.server.Models;

import jakarta.persistence.EnumeratedValue;

public enum Role {

    ADMIN("admin"),
    MANAGER("manager"),
    STAFF("staff");

    @EnumeratedValue
    private final String value;

    Role(String value) {
        this.value = value;
    }
}