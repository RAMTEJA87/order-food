package com.smartdhaba;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.greaterThan;
import static org.hamcrest.Matchers.hasItem;
import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.notNullValue;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.smartdhaba.entity.MenuItem;
import com.smartdhaba.repository.CategoryRepository;
import com.smartdhaba.repository.MenuItemAddonRepository;
import com.smartdhaba.repository.MenuItemRepository;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.core.io.ClassPathResource;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@Import(PostgresTestConfig.class)
class MenuSeedAndApiTest {

    private static final Map<String, Long> EXPECTED_CATEGORY_COUNTS = Map.ofEntries(
            Map.entry("non-veg-curries", 29L),
            Map.entry("indian-starters-fry", 6L),
            Map.entry("non-veg-main-course", 29L),
            Map.entry("indian-breads", 13L),
            Map.entry("family-jumbo-packs", 4L),
            Map.entry("soups", 8L),
            Map.entry("veg-starters", 17L),
            Map.entry("non-veg-starters", 25L),
            Map.entry("tandoori-starters", 6L),
            Map.entry("egg-starters", 5L),
            Map.entry("veg-curries", 23L),
            Map.entry("veg-main-course", 13L),
            Map.entry("drinks", 0L)
    );

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private MenuItemAddonRepository addonRepository;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Test
    void seedHasExactCategoryCountsAndTotalItems() {
        assertThat(categoryRepository.count()).isEqualTo(13L);
        assertThat(menuItemRepository.count()).isEqualTo(178L);
        assertThat(addonRepository.count()).isEqualTo(5L);

        EXPECTED_CATEGORY_COUNTS.forEach((slug, expectedCount) ->
                assertThat(menuItemRepository.countByCategorySlug(slug))
                        .as("Item count for category %s", slug)
                        .isEqualTo(expectedCount));
    }

    @Test
    void noOrderableItemHasZeroOrNullPrice() {
        var allItems = menuItemRepository.findAllActiveCatalog();
        for (MenuItem item : allItems) {
            if (!item.isAvailable()) {
                continue;
            }
            if (item.getVariants().isEmpty()) {
                assertThat(item.getBasePricePaise())
                        .as("Base price for orderable item %s", item.getSlug())
                        .isNotNull()
                        .isGreaterThan(0);
            } else {
                assertThat(item.getVariants())
                        .allSatisfy(v -> assertThat(v.getPricePaise()).isNotNull().isGreaterThan(0));
            }
        }
    }

    @Test
    void flaggedItemsAreUnavailableAndRecordedForOwnerReview() {
        MenuItem pepperFish = menuItemRepository.findBySlug("pepper-fish").orElseThrow();
        assertThat(pepperFish.getBasePricePaise()).isEqualTo(45000);
        assertThat(pepperFish.isAvailable()).isFalse();
        assertThat(pepperFish.isNeedsOwnerReview()).isTrue();

        MenuItem chilliMutton = menuItemRepository.findBySlug("chilli-mutton").orElseThrow();
        assertThat(chilliMutton.getBasePricePaise()).isNull();
        assertThat(chilliMutton.isAvailable()).isFalse();
        assertThat(chilliMutton.isNeedsOwnerReview()).isTrue();

        MenuItem thiphyPaneer = menuItemRepository.findBySlug("thiphy-paneer").orElseThrow();
        assertThat(thiphyPaneer.isNeedsOwnerReview()).isTrue();
    }

    @Test
    void rerunningSeedScriptCreatesNoDuplicates() throws Exception {
        long itemsBefore = menuItemRepository.count();
        long categoriesBefore = categoryRepository.count();
        long addonsBefore = addonRepository.count();
        Integer variantsBefore = jdbcTemplate.queryForObject("SELECT COUNT(*) FROM menu_item_variants", Integer.class);

        String seedSql = new ClassPathResource("db/migration/V3__seed_green_zone_menu.sql")
                .getContentAsString(StandardCharsets.UTF_8);
        jdbcTemplate.execute(seedSql);

        assertThat(menuItemRepository.count()).isEqualTo(itemsBefore);
        assertThat(categoryRepository.count()).isEqualTo(categoriesBefore);
        assertThat(addonRepository.count()).isEqualTo(addonsBefore);
        assertThat(jdbcTemplate.queryForObject("SELECT COUNT(*) FROM menu_item_variants", Integer.class))
                .isEqualTo(variantsBefore);
    }

    @Test
    void menuEndpointReturnsVariantsFiltersAndTeluguSearch() throws Exception {
        mockMvc.perform(get("/api/v1/menu").param("q", "Chicken Dum Biryani"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.lastPriceUpdate", notNullValue()))
                .andExpect(jsonPath("$.categories.length()", is(13)))
                .andExpect(jsonPath("$.addons.length()", is(5)))
                .andExpect(jsonPath("$.items[0].slug", is("chicken-dum-biryani")))
                .andExpect(jsonPath("$.items[0].variants.length()", is(2)))
                .andExpect(jsonPath("$.items[0].variants[0].pricePaise", is(16000)))
                .andExpect(jsonPath("$.items[0].variants[1].pricePaise", is(22000)));

        mockMvc.perform(get("/api/v1/menu").param("lang", "te").param("diet", "VEG").param("q", "పనీర్"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.items.length()", greaterThan(0)))
                .andExpect(jsonPath("$.items[*].dietType", hasItem("VEG")));
    }

    @Test
    void reviewFlagsEndpointRequiresAdminRole() throws Exception {
        mockMvc.perform(get("/api/v1/admin/menu/review-flags"))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/v1/admin/menu/review-flags").with(user("cook").roles("KITCHEN")))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/v1/admin/menu/review-flags").with(user("owner").roles("ADMIN")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.flaggedItemsCount", greaterThan(5)))
                .andExpect(jsonPath("$.flaggedAddonsCount", is(5)))
                .andExpect(jsonPath("$.items[*].slug", hasItem("pepper-fish")))
                .andExpect(jsonPath("$.items[*].slug", hasItem("chilli-mutton")));
    }
}
