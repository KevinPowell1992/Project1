package com.example.gPanelCloudIntegration.controller;

import com.example.gPanelCloudIntegration.model.LabelRequest;
import com.example.gPanelCloudIntegration.service.GmailLabelService;
import com.google.api.services.gmail.model.Label;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/labels")
@CrossOrigin(
        origins = {
                "http://localhost:5173",
        }
)
public class GmailLabelController {

    private final GmailLabelService service;

    public GmailLabelController(GmailLabelService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<Label>> listLabels() {
        return ResponseEntity.ok(service.listLabels());
    }

    @PostMapping
    public ResponseEntity<Label> createLabel(
            @Valid @RequestBody LabelRequest request
    ) {
        Label label = service.createLabel(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(label);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Label> updateLabel(
            @PathVariable String id,
            @Valid @RequestBody LabelRequest request
    ) {
        request.setId(id);
        Label label = service.updateLabel(request);
        return ResponseEntity.ok(label);
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLabel(@PathVariable String id) {
        service.deleteLabel(id);
        return ResponseEntity.noContent().build();
    }
}
