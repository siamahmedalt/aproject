package com.farasha.api.reply;

import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ReplyMessageRepository extends JpaRepository<ReplyMessage, UUID> {

    List<ReplyMessage> findAllByOrderByCreatedAtDesc();
}
