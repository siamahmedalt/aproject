package com.farasha.api;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import com.farasha.api.reply.ReplyMessageRepository;

/** Runs on an in-memory H2 database (see src/test/resources/application.properties). */
@SpringBootTest(properties = "app.admin-token=test-token")
@AutoConfigureMockMvc
class ReplyControllerTest {

    @Autowired
    MockMvc mvc;

    @Autowired
    ReplyMessageRepository repository;

    @BeforeEach
    void clean() {
        repository.deleteAll();
    }

    @Test
    void savesReply() throws Exception {
        mvc.perform(post("/api/replies").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"message\":\"  I missed you too  \"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.message").value("I missed you too"));
        assertThat(repository.count()).isEqualTo(1);
    }

    @Test
    void acceptsExactly1246Characters() throws Exception {
        String text = "a".repeat(1246);
        mvc.perform(post("/api/replies").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"message\":\"" + text + "\"}"))
                .andExpect(status().isCreated());
    }

    @Test
    void rejectsTooLongOrEmpty() throws Exception {
        mvc.perform(post("/api/replies").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"message\":\"" + "a".repeat(1247) + "\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Message can be at most 1,246 characters"));
        mvc.perform(post("/api/replies").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"message\":\"   \"}"))
                .andExpect(status().isBadRequest());
        assertThat(repository.count()).isZero();
    }

    @Test
    void listingNeedsAdminToken() throws Exception {
        mvc.perform(get("/api/replies")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/replies").header("X-Admin-Token", "test-token")).andExpect(status().isOk());
    }
}
