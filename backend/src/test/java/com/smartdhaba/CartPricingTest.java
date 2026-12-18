package com.smartdhaba;

import static org.hamcrest.Matchers.is;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.smartdhaba.dto.CartQuoteRequest;
import com.smartdhaba.dto.CartQuoteRequest.CartLineRequest;
import com.smartdhaba.entity.MenuItem;
import com.smartdhaba.entity.MenuItemAddon;
import com.smartdhaba.repository.MenuItemAddonRepository;
import com.smartdhaba.repository.MenuItemRepository;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@AutoConfigureMockMvc
@Import(PostgresTestConfig.class)
@Transactional
class CartPricingTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private MenuItemAddonRepository addonRepository;

    @Test
    void quotesVariantsAndSuggestsBreadWhenCurryHasNoBread() throws Exception {
        MenuItem biryani = menuItemRepository.findBySlug("chicken-dum-biryani").orElseThrow();
        var biryaniDetail = menuItemRepository.findDetailById(biryani.getId()).orElseThrow();
        var fullVariant = biryaniDetail.getVariants().stream()
                .filter(v -> "Full".equals(v.getLabelEn()))
                .findFirst()
                .orElseThrow();

        MenuItem paneerCurry = menuItemRepository.findBySlug("paneer-butter-masala").orElseThrow();

        CartQuoteRequest request = new CartQuoteRequest(List.of(
                new CartLineRequest(biryani.getId(), fullVariant.getId(), List.of(), 2, "MEDIUM", null),
                new CartLineRequest(paneerCurry.getId(), null, List.of(), 1, "MILD", "less oil")
        ));

        // 2 * 22000 + 1 * 22000 = 66000 paise
        mockMvc.perform(post("/api/v1/cart/quote")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.subtotalPaise", is(66000)))
                .andExpect(jsonPath("$.totalPaise", is(66000)))
                .andExpect(jsonPath("$.suggestBread", is(true)));

        MenuItem butterNaan = menuItemRepository.findBySlug("butter-naan").orElseThrow();
        CartQuoteRequest withBread = new CartQuoteRequest(List.of(
                new CartLineRequest(paneerCurry.getId(), null, List.of(), 1, "MILD", null),
                new CartLineRequest(butterNaan.getId(), null, List.of(), 2, null, null)
        ));

        // 22000 + 2 * 4500 = 31000 paise
        mockMvc.perform(post("/api/v1/cart/quote")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(withBread)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.subtotalPaise", is(31000)))
                .andExpect(jsonPath("$.totalPaise", is(31000)))
                .andExpect(jsonPath("$.suggestBread", is(false)));
    }

    @Test
    void rejectsUnavailableOrUnpricedItemsAndUnpricedAddons() throws Exception {
        MenuItem chilliMutton = menuItemRepository.findBySlug("chilli-mutton").orElseThrow();
        CartQuoteRequest badItem = new CartQuoteRequest(List.of(
                new CartLineRequest(chilliMutton.getId(), null, List.of(), 1, null, null)
        ));

        mockMvc.perform(post("/api/v1/cart/quote")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(badItem)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code", is("BAD_REQUEST")));

        MenuItem pulka = menuItemRepository.findBySlug("pulka").orElseThrow();
        MenuItemAddon extraButter = addonRepository.findAllByOrderBySortOrderAsc().get(0);
        CartQuoteRequest badAddon = new CartQuoteRequest(List.of(
                new CartLineRequest(pulka.getId(), null, List.of(extraButter.getId()), 1, null, null)
        ));

        mockMvc.perform(post("/api/v1/cart/quote")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(badAddon)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code", is("BAD_REQUEST")));
    }

    @Test
    void includesAvailablePricedAddonInLineCalculation() throws Exception {
        MenuItem pulka = menuItemRepository.findBySlug("pulka").orElseThrow();
        MenuItemAddon extraButter = addonRepository.findAllByOrderBySortOrderAsc().stream()
                .filter(a -> "extra-butter".equals(a.getSlug()))
                .findFirst()
                .orElseThrow();
        extraButter.setPricePaise(1500);
        extraButter.setAvailable(true);
        addonRepository.saveAndFlush(extraButter);

        CartQuoteRequest request = new CartQuoteRequest(List.of(
                new CartLineRequest(pulka.getId(), null, List.of(extraButter.getId()), 3, null, null)
        ));

        // 3 * (700 + 1500) = 6600 paise
        mockMvc.perform(post("/api/v1/cart/quote")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.lines[0].unitPricePaise", is(700)))
                .andExpect(jsonPath("$.lines[0].addonsUnitTotalPaise", is(1500)))
                .andExpect(jsonPath("$.lines[0].lineTotalPaise", is(6600)))
                .andExpect(jsonPath("$.totalPaise", is(6600)));
    }
}
