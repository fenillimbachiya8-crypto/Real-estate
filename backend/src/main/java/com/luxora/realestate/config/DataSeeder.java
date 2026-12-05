package com.luxora.realestate.config;

import com.luxora.realestate.entity.*;
import com.luxora.realestate.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;

/** Seeds an admin, an agent, categories and sample properties the first time the database is empty. */
@Component @RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {
    private final UserRepository users;
    private final CategoryRepository categories;
    private final PropertyRepository properties;
    private final PasswordEncoder encoder;
    @Value("${app.admin.email}") private String adminEmail;
    @Value("${app.admin.password}") private String adminPassword;

    @Override @Transactional
    public void run(String... args) {
        if (users.count() > 0) return;
        user("Luxora Admin", adminEmail, adminPassword, "+1 555 0100", Role.ADMIN);
        User agent = user("Isabella Moreau", "isabella@luxora.com", "Agent@12345", "+1 555 0142", Role.AGENT);
        user("Demo Customer", "customer@luxora.com", "Customer@12345", "+1 555 0177", Role.CUSTOMER);
        Category villa = cat("Villas", "Private estates with land, pools and privacy");
        Category pent = cat("Penthouses", "Skyline residences on the top floors");
        Category apt = cat("Apartments", "Design-led city living");
        String u = "https://images.unsplash.com/";
        prop("Aurelia Glass Villa", "Beverly Hills, Los Angeles", "Los Angeles", "Villa", ListingType.BUY, 8450000, 6, 7, 9200, true, villa, agent,
            "A cantilevered glass pavilion above the canyon with an infinity pool, a private screening room and a 12-car gallery.",
            "Infinity pool, Home cinema, Wine cellar, Smart home, Private gym, Garage for 12", u + "photo-1613490493576-7fde63acd811?w=1400&q=80", u + "photo-1600596542815-ffad4c1539a9?w=1400&q=80", u + "photo-1600585154340-be6161a56a0c?w=1400&q=80");
        prop("The Meridian Penthouse", "Manhattan, New York", "New York", "Penthouse", ListingType.BUY, 12900000, 4, 5, 5400, true, pent, agent,
            "Full-floor penthouse with 360-degree skyline views, a private elevator landing and a double-height salon.",
            "Private elevator, Rooftop terrace, Concierge, Wine room, Spa bathroom", u + "photo-1512917774080-9991f1c4c750?w=1400&q=80", u + "photo-1600607687939-ce8a6c25118c?w=1400&q=80");
        prop("Casa Alba Retreat", "Marbella, Costa del Sol", "Marbella", "Villa", ListingType.BUY, 5200000, 5, 5, 6800, true, villa, agent,
            "Whitewashed Mediterranean villa among olive groves, minutes from the sea, with a heated pool and guest house.",
            "Heated pool, Guest house, Olive garden, Sea view, Outdoor kitchen", u + "photo-1564013799919-ab600027ffc6?w=1400&q=80", u + "photo-1600566753190-17f0baa2a6c3?w=1400&q=80");
        prop("Harbour Light Residence", "Marina Bay, Singapore", "Singapore", "Apartment", ListingType.RENT, 14500, 3, 3, 2300, true, apt, agent,
            "Furnished corner residence with harbour views, floor-to-ceiling glazing and access to a sky pool.",
            "Sky pool, Fully furnished, Concierge, Gym, Parking", u + "photo-1502672260266-1c1ef2d93688?w=1400&q=80", u + "photo-1493809842364-78817add7ffb?w=1400&q=80");
        prop("Lakeside Stone House", "Lake Como, Italy", "Como", "Villa", ListingType.BUY, 7100000, 7, 8, 8100, false, villa, agent,
            "Restored 1920s stone residence with private mooring, terraced gardens and lake views from every bedroom.",
            "Private mooring, Terraced garden, Library, Boat house, Wine cellar", u + "photo-1580587771525-78b9dba3b914?w=1400&q=80", u + "photo-1570129477492-45c003edd2be?w=1400&q=80");
        prop("Skyline Loft 41", "Downtown, Dubai", "Dubai", "Apartment", ListingType.RENT, 9800, 2, 2, 1650, false, apt, agent,
            "Double-height loft with a mezzanine bedroom, designer kitchen and direct tower access to the marina walk.",
            "Marina access, Gym, Concierge, Covered parking", u + "photo-1522708323590-d24dbb6b0267?w=1400&q=80", u + "photo-1545324418-cc1a3fa10c00?w=1400&q=80");
        prop("Ridgeline Modern", "Aspen, Colorado", "Aspen", "Villa", ListingType.BUY, 6300000, 5, 6, 7000, false, villa, agent,
            "Timber and glass mountain home with ski-in access, a heated driveway and a sunken lounge around a fireplace.",
            "Ski-in access, Hot tub, Fireplace lounge, Heated driveway, Sauna", u + "photo-1600047509807-ba8f99d2cdde?w=1400&q=80", u + "photo-1600573472592-401b489a3cdc?w=1400&q=80");
        prop("Palm Crest Penthouse", "Palm Jumeirah, Dubai", "Dubai", "Penthouse", ListingType.RENT, 31000, 4, 5, 4800, false, pent, agent,
            "Sea-facing duplex penthouse with a private plunge pool terrace and a dedicated chef's kitchen.",
            "Plunge pool, Private beach, Chef's kitchen, Maid's room, Smart home", u + "photo-1567496898669-ee935f5f647a?w=1400&q=80", u + "photo-1600607688969-a5bfcd646154?w=1400&q=80");
    }

    private User user(String name, String email, String pw, String phone, Role role) {
        User x = new User();
        x.setFullName(name); x.setEmail(email.toLowerCase()); x.setPassword(encoder.encode(pw)); x.setPhoneNumber(phone); x.setRole(role);
        return users.save(x);
    }

    private Category cat(String name, String desc) {
        Category c = new Category();
        c.setName(name); c.setDescription(desc);
        return categories.save(c);
    }

    private void prop(String title, String location, String city, String type, ListingType listing, long price, int beds, int baths,
                      double area, boolean featured, Category cat, User agent, String desc, String amenities, String... images) {
        Property p = new Property();
        p.setTitle(title); p.setLocation(location); p.setCity(city); p.setPropertyType(type); p.setListingType(listing);
        p.setPrice(BigDecimal.valueOf(price)); p.setBedrooms(beds); p.setBathrooms(baths); p.setArea(area);
        p.setFeatured(featured); p.setCategory(cat); p.setAgent(agent); p.setDescription(desc); p.setAmenities(amenities);
        for (String url : images) {
            PropertyImage img = new PropertyImage();
            img.setImageUrl(url); img.setProperty(p); p.getImages().add(img);
        }
        properties.save(p);
    }
}
