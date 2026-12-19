package com.farasha.api.reply;

import java.time.OffsetDateTime;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/** Maps the reply_messages table defined in database/prisma/schema.prisma. */
@Entity
@Table(name = "reply_messages")
public class ReplyMessage {

    public static final int MAX_LENGTH = 1246;

    @Id
    @Column(name = "id", nullable = false, updatable = false)
    private UUID id;

    @Column(name = "message", nullable = false, length = MAX_LENGTH)
    private String message;

    @Column(name = "user_agent", length = 512)
    private String userAgent;

    @Column(name = "created_at", nullable = false, updatable = false)
    private OffsetDateTime createdAt;

    protected ReplyMessage() {
    }

    public ReplyMessage(String message, String userAgent) {
        this.id = UUID.randomUUID();
        this.message = message;
        this.userAgent = userAgent;
        this.createdAt = OffsetDateTime.now();
    }

    public UUID getId() {
        return id;
    }

    public String getMessage() {
        return message;
    }

    public String getUserAgent() {
        return userAgent;
    }

    public OffsetDateTime getCreatedAt() {
        return createdAt;
    }
}
