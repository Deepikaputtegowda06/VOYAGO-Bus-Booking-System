
package com.busbooking.management.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.busbooking.management.entity.BusBooking;

@Repository
public interface BusRepository extends JpaRepository<BusBooking, Integer> {

    // Search bookings by source and destination
    List<BusBooking> findBySourceIgnoreCaseAndDestinationIgnoreCase(
            String source, String destination);

    // Search bookings by travel date
    List<BusBooking> findByTravelDate(LocalDate travelDate);

    // Search bookings by passenger name
    List<BusBooking> findByPassengerNameIgnoreCase(String passengerName);

    // Check whether a seat is already booked
    boolean existsByBusNumberIgnoreCaseAndTravelDateAndSeatNumber(
            String busNumber,
            LocalDate travelDate,
            Integer seatNumber);

    // Check duplicate seat while updating a booking
    boolean existsByBusNumberIgnoreCaseAndTravelDateAndSeatNumberAndBookingIdNot(
            String busNumber,
            LocalDate travelDate,
            Integer seatNumber,
            Integer bookingId);

    // Get all bookings for a particular bus and travel date
    List<BusBooking> findByBusNumberIgnoreCaseAndTravelDate(
            String busNumber,
            LocalDate travelDate);
}
