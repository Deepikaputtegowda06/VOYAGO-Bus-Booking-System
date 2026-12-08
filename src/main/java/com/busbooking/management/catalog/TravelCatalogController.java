
package com.busbooking.management.catalog;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.busbooking.management.repository.BusFleetRepository;

@RestController
@RequestMapping("/api/v1/catalog")
public class TravelCatalogController {

    private final BusFleetRepository busFleetRepository;

    public TravelCatalogController(BusFleetRepository busFleetRepository) {
        this.busFleetRepository = busFleetRepository;
    }

    public record PlaceOption(String name, double lat, double lon) {}

    private static final List<PlaceOption> PLACES = List.of(
        new PlaceOption("Mangaluru", 12.9141, 74.8560),
        new PlaceOption("Bengaluru", 12.9716, 77.5946),
        new PlaceOption("Mysuru", 12.2958, 76.6394),
        new PlaceOption("Udupi", 13.3409, 74.7421),
        new PlaceOption("Manipal", 13.3525, 74.7928),
        new PlaceOption("Kundapura", 13.6230, 74.6900),
        new PlaceOption("Karkala", 13.2143, 74.9926),
        new PlaceOption("Puttur", 12.7598, 75.2017),
        new PlaceOption("Sullia", 12.5610, 75.3870),
        new PlaceOption("Madikeri", 12.4244, 75.7382),
        new PlaceOption("Hassan", 13.0033, 76.1004),
        new PlaceOption("Chikkamagaluru", 13.3161, 75.7720),
        new PlaceOption("Shivamogga", 13.9299, 75.5681),
        new PlaceOption("Davangere", 14.4644, 75.9218),
        new PlaceOption("Hubballi", 15.3647, 75.1240),
        new PlaceOption("Dharwad", 15.4589, 75.0078),
        new PlaceOption("Belagavi", 15.8497, 74.4977),
        new PlaceOption("Vijayapura", 16.8302, 75.7100),
        new PlaceOption("Bagalkot", 16.1867, 75.6961),
        new PlaceOption("Ballari", 15.1394, 76.9214),
        new PlaceOption("Tumakuru", 13.3379, 77.1173),
        new PlaceOption("Chitradurga", 14.2251, 76.3980),
        new PlaceOption("Kolar", 13.1357, 78.1326),
        new PlaceOption("Mandya", 12.5218, 76.8951),
        new PlaceOption("Chamarajanagar", 11.9261, 76.9437),
        new PlaceOption("Karwar", 14.8136, 74.1297),
        new PlaceOption("Sirsi", 14.6191, 74.8354),
        new PlaceOption("Gokarna", 14.5479, 74.3188),
        new PlaceOption("Kumta", 14.4285, 74.4180),
        new PlaceOption("Bhatkal", 13.9850, 74.5550),
        new PlaceOption("Kochi", 9.9312, 76.2673),
        new PlaceOption("Thiruvananthapuram", 8.5241, 76.9366),
        new PlaceOption("Kozhikode", 11.2588, 75.7804),
        new PlaceOption("Kannur", 11.8745, 75.3704),
        new PlaceOption("Thrissur", 10.5276, 76.2144),
        new PlaceOption("Palakkad", 10.7867, 76.6548),
        new PlaceOption("Chennai", 13.0827, 80.2707),
        new PlaceOption("Coimbatore", 11.0168, 76.9558),
        new PlaceOption("Madurai", 9.9252, 78.1198),
        new PlaceOption("Salem", 11.6643, 78.1460),
        new PlaceOption("Hyderabad", 17.3850, 78.4867),
        new PlaceOption("Vijayawada", 16.5062, 80.6480),
        new PlaceOption("Pune", 18.5204, 73.8567),
        new PlaceOption("Mumbai", 19.0760, 72.8777),
        new PlaceOption("Goa", 15.2993, 74.1240),
        new PlaceOption("Panaji", 15.4909, 73.8278)
    );

    @GetMapping("/places")
    public ResponseEntity<List<PlaceOption>> getPlaces() {
        return ResponseEntity.ok(PLACES);
    }

    @GetMapping("/buses")
    public ResponseEntity<List<String>> getBuses() {
        List<String> buses = busFleetRepository.findAll()
                .stream()
                .map(bus -> bus.getBusNumber())
                .toList();

        return ResponseEntity.ok(buses);
    }
}
