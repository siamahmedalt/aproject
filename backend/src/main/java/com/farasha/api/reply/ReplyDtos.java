package com.farasha.api.reply;

import java.time.OffsetDateTime;
import java.util.UUID;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public final class ReplyDtos {

    private ReplyDtos() {
    }

    public record CreateReplyRequest(
            @NotBlank(message = "Message cannot be empty")
            @Size(max = ReplyMessage.MAX_LENGTH, message = "Message can be at most 1,246 characters")
            String message) {
    }

    public record ReplyResponse(UUID id, String message, OffsetDateTime createdAt) {

        static ReplyResponse from(ReplyMessage reply) {
            return new ReplyResponse(reply.getId(), reply.getMessage(), reply.getCreatedAt());
        }
    }
}
