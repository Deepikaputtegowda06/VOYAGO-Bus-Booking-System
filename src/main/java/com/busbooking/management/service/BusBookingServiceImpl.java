
package com.busbooking.management.service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.busbooking.management.dto.BusBookingDTO;
import com.busbooking.management.entity.BusBooking;
import com.busbooking.management.repository.BusRepository;

@Service
@Transactional
public class BusBookingServiceImpl implements BusBookingService {

    private final BusRepository busRepository;

    public BusBookingServiceImpl(BusRepository busRepository) {
        this.busRepository = busRepository;
    }

    @Override
    public BusBookingDTO addBooking(BusBookingDTO dto) {

        validateBooking(dto);

        boolean seatExists =
                busRepository.existsByBusNumberIgnoreCaseAndTravelDateAndSeatNumber(
                        dto.getBusNumber(),
                        dto.getTravelDate(),
                        dto.getSeatNumber());

        if (seatExists) {
            throw new IllegalArgumentException(
                    "This seat is already booked for this bus and date.");
        }

        BusBooking booking = convertToEntity(dto);

        BusBooking savedBooking = busRepository.save(booking);

        return convertToDTO(savedBooking);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BusBookingDTO> getAllBookings() {

        List<BusBookingDTO> result = new ArrayList<>();

        for (BusBooking booking : busRepository.findAll()) {
            result.add(convertToDTO(booking));
        }

        return result;
    }

    @Override
    @Transactional(readOnly = true)
    public BusBookingDTO getBookingById(Integer id) {

        BusBooking booking = busRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Booking not found with ID: " + id));

        return convertToDTO(booking);
    }

    @Override
    public BusBookingDTO updateBooking(Integer id, BusBookingDTO dto) {

        validateBooking(dto);

        BusBooking existingBooking = busRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Booking not found with ID: " + id));

        boolean seatExists =
                busRepository
                .existsByBusNumberIgnoreCaseAndTravelDateAndSeatNumberAndBookingIdNot(
                        dto.getBusNumber(),
                        dto.getTravelDate(),
                        dto.getSeatNumber(),
                        id);

        if (seatExists) {
            throw new IllegalArgumentException(
                    "This seat is already booked for this bus and date.");
        }

        existingBooking.setPassengerName(dto.getPassengerName());
        existingBooking.setBusNumber(dto.getBusNumber());
        existingBooking.setSource(dto.getSource());
        existingBooking.setDestination(dto.getDestination());
        existingBooking.setTravelDate(dto.getTravelDate());
        existingBooking.setSeatNumber(dto.getSeatNumber());
        existingBooking.setTicketFare(dto.getTicketFare());

        BusBooking updatedBooking =
                busRepository.save(existingBooking);

        return convertToDTO(updatedBooking);
    }

    @Override
    public void cancelBooking(Integer id) {

        BusBooking booking = busRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Booking not found with ID: " + id));

        busRepository.delete(booking);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BusBookingDTO> getBookingsByRoute(
            String source, String destination) {

        List<BusBookingDTO> result = new ArrayList<>();

        List<BusBooking> bookings =
                busRepository.findBySourceIgnoreCaseAndDestinationIgnoreCase(
                        source, destination);

        for (BusBooking booking : bookings) {
            result.add(convertToDTO(booking));
        }

        return result;
    }

    @Override
    @Transactional(readOnly = true)
    public List<BusBookingDTO> getBookingsByDate(LocalDate travelDate) {

        List<BusBookingDTO> result = new ArrayList<>();

        List<BusBooking> bookings =
                busRepository.findByTravelDate(travelDate);

        for (BusBooking booking : bookings) {
            result.add(convertToDTO(booking));
        }

        return result;
    }

    @Override
    @Transactional(readOnly = true)
    public List<BusBookingDTO> getBookingsByPassenger(
            String passengerName) {

        List<BusBookingDTO> result = new ArrayList<>();

        List<BusBooking> bookings =
                busRepository.findByPassengerNameIgnoreCase(passengerName);

        for (BusBooking booking : bookings) {
            result.add(convertToDTO(booking));
        }

        return result;
    }

    // Get all available seats from 1 to 50
    @Override
    @Transactional(readOnly = true)
    public List<Integer> getAvailableSeats(
            String busNumber,
            LocalDate travelDate,
            Integer excludeBookingId) {

        if (busNumber == null || busNumber.trim().isEmpty()) {
            throw new IllegalArgumentException("Bus number is required.");
        }

        if (travelDate == null) {
            throw new IllegalArgumentException("Travel date is required.");
        }

        List<BusBooking> bookings =
                busRepository.findByBusNumberIgnoreCaseAndTravelDate(
                        busNumber.trim(), travelDate);

        Set<Integer> bookedSeats = new HashSet<>();

        for (BusBooking booking : bookings) {

            if (excludeBookingId != null
                    && booking.getBookingId().equals(excludeBookingId)) {
                continue;
            }

            bookedSeats.add(booking.getSeatNumber());
        }

        List<Integer> availableSeats = new ArrayList<>();

        for (int seat = 1; seat <= 50; seat++) {

            if (!bookedSeats.contains(seat)) {
                availableSeats.add(seat);
            }
        }

        return availableSeats;
    }

    // Validate booking details
    private void validateBooking(BusBookingDTO dto) {

        if (dto.getSource() == null
                || dto.getDestination() == null
                || dto.getSource().trim().equalsIgnoreCase(
                        dto.getDestination().trim())) {

            throw new IllegalArgumentException(
                    "Source and destination must be different.");
        }

        if (dto.getSeatNumber() == null
                || dto.getSeatNumber() < 1
                || dto.getSeatNumber() > 50) {

            throw new IllegalArgumentException(
                    "Seat number must be between 1 and 50.");
        }

        if (dto.getTravelDate() == null
                || dto.getTravelDate().isBefore(LocalDate.now())) {

            throw new IllegalArgumentException(
                    "Travel date must be today or a future date.");
        }
    }

    // Convert DTO to Entity
    private BusBooking convertToEntity(BusBookingDTO dto) {

        BusBooking booking = new BusBooking();

        booking.setPassengerName(dto.getPassengerName());
        booking.setBusNumber(dto.getBusNumber());
        booking.setSource(dto.getSource());
        booking.setDestination(dto.getDestination());
        booking.setTravelDate(dto.getTravelDate());
        booking.setSeatNumber(dto.getSeatNumber());
        booking.setTicketFare(dto.getTicketFare());

        return booking;
    }

    // Convert Entity to DTO
    private BusBookingDTO convertToDTO(BusBooking booking) {

        BusBookingDTO dto = new BusBookingDTO();

        dto.setBookingId(booking.getBookingId());
        dto.setPassengerName(booking.getPassengerName());
        dto.setBusNumber(booking.getBusNumber());
        dto.setSource(booking.getSource());
        dto.setDestination(booking.getDestination());
        dto.setTravelDate(booking.getTravelDate());
        dto.setSeatNumber(booking.getSeatNumber());
        dto.setTicketFare(booking.getTicketFare());

        return dto;
    }
}
