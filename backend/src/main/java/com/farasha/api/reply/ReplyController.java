package com.farasha.api.reply;

import java.security.MessageDigest;
import java.nio.charset.StandardCharsets;
import java.util.List;

import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.farasha.api.reply.ReplyDtos.CreateReplyRequest;
import com.farasha.api.reply.ReplyDtos.ReplyResponse;

@RestController
@RequestMapping("/api/replies")
public class ReplyController {

    private final ReplyMessageRepository repository;
    private final String adminToken;

    public ReplyController(ReplyMessageRepository repository,
                           @Value("${app.admin-token:}") String adminToken) {
        this.repository = repository;
        this.adminToken = adminToken;
    }

    /** Saves a reply sent from the website. */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ReplyResponse create(@Valid @RequestBody CreateReplyRequest request,
                                @RequestHeader(value = HttpHeaders.USER_AGENT, required = false) String userAgent) {
        String agent = userAgent == null ? null : userAgent.substring(0, Math.min(userAgent.length(), 512));
        ReplyMessage saved = repository.save(new ReplyMessage(request.message().strip(), agent));
        return ReplyResponse.from(saved);
    }

    /** Lists replies, newest first. Needs the X-Admin-Token header to match ADMIN_TOKEN. */
    @GetMapping
    public List<ReplyResponse> list(@RequestHeader(value = "X-Admin-Token", required = false) String token) {
        if (adminToken.isBlank() || token == null || !MessageDigest.isEqual(
                adminToken.getBytes(StandardCharsets.UTF_8), token.getBytes(StandardCharsets.UTF_8))) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Admin token required");
        }
        return repository.findAllByOrderByCreatedAtDesc().stream().map(ReplyResponse::from).toList();
    }
}
