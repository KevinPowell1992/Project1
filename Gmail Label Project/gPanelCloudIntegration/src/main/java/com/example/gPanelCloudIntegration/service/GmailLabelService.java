package com.example.gPanelCloudIntegration.service;

import com.example.gPanelCloudIntegration.exception.GmailServiceException;
import com.example.gPanelCloudIntegration.exception.ResourceNotFoundException;
import com.example.gPanelCloudIntegration.model.LabelRequest;
import com.google.api.client.googleapis.json.GoogleJsonResponseException;
import com.google.api.services.gmail.Gmail;
import com.google.api.services.gmail.model.Label;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.io.IOException;
import java.util.List;

@Service
public class GmailLabelService {

    private static final Logger log = LoggerFactory.getLogger(GmailLabelService.class);
    private final Gmail gmail;

    @Value("${gmail.user-id}")
    String userId;

    public GmailLabelService(Gmail gmail) {
        this.gmail = gmail;
    }

    public List<Label> listLabels() {
        try {
            log.info("Fetching Gmail labels for user {}", userId);

            return gmail.users()
                    .labels()
                    .list(userId)
                    .execute()
                    .getLabels();

        } catch (IOException ex) {
            log.error("Failed to fetch labels", ex);
            throw new GmailServiceException("Unable to fetch Gmail labels", ex);
        }
    }

    public Label createLabel(LabelRequest request) {

        try {
            log.info("Creating Gmail label: {}", request.getName());

            Label label = new Label()
                    .setName(request.getName())
                    .setLabelListVisibility("labelShow")
                    .setMessageListVisibility("show");

            return gmail.users()
                    .labels()
                    .create(userId, label)
                    .execute();

        } catch (IOException ex) {
            log.error("Failed to create label", ex);
            throw new GmailServiceException("Unable to create Gmail label", ex);
        }
    }

    public Label updateLabel(LabelRequest request) {

        try {
            log.info("Updating Gmail label with id={}", request.getId());

            Label label = gmail.users()
                    .labels()
                    .get(userId, request.getId())
                    .execute();

            label.setName(request.getName());

            return gmail.users()
                    .labels()
                    .update(userId, request.getId(), label)
                    .execute();

        } catch (GoogleJsonResponseException ex) {
            if (ex.getStatusCode() == 404) {
                log.warn("Label not found: {}", request.getId());
                throw new ResourceNotFoundException(
                        "Label not found with id: " + request.getId());
            }
            throw new GmailServiceException("Unable to update Gmail label", ex);

        } catch (IOException ex) {
            throw new GmailServiceException("Unable to update Gmail label", ex);
        }
    }

    public void deleteLabel(String labelId) {
        if (!StringUtils.hasText(labelId)) {
            throw new GmailServiceException("Label ID must not be empty");
        }

        try {
            log.info("Deleting Gmail label id={}", labelId);

            gmail.users()
                    .labels()
                    .delete(userId, labelId)
                    .execute();

        } catch (GoogleJsonResponseException ex) {
            if (ex.getStatusCode() == 404) {
                log.info("Label not found:{}", labelId);
                throw new ResourceNotFoundException(
                        "Label not found with id: " + labelId);
            }
            throw new GmailServiceException("Unable to delete Gmail label", ex);

        } catch (IOException ex) {
            throw new GmailServiceException("Unable to delete Gmail label", ex);
        }
    }

}

