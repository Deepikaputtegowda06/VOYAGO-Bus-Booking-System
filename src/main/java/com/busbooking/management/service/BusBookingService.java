
package com.busbooking.management.service;

import java.time.LocalDate;
import java.util.List;

import com.busbooking.management.dto.BusBookingDTO;

public interface BusBookingService {

    BusBookingDTO addBooking(BusBookingDTO dto);

    List<BusBookingDTO> getAllBookings();

    BusBookingDTO getBookingById(Integer id);

    BusBookingDTO updateBooking(Integer id, BusBookingDTO dto);

    void cancelBooking(Integer id);

    List<BusBookingDTO> getBookingsByRoute(
            String source, String destination);

    List<BusBookingDTO> getBookingsByDate(
            LocalDate travelDate);

    List<BusBookingDTO> getBookingsByPassenger(
            String passengerName);

    // Get available seats for a bus on a particular date
    List<Integer> getAvailableSeats(
            String busNumber,
            LocalDate travelDate,
            Integer excludeBookingId);
}
