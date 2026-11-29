
package com.busbooking.management.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.busbooking.management.dto.BusBookingDTO;
import com.busbooking.management.service.BusBookingService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/bus-bookings")
@CrossOrigin("*")
public class BusBookingController {

    private final BusBookingService busBookingService;

    public BusBookingController(BusBookingService busBookingService) {
        this.busBookingService = busBookingService;
    }

    // Create booking
    @PostMapping
    public ResponseEntity<BusBookingDTO> addBooking(
            @Valid @RequestBody BusBookingDTO dto) {

        BusBookingDTO savedBooking =
                busBookingService.addBooking(dto);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedBooking);
    }

    // Get all bookings
    @GetMapping
    public ResponseEntity<List<BusBookingDTO>> getAllBookings() {

        return ResponseEntity.ok(
                busBookingService.getAllBookings());
    }

    // Get booking by ID
    @GetMapping("/{id}")
    public ResponseEntity<BusBookingDTO> getBookingById(
            @PathVariable Integer id) {

        return ResponseEntity.ok(
                busBookingService.getBookingById(id));
    }

    // Update booking
    @PutMapping("/{id}")
    public ResponseEntity<BusBookingDTO> updateBooking(
            @PathVariable Integer id,
            @Valid @RequestBody BusBookingDTO dto) {

        return ResponseEntity.ok(
                busBookingService.updateBooking(id, dto));
    }

    // Cancel booking
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> cancelBooking(
            @PathVariable Integer id) {

        busBookingService.cancelBooking(id);

        return ResponseEntity.noContent().build();
    }

    // Search bookings by route
    @GetMapping("/reports/route")
    public ResponseEntity<List<BusBookingDTO>> getBookingsByRoute(
            @RequestParam String source,
            @RequestParam(name = "dest") String destination) {

        return ResponseEntity.ok(
                busBookingService.getBookingsByRoute(
                        source, destination));
    }

    // Search bookings by travel date
    @GetMapping("/reports/date")
    public ResponseEntity<List<BusBookingDTO>> getBookingsByDate(
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate travelDate) {

        return ResponseEntity.ok(
                busBookingService.getBookingsByDate(travelDate));
    }

    // Search bookings by passenger
    @GetMapping("/reports/passenger")
    public ResponseEntity<List<BusBookingDTO>> getBookingsByPassenger(
            @RequestParam String passengerName) {

        return ResponseEntity.ok(
                busBookingService.getBookingsByPassenger(passengerName));
    }

    // Get available seats for a bus and date
    @GetMapping("/available-seats")
    public ResponseEntity<List<Integer>> getAvailableSeats(
            @RequestParam String busNumber,
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate travelDate,
            @RequestParam(required = false)
            Integer excludeBookingId) {

        List<Integer> availableSeats =
                busBookingService.getAvailableSeats(
                        busNumber,
                        travelDate,
                        excludeBookingId);

        return ResponseEntity.ok(availableSeats);
    }
}
