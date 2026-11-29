
package com.busbooking.management.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class BusBookingDTO {

    private Integer bookingId;

    @NotBlank(message = "Passenger name is required")
    @Size(max = 100)
    private String passengerName;

    @NotBlank(message = "Bus number is required")
    @Size(max = 20)
    private String busNumber;

    @NotBlank(message = "Source is required")
    @Size(max = 50)
    private String source;

    @NotBlank(message = "Destination is required")
    @Size(max = 50)
    private String destination;

    @NotNull(message = "Travel date is required")
    @FutureOrPresent(message = "Travel date must be today or future")
    private LocalDate travelDate;

    @NotNull(message = "Seat number is required")
    @Min(value = 1, message = "Seat number must be at least 1")
    @Max(value = 50, message = "Seat number cannot exceed 50")
    private Integer seatNumber;

    @NotNull(message = "Ticket fare is required")
    @DecimalMin(value = "0.01", message = "Ticket fare must be greater than zero")
    private BigDecimal ticketFare;

    public BusBookingDTO() {
    }

    public Integer getBookingId() {
        return bookingId;
    }

    public void setBookingId(Integer bookingId) {
        this.bookingId = bookingId;
    }

    public String getPassengerName() {
        return passengerName;
    }

    public void setPassengerName(String passengerName) {
        this.passengerName = passengerName;
    }

    public String getBusNumber() {
        return busNumber;
    }

    public void setBusNumber(String busNumber) {
        this.busNumber = busNumber;
    }

    public String getSource() {
        return source;
    }

    public void setSource(String source) {
        this.source = source;
    }

    public String getDestination() {
        return destination;
    }

    public void setDestination(String destination) {
        this.destination = destination;
    }

    public LocalDate getTravelDate() {
        return travelDate;
    }

    public void setTravelDate(LocalDate travelDate) {
        this.travelDate = travelDate;
    }

    public Integer getSeatNumber() {
        return seatNumber;
    }

    public void setSeatNumber(Integer seatNumber) {
        this.seatNumber = seatNumber;
    }

    public BigDecimal getTicketFare() {
        return ticketFare;
    }

    public void setTicketFare(BigDecimal ticketFare) {
        this.ticketFare = ticketFare;
    }
}
