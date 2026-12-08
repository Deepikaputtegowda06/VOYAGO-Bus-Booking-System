
package com.busbooking.management.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.busbooking.management.entity.BusFleet;

@Repository
public interface BusFleetRepository extends JpaRepository<BusFleet, Integer> {

    boolean existsByBusNumberIgnoreCase(String busNumber);
}
