
package com.busbooking.management.catalog;

import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.busbooking.management.entity.BusFleet;
import com.busbooking.management.repository.BusFleetRepository;

@Component
public class BusDataInitializer implements CommandLineRunner {

    private final BusFleetRepository busFleetRepository;

    public BusDataInitializer(BusFleetRepository busFleetRepository) {
        this.busFleetRepository = busFleetRepository;
    }

    @Override
    public void run(String... args) {

        List<String> busNumbers = List.of(
            "KA-19-AB-1001",
            "KA-19-AB-1002",
            "KA-19-AB-1003",
            "KA-19-AB-1004",
            "KA-19-AB-1005",
            "KA-19-AB-1006",
            "KA-19-AB-1007",
            "KA-19-AB-1008",
            "KA-19-AB-1009",
            "KA-19-AB-1010"
        );

        for (String number : busNumbers) {

            if (!busFleetRepository.existsByBusNumberIgnoreCase(number)) {
                busFleetRepository.save(new BusFleet(number));
            }
        }
    }
}
