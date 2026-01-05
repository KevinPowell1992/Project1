package com.example.gPanelCloudIntegration.model;

import jakarta.validation.constraints.NotBlank;

public class LabelRequest {

    private String id;

    @NotBlank(message = "Name must not be empty")
    private String name;

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public LabelRequest() {
    }
}
