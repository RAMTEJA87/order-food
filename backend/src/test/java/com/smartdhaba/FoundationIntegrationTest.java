package com.smartdhaba;

import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.not;
import static org.hamcrest.Matchers.notNullValue;
import static org.hamcrest.Matchers.nullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@Import(PostgresTestConfig.class)
class FoundationIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void healthEndpointReturnsUpAndFlywayBaselineVersion() throws Exception {
        mockMvc.perform(get("/api/v1/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status", is("UP")))
                .andExpect(jsonPath("$.service", is("smart-dhaba-backend")))
                .andExpect(jsonPath("$.database", is("UP")))
                .andExpect(jsonPath("$.flywayVersion", notNullValue()))
                .andExpect(jsonPath("$.flywayVersion", not("none")))
                .andExpect(jsonPath("$.timestamp", notNullValue()));
    }

    @Test
    void publicSettingsReturnsSeededClientProfileWithEmptyTaxSettings() throws Exception {
        mockMvc.perform(get("/api/v1/settings/public"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.restaurantName", is("Hotel Green Zone")))
                .andExpect(jsonPath("$.phone", is("94908 76929")))
                .andExpect(jsonPath("$.houseRule", is("Liquor and smoking strictly not allowed")))
                .andExpect(jsonPath("$.gstin", nullValue()))
                .andExpect(jsonPath("$.gstPercentage", nullValue()))
                .andExpect(jsonPath("$.serviceChargePercentage", nullValue()));
    }

    @Test
    void corsAllowsConfiguredFrontendOrigin() throws Exception {
        mockMvc.perform(options("/api/v1/health")
                        .header("Origin", "http://localhost:5173")
                        .header("Access-Control-Request-Method", "GET"))
                .andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:5173"));
    }

    @Test
    void protectedEndpointReturnsConsistentErrorBodyWhenUnauthenticated() throws Exception {
        mockMvc.perform(get("/api/v1/admin/menu"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.timestamp", notNullValue()))
                .andExpect(jsonPath("$.status", is(401)))
                .andExpect(jsonPath("$.code", is("UNAUTHORIZED")))
                .andExpect(jsonPath("$.message", is("Authentication required")))
                .andExpect(jsonPath("$.fieldErrors").isArray());
    }
}
